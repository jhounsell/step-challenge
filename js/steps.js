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

        console.log(`${year} data:`, data);

        container.textContent = JSON.stringify(data, null, 2);

    } catch (error) {
        console.error(error);
        container.textContent = "Unable to load step data.";
    }
}

loadSteps();