export function calculateTotals(records) {
    const totals = {};
    records.forEach(record => {
        const { participant, steps } = record;
        if (!totals[participant]) {
            totals[participant] = 0;
        }
        totals[participant] += steps;
    });
    return totals
}

export function calculateLeaderboardHistory(records) {
    const leaderboardHistory = {};
    const cumulativeTotals = {};

    const weeks = [...new Set(records.map(record => record.week))];

    weeks.forEach(week => {
        const weekRecords = records.filter(record => record.week === week);

        weekRecords.forEach(record => {
            const { participant, steps } = record;

            if (cumulativeTotals[participant] === undefined) {
                cumulativeTotals[participant] = 0;
            }

            cumulativeTotals[participant] += steps;
        });

        leaderboardHistory[week] = Object.entries(cumulativeTotals)
            .map(([participant, steps]) => ({
                participant,
                steps
            }))
            .sort((a, b) => b.steps - a.steps )
            .map((participant, index) => ({
                rank: index+1,
                ...participant
            }));
    });

    return leaderboardHistory;
}

export function calculateLeaderboard(records) {
    const totals = calculateTotals(records);
    return Object.entries(totals)
        .map(([participant, totalSteps]) => ({
            participant,
            totalSteps
        }))
        .sort((a, b) => b.totalSteps - a.totalSteps)
        .map((participant, index) => ({
            rank: index +1,
            ...participant
        }));
}

export function calculateAvgWeeklySteps(records) {
    const totals = records.reduce((acc, record) => {
        const { participant, steps } = record;

        if (!acc[participant]) {
            acc[participant] = {
                totalSteps: 0,
                weeks: 0
            };
        }
        acc[participant].totalSteps += steps;
        acc[participant].weeks += 1;
        return acc
    }, {});
    return Object.entries(totals)
        .map(([participant, data]) => ({
            participant,
            averageWeeklySteps: Math.round(data.totalSteps / data.weeks),
        }))
        .sort((a, b) => b.averageWeeklySteps - a.averageWeeklySteps);


}
export function calculateAvgDailySteps(records) {
    const totals = records.reduce((acc, record) => {
        const { participant, steps } = record;

        if (!acc[participant]) {
            acc[participant] = {
                totalSteps: 0,
                weeks: 0
            };
        }
        acc[participant].totalSteps += steps;
        acc[participant].weeks += 1;
        return acc
    }, {});
    return Object.entries(totals)
        .map(([participant, data]) => ({
            participant,
            averageDailySteps: Math.round(data.totalSteps / (data.weeks * 7)),
        }))
        .sort((a, b) => b.averageDailySteps - a.averageDailySteps);
}

export function calculatePersonalBests(records) {
    const bests = records.reduce((acc, record) => {
        const { participant, week, steps } = record;
        console.log({
            participant,
            week,
            steps
        });

        if (!acc[participant] || steps > acc[participant].steps) {
            acc[participant] = {
                steps,
                week
            };
        }
        return acc;
    }, {});
    return Object.entries(bests)
        .map(([participant, data]) => ({
            participant,
            personalBest: data.steps,
            personalBestWeek: data.week
        }));
}

export function calculateGaps(leaderboard) {
    return leaderboard.map((entry, index) => {
        const leader = leaderboard[0];
        const previous = leaderboard[index - 1];
        return {
            ...entry,
            gapToLeader: leader.totalSteps - entry.totalSteps,
            gapToNext: previous
                ? previous.totalSteps - entry.totalSteps
                : 0
        }
    })
}