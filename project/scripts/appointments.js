javascript
document.addEventListener("DOMContentLoaded", () => {
    const btnTabDoctor = document.getElementById("btnTabDoctor");
    const btnTabPharmacy = document.getElementById("btnTabPharmacy");
    const doctorForm = document.getElementById("doctorForm");
    const pharmacyForm = document.getElementById("pharmacyForm");
    const serviceTabs = document.getElementById("serviceTabs");
    const formContainer = document.querySelector(".form-container");

    // 1. Guhinduranya Tabs
    if (btnTabDoctor && btnTabPharmacy) {
        btnTabDoctor.addEventListener("click", () => {
            btnTabDoctor.classList.add("active");
            btnTabPharmacy.classList.remove("active");
            doctorForm.classList.remove("hidden");
            pharmacyForm.classList.add("hidden");
        });

        btnTabPharmacy.addEventListener("click", () => {
            btnTabPharmacy.classList.add("active");
            btnTabDoctor.classList.remove("active");
            pharmacyForm.classList.remove("hidden");
            doctorForm.classList.add("hidden");
        });
    }

    // 2. Gukora Ticket Number (urugero: TMD-739721-H5T5Y9)
    function generateTicketNumber() {
        const digits = Math.floor(100000 + Math.random() * 900000);
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        let suffix = "";
        for (let i = 0; i < 6; i++) {
            suffix += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return `TMD-${digits}-${suffix}`;
    }

    // 3. Kubaka no kwerekana Ticket Card ako kanya
    function renderTicket(data) {
        const ticketNumber = generateTicketNumber();
        const now = new Date().toLocaleString("en-US", {
            dateStyle: "medium",
            timeStyle: "short"
        });

        // Kubika muri localStorage
        const saved = JSON.parse(localStorage.getItem("telemed_tickets") || "[]");
        saved.push({ ticketNumber, ...data, createdAt: now });
        localStorage.setItem("telemed_tickets", JSON.stringify(saved));

        // Guhisha forms
        if (serviceTabs) serviceTabs.style.display = "none";
        if (doctorForm) doctorForm.style.display = "none";
        if (pharmacyForm) pharmacyForm.style.display = "none";

        // Gusiba ticket ishaje niba ihari
        const oldTicket = document.getElementById("ticketConfirmation");
        if (oldTicket) oldTicket.remove();

        // Kurema Ticket Card nshya
        const ticketHTML = `
            <div id="ticketConfirmation" style="background:#fff; border-top:6px solid #10b981; border-radius:16px; padding:2rem; box-shadow:0 20px 40px -15px rgba(15,23,42,0.12); margin-top:1rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #e2e8f0; padding-bottom:0.85rem; margin-bottom:1.25rem;">
                    <span style="background:#dcfce7; color:#166534; font-weight:700; font-size:0.85rem; padding:0.35rem 0.9rem; border-radius:999px;">✓ Request Confirmed</span>
                    <span style="font-size:0.85rem; color:#475569;">${now}</span>
                </div>
                <p style="font-size:1.05rem; margin-bottom:0.65rem;">Dear <strong>${data.fullName}</strong>,</p>
                <p style="color:#475569; margin-bottom:1.25rem;">This confirmation verifies that your support ticket has been created. Please see the details of your request below:</p>
                <div style="background:#f8fafc; border:1px solid #cbd5e1; border-left:5px solid #0b5ed7; border-radius:10px; padding:1.25rem; margin-bottom:1.5rem;">
                    <p style="margin:0.5rem 0;"><strong>Support Ticket Number:</strong> <span style="font-family:monospace; font-size:1.1rem; font-weight:700; color:#084298; background:#dbeafe; padding:0.2rem 0.6rem; border-radius:5px;">${ticketNumber}</span></p>
                    <p style="margin:0.5rem 0;"><strong>Name on Ticket:</strong> ${data.fullName}</p>
                    <p style="margin:0.5rem 0;"><strong>Phone / WhatsApp:</strong> ${data.phone}</p>
                    <p style="margin:0.5rem 0;"><strong>Support Ticket Status:</strong> <span style="background:#16a34a; color:#fff; font-weight:700; font-size:0.82rem; padding:0.15rem 0.65rem; border-radius:5px;">Received</span></p>
                    <p style="margin:0.5rem 0;"><strong>Support Ticket:</strong> ${data.service}</p>
                    <p style="margin:0.5rem 0;"><strong>Location &amp; Landmark:</strong> ${data.province} (${data.landmark})</p>
                    <p style="margin:0.5rem 0;"><strong>Notes:</strong> ${data.extra}</p>
                </div>
                <p style="line-height:1.6; margin-bottom:1.5rem;">Sincerely,<br><strong>TeleMed Burundi Support Services</strong></p>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.85rem;">
                    <button type="button" onclick="window.print()" class="btn-secondary">🖨️ Print / Save Ticket</button>
                    <button type="button" id="btnNewReq" class="btn-primary">➕ Submit Another Request</button>
                </div>
            </div>
        `;

        formContainer.insertAdjacentHTML("beforeend", ticketHTML);
        window.scrollTo({ top: 0, behavior: "smooth" });

        document.getElementById("btnNewReq").addEventListener("click", () => {
            document.getElementById("ticketConfirmation").remove();
            if (serviceTabs) serviceTabs.style.display = "grid";
            if (doctorForm) {
                doctorForm.style.display = "block";
                doctorForm.classList.remove("hidden");
            }
            if (pharmacyForm) {
                pharmacyForm.style.display = "";
                pharmacyForm.classList.add("hidden");
            }
            btnTabDoctor.classList.add("active");
            btnTabPharmacy.classList.remove("active");
        });
    }

    // 4. Submit Doctor Form
    if (doctorForm) {
        doctorForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const title = document.getElementById("docTitle").value;
            const name = document.getElementById("docFullName").value.trim();
            const phone = document.getElementById("docPhone").value.trim();
            const province = document.getElementById("docProvince").value;
            const landmark = document.getElementById("docLandmark").value.trim();
            const visitType = document.querySelector('input[name="visitType"]:checked').value;
            const symptoms = document.getElementById("docSymptoms").value.trim();

            renderTicket({
                fullName: `${title} ${name}`,
                phone,
                service: `Doctor Consultation – ${visitType}`,
                province,
                landmark,
                extra: symptoms
            });
            doctorForm.reset();
        });
    }

    // 5. Submit Pharmacy Form
    if (pharmacyForm) {
        pharmacyForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("pharmName").value.trim();
            const phone = document.getElementById("pharmPhone").value.trim();
            const medicine = document.getElementById("medicineName").value.trim();
            const province = document.getElementById("pharmProvince").value;
            const landmark = document.getElementById("pharmLandmark").value.trim();
            const prescription = document.querySelector('input[name="hasPrescription"]:checked').value;

            renderTicket({
                fullName: name,
                phone,
                service: `Emergency Medicine Finder – ${medicine}`,
                province,
                landmark,
                extra: `Prescription: ${prescription}`
            });
            pharmacyForm.reset();
        });
    }
});
