import {
    calculateLeaderboard,
    calculateAvgWeeklySteps,
    calculateAvgDailySteps,
    calculatePersonalBests
} from "./statistics.js"

export function buildDashboardData( records, year) {

    const leaderboard = calculateLeaderboard(records);
    const averages = calculateAvgWeeklySteps(records);
    const dailyAverages = calculateAvgDailySteps(records);
    const personalBests = calculatePersonalBests(records);
    console.log("Personal bests:", personalBests)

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
    const personalBestsbyParticipant = new Map(
        personalBests.map(entry => [
            entry.participant,
            entry
        ])
    );

    const participants = leaderboard.map(entry => ({
        ...entry,
        averageWeeklySteps: averagesByParticipant.get(entry.participant),
        averageDailySteps: dailyAveragesByParticipant.get(entry.participant),
        personalBest: personalBestsbyParticipant.get(entry.participant)?.personalBest,
        personalBestWeek: personalBestsbyParticipant.get(entry.participant)?.personalBestWeek
    }));

    return {
        year,
        participants
    };
}