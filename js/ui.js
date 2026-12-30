
export function renderDashboard(dashboardData) {
    //Render leaderboard table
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