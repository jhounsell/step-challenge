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
    const container = document.getElementById("weekly-average");
    container.replaceChildren();
    averages.forEach(entry => {
        const paragraph = document.createElement("p");
        paragraph.textContent =
        `${entry.participant}: ${entry.averageSteps.toLocaleString("en-GB")} steps`
        container.appendChild(paragraph);
    });

}