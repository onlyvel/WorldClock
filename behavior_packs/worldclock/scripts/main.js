import { world, system } from "@minecraft/server";

/**
 * WorldClock HUD configuration.
 * Layout and accent color are selected in the Behavior Pack settings.
 */
const CONFIG = {
    updateInterval: 20,
    defaultLayout: "default",
    defaultColor: "orange",
    colors: {
        orange: "§6",
        blue: "§9",
        red: "§c",
        magenta: "§d",
        pink: "§d",
        green: "§a",
        yellow: "§e",
        black: "§0",
        purple: "§5",
        cyan: "§b",
        white: "§f",
        gray: "§7"
    },
    textColor: "§f"
};

/**
 * Read the world-level settings selected in the pack settings screen.
 * Values are validated so an unknown setting safely falls back to defaults.
 */
function getHudSettings() {
    let settings = {};

    try {
        settings = world.getPackSettings();
    } catch (error) {
        // Keep default settings if pack settings are unavailable.
    }

    const selectedLayout = settings["worldclock:layout"];
    const selectedColor = settings["worldclock:color"];

    const layout = selectedLayout === "day_only" ? "day_only" : CONFIG.defaultLayout;
    const color = Object.prototype.hasOwnProperty.call(CONFIG.colors, selectedColor)
        ? selectedColor
        : CONFIG.defaultColor;

    return {
        layout,
        accent: CONFIG.colors[color]
    };
}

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
 * @param {{ layout: string, accent: string }} hudSettings
 * @returns {string} Formatted HUD text.
 */
function buildHudText(player, hudSettings) {
    const day = world.getDay();
    const accent = hudSettings.accent;
    const text = CONFIG.textColor;

    if (hudSettings.layout === "day_only") {
        return `${accent}DAY ${text}${day}`;
    }

    const coordinates = formatCoordinates(player);
    const time = formatTime(world.getTimeOfDay());

    return `${accent}XYZ ${text}${coordinates} ${accent}| ${text}DAY ${day} ${accent}[${text}${time}${accent}]`;
}

// Refresh settings periodically so changes take effect without restarting the world.
system.runInterval(() => {
    const hudSettings = getHudSettings();

    for (const player of world.getPlayers()) {
        try {
            player.onScreenDisplay.setActionBar(buildHudText(player, hudSettings));
        } catch (error) {
            // The player may have left or become unavailable during the update.
        }
    }
}, CONFIG.updateInterval);

console.log("[WorldClock] v1.1.0 loaded.");
