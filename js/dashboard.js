import {
    calculateLeaderboard,
    calculateAvgWeeklySteps
} from "./statistics.js"

export function buildDashboardData( records, year) {
    return {
        year,
        leaderboard: calculateLeaderboard(records),
        weeklyAverages: calculateAvgWeeklySteps(records)
    };
}