import { world, system } from "@minecraft/server";

/**
 * WorldClock configuration.
 * Change these values here, then reload the world.
 */
const CONFIG = {
    // HUD update interval in ticks (20 ticks is approximately 1 second).
    updateInterval: 20,

    // Text displayed before the clock.
    label: "World Time: ",

    // Action Bar text colors (Minecraft formatting codes).
    colors: {
        label: "§7",
        time: "§f"
    }
};

/**
 * Converts world time ticks (0-23999) into a 24-hour clock (HH:MM).
 * Tick 0 corresponds to 06:00, and every 1000 ticks equals one in-game hour.
 *
 * @param {number} tick Value returned by world.getTimeOfDay().
 * @returns {string} Time in HH:MM format.
 */
function formatTime(tick) {
    const normalizedTick = ((tick % 24000) + 24000) % 24000;
    const elapsedMinutes = Math.floor((normalizedTick * 60) / 1000);
    const totalMinutes = (elapsedMinutes + 6 * 60) % 1440;

    const hours = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
    const minutes = String(totalMinutes % 60).padStart(2, "0");

    return `${hours}:${minutes}`;
}

/**
 * Builds the Action Bar text using the current world time.
 *
 * @returns {string} Text ready to be displayed in the Action Bar.
 */
function buildHudText() {
    const time = formatTime(world.getTimeOfDay());
    return `${CONFIG.colors.label}${CONFIG.label}${CONFIG.colors.time}${time}`;
}

// Periodically update the Action Bar for all players.
system.runInterval(() => {
    let hudText;

    try {
        hudText = buildHudText();
    } catch (error) {
        // The world may not be ready, or its time may be unavailable.
        return;
    }

    for (const player of world.getPlayers()) {
        try {
            player.onScreenDisplay.setActionBar(hudText);
        } catch (error) {
            // The player may have left while the update was running.
        }
    }
}, CONFIG.updateInterval);

// Notify players when the add-on becomes active in their world.
world.afterEvents.playerSpawn.subscribe((event) => {
    if (!event.initialSpawn) {
        return;
    }

    event.player.sendMessage("§6[WorldClock]§r Enabled. World time is now displayed in the Action Bar.");
});

console.log("[WorldClock] v1.0.0 loaded.");
