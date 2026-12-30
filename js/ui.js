
export function renderDashboard(dashboardData) {
    //Render leaderboard table
    const container = document.getElementById("leaderboard");
    const template = document.getElementById("participant-template");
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
    });
    //Render personal bests table
    const tbody = document.getElementById("personal-bests");
    if (tbody) {
        tbody.replaceChildren();
        personalBests.forEach(record => {
            const row = document.createElement("tr");
            [record.participant, record.steps.toLocaleString("en-GB"), record.week]
            .forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });
            tbody.appendChild(row);
        });
    }
    //Make values available for dynamic text
    document.querySelectorAll("[data-dashboard]").forEach(element => {
        const field = element.dataset.dashboard;
        const value = dashboardData[field];
        element.textContent =
            typeof value === "number"
            ? value.toLocaleString("en-GB")
            :value ?? "";
    });
}