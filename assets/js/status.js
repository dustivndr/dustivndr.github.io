// STATUS LOADER

(() => {
    const GIST_URL = "https://gist.githubusercontent.com/dustivndr/135424b0820aa75c8ce424bec3d51feb/raw/status.json";
    const MY_TIMEZONE = "Asia/Jakarta";

    function getTimeContext(timeZone = MY_TIMEZONE) {
        const now = new Date();
        const parts = new Intl.DateTimeFormat("en-US", {
            timeZone,
            weekday: "short",
            hour: "numeric",
            hour12: false
        }).formatToParts(now);

        const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "";
        const hourRaw = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
        const hour = hourRaw === 24 ? 0 : hourRaw;

        const isWeekend = weekdayStr === "Sat" || weekdayStr === "Sun";
        const isWeekendNight = isWeekend && (hour >= 18 || hour < 5);

        return { isWeekend, isWeekendNight, hour };
    }

    function getFallbackText(key) {
        const { isWeekend, isWeekendNight, hour } = getTimeContext();

        if (key === "scent") {
            return isWeekendNight ? "Miniso Mountain Night" : "HMNS Farhampton";
        }
        if (key === "wrist") {
            return isWeekend ? "Seiko 5 SNXA09" : "Casio AE-1200WH";
        }
        if (key === "building" || key === "playing") {
            return (hour >= 23 || hour < 6) ? "Resting" : "Nothing right now";
        }
        return "Nothing right now";
    }

    function setStatusField(key, text) {
        document.querySelectorAll(`[data-status="${key}"]`).forEach((el) => {
            el.textContent = text;
            if (key === "building") el.dataset.fallback = text;
        });
    }

    function renderAll(data = {}) {
        ["building", "wrist", "scent", "playing"].forEach((key) => {
            const raw = data[key];
            const hasValue = typeof raw === "string" && raw.trim().length > 0;
            setStatusField(key, hasValue ? raw.trim() : getFallbackText(key));
        });
    }

    async function init() {
        // Render fallbacks immediately so wrist & scent are never blank while loading
        renderAll({});

        try {
            const res = await fetch(`${GIST_URL}?t=${Date.now()}`, { cache: "no-store" });
            if (!res.ok) return;
            const data = await res.json();
            renderAll(data || {});
        } catch (err) {
            console.warn("Status Gist load failed:", err);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();