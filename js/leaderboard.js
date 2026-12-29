export function renderLeaderboard(leaderboard) {
    const container = document.getElementById("leaderboard");
    leaderboard.forEach(entry => {
        const paragraph = document.createElement("p");
        paragraph.textContent = 
        `${entry.rank}. ${entry.participant}: ${entry.totalSteps.toLocaleString("en-GB")} steps`;
        container.appendChild(paragraph);
    });
}