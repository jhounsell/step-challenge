import {
    calculateLeaderboard,
    calculateAvgWeeklySteps,
    calculateAvgDailySteps
} from "./statistics.js"

export function buildDashboardData( records, year) {

    const leaderboard = calculateLeaderboard(records);
    const averages = calculateAvgWeeklySteps(records);
    const dailyAverages = calculateAvgDailySteps(records);

    const averagesByParticipant = new Map(
        averages.map(entry => [
            entry.participant,
            entry.averageWeeklySteps
        ])
    );
    const dailyAveragesByParticipant = new Map(
        dailyAverages.map(entry => [
            entry.participant,
            entry.averageDailySteps
        ])
    );

    const participants = leaderboard.map(entry => ({
        ...entry,
        averageWeeklySteps: averagesByParticipant.get(entry.participant),
        averageDailySteps: dailyAveragesByParticipant.get(entry.participant)
    }));

    return {
        year,
        participants
    };
}