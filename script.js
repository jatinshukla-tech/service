
const services = [
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
    {
        name: "Payments API",
        status: "Degraded",
        update: "Payment confirmations may take longer than usual."
    },
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
];

const serviceList = document.getElementById("serviceList");
const statusFilter = document.getElementById("statusFilter");
const serviceSelect = document.getElementById("serviceSelect");
const incidentForm = document.getElementById("incidentForm");
const incidentSummary = document.getElementById("incidentSummary");

// Display services
function renderServices() {
    const filter = statusFilter.value;

    const filteredServices = services.filter(service =>
        filter === "All" || service.status === filter
    );

    serviceList.innerHTML = "";

    document.getElementById("emptyState").hidden =
        filteredServices.length !== 0;

    filteredServices.forEach(service => {
        const row = document.createElement("div");
        row.className = "table-row";

        const name = document.createElement("span");
        name.textContent = service.name;

        const status = document.createElement("span");
        status.textContent = service.status;
        status.className = "status " + service.status;

        const update = document.createElement("span");
        update.textContent = service.update;

        row.append(name, status, update);
        serviceList.appendChild(row);
    });
}

// Update service counts
function updateCounts() {
    const counts = {
        Operational: 0,
        Degraded: 0,
        Outage: 0
    };

    services.forEach(service => {
        counts[service.status]++;
    });

    document.getElementById("operationalCount").textContent =
        counts.Operational;

    document.getElementById("degradedCount").textContent =
        counts.Degraded;

    document.getElementById("outageCount").textContent =
        counts.Outage;

    const affected = counts.Degraded + counts.Outage;
    const message = document.getElementById("overallMessage");

    if (affected === 0) {
        message.textContent = "● All services are operational";
    } else {
        message.textContent = "● Some services are affected";
    }
}

// Populate service dropdown
function populateServices() {
    services.forEach(service => {
        const option = document.createElement("option");
        option.value = service.name;
        option.textContent = service.name;
        serviceSelect.appendChild(option);
    });
}

// Filter services
statusFilter.addEventListener("change", renderServices);

// Character counter
incidentSummary.addEventListener("input", () => {
    document.getElementById("characterCount").textContent =
        `${incidentSummary.value.length}/120 characters`;
});

// Incident form validation
incidentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const selectedService = serviceSelect.value;
    const summary = incidentSummary.value.trim();

    const serviceError = document.getElementById("serviceError");
    const summaryError = document.getElementById("summaryError");
    const formMessage = document.getElementById("formMessage");

    serviceError.textContent = "";
    summaryError.textContent = "";
    formMessage.textContent = "";

    let valid = true;

    if (!selectedService) {
        serviceError.textContent = "Please select a service.";
        valid = false;
    }

    if (summary.length < 10 || summary.length > 120) {
        summaryError.textContent =
            "Summary must contain 10 to 120 characters.";
        valid = false;
    }

    if (!valid) {
        return;
    }

    formMessage.textContent =
        `Incident report submitted successfully for ${selectedService}.`;

    incidentForm.reset();

    document.getElementById("characterCount").textContent =
        "0/120 characters";
});

// Initial setup
populateServices();
renderServices();
updateCounts();

console.log("Service Status Dashboard Loaded");
