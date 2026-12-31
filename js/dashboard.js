import {
    calculateLeaderboard,
    calculateGaps,
    calculateAvgWeeklySteps,
    calculateAvgDailySteps,
    calculatePersonalBests,
    calculateLeaderboardHistory,
} from "./statistics.js"
import { buildLeaderboardChartData, } from "./ui.js";

export function buildDashboardData( records, year) {

    const leaderboard = calculateGaps(calculateLeaderboard(records));
    const averages = calculateAvgWeeklySteps(records);
    const dailyAverages = calculateAvgDailySteps(records);
    const personalBests = calculatePersonalBests(records);
    const leaderboardHistory = calculateLeaderboardHistory(records);
    const chartData = buildLeaderboardChartData(leaderboardHistory);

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
        participants,
        participantCount: participants.length,
        leader: participants[0]?.participant ?? "No leader yet",
        runnerUp: participants[1]?.participant,
        thirdPlace: participants[2]?.participant,
        gapBetweenFirstAndSecond: participants[1]?.gapToLeader ?? 0,
        gapBetweenSecondAndThird: participants[2]?.gapToNext ?? 0,
        gapBetweenFirstAndThird: participants[2]?.gapToLeader ?? 0,
        leaderSteps: participants[0]?.totalSteps ?? 0,
        leaderboardHistory,
        chartData
    };
}