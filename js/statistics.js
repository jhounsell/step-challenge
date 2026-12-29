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
    console.log("Input records:", records.slice(0, 5));
    const bests = records.reduce((acc, record) => {
        const { participant, week, steps } = record;
        console.log({
            participant,
            week,
            steps
        });

        if (!acc[participant] || steps > acc[participant].steps) {
            if (!week) {
                console.warn("Personal best has missing week:", {
                    participant,
                    steps,
                    previousBest: acc[participant],
                    incomingRecord: record
                });
            }
            acc[participant] = {
                steps,
                week
            };
        }
        return acc;
    }, {});
    console.log("Final bests:", bests)
    return Object.entries(bests)
        .map(([participant, data]) => ({
            participant,
            personalBest: data.steps,
            personalBestWeek: data.week
        }));
}