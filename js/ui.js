
export function renderDashboard(dashboardData) {
    const container = document.getElementById("leaderboard");
    const container2 = document.getElementById("leaderboard-2");
    const template = document.getElementById("participant-template");
    const template2 = document.getElementById("pb-template");
    container.replaceChildren();
    dashboardData.participants.forEach(participant => {
        const row = template.content.cloneNode(true);
        row.querySelectorAll("[data-field]").forEach(element => {
            const field = element.dataset.field;
            const value = participant[field]
            element.textContent =
            typeof value === "number"
            ? value.toLocaleString("en-GB")
            : value ?? "";
        });
        container.appendChild(row);
        const row2 = template2.content.cloneNode(true);
        row2.querySelectorAll("[data-field]").forEach(element => {
            const field = element.dataset.field;
            const value = participant[field]
            element.textContent =
            typeof value === "number"
            ? value.toLocaleString("en-GB")
            : value ?? "";
        });
        container2.appendChild(row);
    });
    document.querySelectorAll("[data-dashboard]").forEach(element => {
        const field = element.dataset.dashboard;
        const value = dashboardData[field];
        element.textContent =
            typeof value === "number"
            ? value.toLocaleString("en-GB")
            :value ?? "";
    })
}