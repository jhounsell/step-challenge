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