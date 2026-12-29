
export function renderDashboard(dashboardData) {
    const container = document.getElementById("leaderboard");
    const template = document.getElementById("participant-template");
    container.replaceChildren();
    dashboardData.participants.forEach(participant => {
        const row = template.contentEditable.cloneNode(true);
        row.querySelectorAll("[data-field]").forEach(element => {
            const field = element.dataset.field;
            const value = participant[field]
            element.textContent =
            typeof value === "number"
            ? value.toLocaleString("en-GB")
            : value ?? "";
        });
        container.appendChild(row);
    });
}