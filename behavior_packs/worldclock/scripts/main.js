import { world, system } from "@minecraft/server";

/**
 * WorldClock configuration.
 * Change these values here, then reload the world.
 */
const CONFIG = {
    // HUD update interval in ticks (20 ticks is approximately 1 second).
    updateInterval: 20,

    // Minecraft text formatting colors.
    colors: {
        accent: "§6",
        text: "§f"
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
 * Formats a player's position as block coordinates.
 *
 * @param {import("@minecraft/server").Player} player
 * @returns {string} Integer X, Y, and Z coordinates.
 */
function formatCoordinates(player) {
    const { x, y, z } = player.location;

    return `${Math.floor(x)} ${Math.floor(y)} ${Math.floor(z)}`;
}

/**
 * Builds the Action Bar text for an individual player.
 *
 * @param {import("@minecraft/server").Player} player
 * @returns {string} Formatted HUD text.
 */
function buildHudText(player) {
    const coordinates = formatCoordinates(player);
    const day = world.getDay();
    const time = formatTime(world.getTimeOfDay());

    return `${CONFIG.colors.accent}XYZ ${CONFIG.colors.text}${coordinates} ${CONFIG.colors.accent}| ${CONFIG.colors.text}DAY ${day} ${CONFIG.colors.accent}[${CONFIG.colors.text}${time}${CONFIG.colors.accent}]`;
}

// Update each player's Action Bar with their own coordinates.
system.runInterval(() => {
    for (const player of world.getPlayers()) {
        try {
            player.onScreenDisplay.setActionBar(buildHudText(player));
        } catch (error) {
            // The player may have left or become unavailable during the update.
        }
    }
}, CONFIG.updateInterval);

console.log("[WorldClock] v1.1.0 loaded.");
