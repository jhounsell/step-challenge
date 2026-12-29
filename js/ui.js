export function renderLeaderboard(leaderboard) {
    const container = document.getElementById("leaderboard");
    leaderboard.forEach(entry => {
        const paragraph = document.createElement("p");
        paragraph.textContent = 
        `${entry.rank}. ${entry.participant}: ${entry.totalSteps.toLocaleString("en-GB")} steps`;
        container.appendChild(paragraph);
    });
}

export function renderAvgWeeklySteps(averages) {
    const weeklyContainer = document.getElementById("weekly-average");
    weeklyContainer.replaceChildren();
    averages.forEach(entry => {
        const paragraph = document.createElement("p");
        paragraph.textContent =
        `${entry.participant}: ${entry.averageWeeklySteps.toLocaleString("en-GB")} steps`
        weeklyContainer.appendChild(paragraph);
    });
    const dailyContainer = document.getElementById("daily-average");
    dailyContainer.forEach(entry => {
        averages.forEach(entry => {
            const paragraph = document.createElement("p");
            paragraph.textContent = 
            `${entry.participant}: ${entry.averageDailySteps.toLocaleString("en-GB")} steps`
            dailyContainer.appendChild(paragraph);
        });
    })

}