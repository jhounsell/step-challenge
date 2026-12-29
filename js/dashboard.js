import {
    calculateLeaderboard,
    calculateAvgWeeklySteps
} from "./statistics.js"

export function buildDashboardData( records, year) {

    const leaderboard = calculateLeaderboard(records);
    const weeklyAverages = calculateAvgWeeklySteps(records);

    const averagesByParticipant = new Map(
        averages.map(entry => [
            entry.participant,
            entry.averageSteps
        ])
    );

    const participants = leaderboard.map(entry => ({
        ...entry,
        averageSteps: averagesByParticipant.get(entry.participant)
    }));

    return {
        year,
        participants
    };
}