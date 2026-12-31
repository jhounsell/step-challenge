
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
    dashboardData.participants.forEach(record => {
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

    //Render leaderboard history

    const chartCanvas = document.getElementById("leaderboard-chart");

new Chart(chartCanvas, {
    type: "line",
    data: dashboardData.chartData,
    options: {
        scales: {
            y: {
                beginAtZero: false,
                ticks: {
                        callback: value => Number(value).toLocaleString("en-GB")
                        },
                title: {
                display: true,
                text: "Cumulative steps"
    }
}

        }
    }
});
}

export function buildLeaderboardChartData(leaderboardHistory) {
    // Get weeks in chronological order
    const weeks = Object.keys(leaderboardHistory).slice(-12);
    const latestWeek = weeks[weeks.length - 1];
    const topThree = latestWeek ? leaderboardHistory[latestWeek]
        .slice(0,3)
        .map(record => record.participant)
        : [];

    // Get all unique participants
    const participants = [
        ...new Set(
            Object.values(leaderboardHistory)
                .flat()
                .map(record => record.participant)
        )
    ];

    // Build one dataset per participant
    const datasets = topThree.map(participant => ({
        label: participant,
        data: weeks.map(week => {
            const record = leaderboardHistory[week]
                .find(record => record.participant === participant);

            return record?.steps ?? null;
        })
    }));

    return {
        labels: weeks,
        datasets
    };
}