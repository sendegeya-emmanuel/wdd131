// Data Array of Objects: Pharmacies, Medicines & Hospitals in Burundi
const healthDirectory = [
    {
        id: "ph-01",
        type: "Pharmacy",
        name: "Pharmacie Centrale Rohero",
        medicine: "Coartem (Antimalarial) & Amoxicillin 500mg",
        district: "Mukaza",
        landmark: "Rohero I, Avenue de l'UPRONA near Central Post Office",
        status: "In Stock",
        phone: "+257 22 22 45 10"
    },
    {
        id: "ph-02",
        type: "Pharmacy",
        name: "Pharmacie Nouvelle Kinindo",
        medicine: "Insulin Glargine & Paracetamol 1000mg",
        district: "Muha",
        landmark: "Kinindo, Boulevard du 28 Novembre near Kibenga Market",
        status: "In Stock",
        phone: "+257 79 41 20 88"
    },
    {
        id: "ph-03",
        type: "Pharmacy",
        name: "Pharmacie Espoir Kamenge",
        medicine: "Oral Rehydration Salts (ORS) & Pediatric Zinc",
        district: "Ntahangwa",
        landmark: "Kamenge, 200m north of Kamenge Central Market",
        status: "In Stock",
        phone: "+257 68 55 12 30"
    },
    {
        id: "hs-01",
        type: "Hospital",
        name: "Clinique Prince Louis Rwagasore",
        medicine: "24/7 Emergency Triage, Pediatrics & Internal Medicine",
        district: "Mukaza",
        landmark: "Rohero II, opposite Lycée du Saint-Esprit",
        status: "Doctor On Duty",
        phone: "+257 22 22 21 05"
    },
    {
        id: "hs-02",
        type: "Hospital",
        name: "Hôpital Militaire de Kamenge",
        medicine: "24/7 Trauma Care, Maternity & Diagnostic Lab",
        district: "Ntahangwa",
        landmark: "Kamenge, RN1 Highway near Mirango Junction",
        status: "Doctor On Duty",
        phone: "+257 22 23 14 90"
    },
    {
        id: "ph-04",
        type: "Pharmacy",
        name: "Pharmacie du Lac Nyakabiga",
        medicine: "Salbutamol Inhaler & Azithromycin 250mg",
        district: "Mukaza",
        landmark: "Nyakabiga II, Avenue de l'Université near Campus Mutanga",
        status: "Limited Stock",
        phone: "+257 76 89 00 14"
    }
];

// Function 1: Render Pharmacy & Hospital Cards using Template Literals
function renderDirectory(items) {
    const container = document.querySelector("#directoryGrid");
    if (!container) return;

    if (items.length === 0) {
        container.innerHTML = `<div class="card"><h3>No matching medicine or facility found</h3><p>Try clearing your search filter or submit a direct request on the Appointments page.</p></div>`;
        return;
    }

    const cardsMarkup = items.map((item) => {
        const badgeClass = item.status === "Limited Stock" ? "badge-urgent" : "badge-stock";
        return `
            <article class="card">
                <span class="${badgeClass}">${item.status} &bull; ${item.type}</span>
                <h3>${item.name}</h3>
                <p><strong>Available Care / Medicine:</strong> ${item.medicine}</p>
                <p><strong>District:</strong> ${item.district}</p>
                <p><strong>Landmark:</strong> ${item.landmark}</p>
                <p><strong>Direct Line:</strong> ${item.phone}</p>
            </article>
        `;
    }).join("");

    container.innerHTML = cardsMarkup;
}

// Function 2: Filter Directory by Search Query & District
function filterDirectory() {
    const searchInput = document.querySelector("#searchMedicine");
    const districtSelect = document.querySelector("#filterDistrict");
    if (!searchInput || !districtSelect) return;

    const query = searchInput.value.trim().toLowerCase();
    const district = districtSelect.value;

    const filtered = healthDirectory.filter((item) => {
        const matchesText = item.medicine.toLowerCase().includes(query) ||
            item.name.toLowerCase().includes(query) ||
            item.landmark.toLowerCase().includes(query);
        const matchesDistrict = district === "All" || item.district === district;
        return matchesText && matchesDistrict;
    });

    renderDirectory(filtered);
}

// Function 3: Generate Unique Support Ticket Code
function createTicketCode() {
    const num = Math.floor(100000 + Math.random() * 900000);
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `TMD-${num}-${code}`;
}

// Function 4: Save & Load Ticket History via localStorage
function displaySavedTickets() {
    const historyBox = document.querySelector("#savedTicketsList");
    if (!historyBox) return;

    const tickets = JSON.parse(localStorage.getItem("telemed_w06_tickets") || "[]");
    if (tickets.length === 0) {
        historyBox.innerHTML = `<p>No previous tickets submitted on this device yet.</p>`;
        return;
    }

    historyBox.innerHTML = tickets.map((tkt) => `
        <div class="ticket-box">
            <p><strong>Ticket ID:</strong> ${tkt.ticketId} &bull; <strong>Status:</strong> Received</p>
            <p><strong>Patient:</strong> ${tkt.fullName} (${tkt.phone})</p>
            <p><strong>Service:</strong> ${tkt.service}</p>
            <p><strong>Landmark:</strong> ${tkt.landmark}</p>
        </div>
    `).join("");
}

