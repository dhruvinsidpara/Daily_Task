const meetings = {
    london: "2026-01-28T09:00:00Z",
    tokyo: "2026-01-28T18:00:00+09:00",
    newYork: "2026-01-28T04:00:00-05:00"
};

function formatLocal(dateStr) {
    return new Date(dateStr).toLocaleString(undefined, {
        weekday: "long",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });
}

let meetingSummary = {};

for (let [city, time] of Object.entries(meetings)) {
    meetingSummary[city] = formatLocal(time);
}

console.log(meetingSummary);


