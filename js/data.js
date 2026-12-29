export function transformSteps(data) {
    const rows = data.values;

    const participants = rows[0].slice(1);

    const weeks = rows.slice(1);

    const records = [];

    weeks.forEach (row => {
        const week = row[0];
        if (!week?.trim()) return;
        participants.forEach((participant, index) => {
            const rawSteps = row[index + 1];
            if (!rawSteps) return;
            const steps = Number(rawSteps.replace(/,/g, ""));
            records.push ({
                participant,
                week,
                steps
            });
        });
    });
    return records;
}