// Function 5: Initialize Appointment & Medicine Request Forms
function initForms() {
    const btnDoctor = document.querySelector("#btnTabDoctor");
    const btnPharmacy = document.querySelector("#btnTabPharmacy");
    const doctorForm = document.querySelector("#doctorForm");
    const pharmacyForm = document.querySelector("#pharmacyForm");
    const ticketOutput = document.querySelector("#ticketConfirmation");

    if (!doctorForm || !pharmacyForm) return;

    btnDoctor.addEventListener("click", () => {
        btnDoctor.classList.add("active");
        btnPharmacy.classList.remove("active");
        doctorForm.classList.remove("hidden");
        pharmacyForm.classList.add("hidden");
    });

    btnPharmacy.addEventListener("click", () => {
        btnPharmacy.classList.add("active");
        btnDoctor.classList.remove("active");
        pharmacyForm.classList.remove("hidden");
        doctorForm.classList.add("hidden");
    });

    const handleSubmission = (details) => {
        const ticketId = createTicketCode();
        const timestamp = new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
        const record = { ticketId, timestamp, ...details };

        const existing = JSON.parse(localStorage.getItem("telemed_w06_tickets") || "[]");
        existing.unshift(record);
        localStorage.setItem("telemed_w06_tickets", JSON.stringify(existing));

        ticketOutput.innerHTML = `
            <h2>Support Ticket Confirmed</h2>
            <p>Dear <strong>${record.fullName}</strong>, your request has been logged by TeleMed Burundi.</p>
            <div class="ticket-box">
                <p><strong>Support Ticket Number:</strong> ${record.ticketId}</p>
                <p><strong>Name on Ticket:</strong> ${record.fullName}</p>
                <p><strong>Phone / WhatsApp:</strong> ${record.phone}</p>
                <p><strong>Support Ticket Status:</strong> Received</p>
                <p><strong>Requested Service:</strong> ${record.service}</p>
                <p><strong>Location &amp; Landmark:</strong> ${record.landmark}</p>
                <p><strong>Submitted:</strong> ${record.timestamp}</p>
            </div>
            <button type="button" id="btnResetForm" class="btn-primary">Submit Another Request</button>
        `;

        doctorForm.classList.add("hidden");
        pharmacyForm.classList.add("hidden");
        ticketOutput.classList.remove("hidden");
        displaySavedTickets();

        document.querySelector("#btnResetForm").addEventListener("click", () => {
            ticketOutput.classList.add("hidden");
            doctorForm.classList.remove("hidden");
            btnDoctor.classList.add("active");
            btnPharmacy.classList.remove("active");
        });
    };

    doctorForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const fullName = document.querySelector("#docFullName").value.trim();
        const phone = document.querySelector("#docPhone").value.trim();
        const province = document.querySelector("#docProvince").value;
        const landmarkText = document.querySelector("#docLandmark").value.trim();
        const mode = document.querySelector('input[name="visitType"]:checked').value;
        const symptoms = document.querySelector("#docSymptoms").value.trim();

        handleSubmission({
            fullName,
            phone,
            service: `Doctor Consultation (${mode}) — ${symptoms}`,
            landmark: `${province}: ${landmarkText}`
        });
        doctorForm.reset();
    });

    pharmacyForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const fullName = document.querySelector("#pharmName").value.trim();
        const phone = document.querySelector("#pharmPhone").value.trim();
        const medicine = document.querySelector("#medicineName").value.trim();
        const province = document.querySelector("#pharmProvince").value;
        const landmarkText = document.querySelector("#pharmLandmark").value.trim();
        const rx = document.querySelector('input[name="hasPrescription"]:checked').value;

        handleSubmission({
            fullName,
            phone,
            service: `Emergency Medicine Finder: ${medicine} (${rx})`,
            landmark: `${province}: ${landmarkText}`
        });
        pharmacyForm.reset();
    });
}

// Function 6: Update Dynamic Footer
function updateFooter() {
    const yearEl = document.querySelector("#currentyear");
    const modEl = document.querySelector("#lastModified");
    if (yearEl) yearEl.textContent = `${new Date().getFullYear()}`;
    if (modEl) modEl.textContent = `Last Modification: ${document.lastModified}`;
}

// Initialize Page
document.addEventListener("DOMContentLoaded", () => {
    renderDirectory(healthDirectory);

    const searchInput = document.querySelector("#searchMedicine");
    const districtSelect = document.querySelector("#filterDistrict");
    if (searchInput) searchInput.addEventListener("input", filterDirectory);
    if (districtSelect) districtSelect.addEventListener("change", filterDirectory);

    initForms();
    displaySavedTickets();
    updateFooter();
});