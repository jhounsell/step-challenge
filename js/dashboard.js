import {
    calculateLeaderboard,
    calculateAvgWeeklySteps
} from "./statistics.js"

export function buildDashboardData( records, year) {

    const leaderboard = calculateLeaderboard(records);
    const averages = calculateAvgWeeklySteps(records);

    const averagesByParticipant = new Map(
        averages.map(entry => [
            entry.participant,
            entry.averageWeeklySteps
        ])
    );

    const participants = leaderboard.map(entry => ({
        ...entry,
        averageWeeklySteps: averagesByParticipant.get(entry.participant)
    }));

    return {
        year,
        participants
    };
}