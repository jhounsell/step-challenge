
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
    container.appendChild(row);
    });
    //Render personal bests table
    const personalBestsContainer = document.getElementById("personal-bests");
    const personalBestsTemplate = document.getElementById("pb-template");
    personalBestsContainer.replaceChildren();
    dashboardData.personalBests.forEach(record => {
        const row = personalBestsTemplate.content.cloneNode(true);
        row.querySelectorAll("[data-field]").forEach(element => {
            const field = element.dataset.field;
            const value = record[field];

            element.textContent =
            typeof value === "number"
            ? value.toLocaleString("en-GB")
            : value ?? "";
        });
        personalBestsContainer.appendChild(row);
    });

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