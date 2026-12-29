import { transformSteps } from "./data.js";
import { calculateLeaderboard } from "./statistics.js";
import { renderLeaderboard } from "./leaderboard.js";


async function loadSteps() {

    const main = document.querySelector("main[data-year]");
    const year = main.dataset.year;
    const container = document.getElementById("step-data");

    try {
        const response = await fetch(
            `/.netlify/functions/get-steps?year=${year}`
        );

        if (!response.ok) {
            throw new Error(`Failed to retrieve ${year} data`);
        }

        const data = await response.json();

        // Transform spreadsheet data
        const records = transformSteps(data);

        const leaderboard = calculateLeaderboard(records);

        renderLeaderboard(leaderboard)

        console.log(`${year} records:`, records);

        // Display transformed records for testing
       // container.textContent = JSON.stringify(records, null, 2);

    } catch (error) {
        console.error(error);
        container.textContent = "Unable to load step data.";
    }
}

loadSteps();