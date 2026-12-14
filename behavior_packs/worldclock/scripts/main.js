import { world, system } from "@minecraft/server";

/**
 * Minecraft's standard day cycle is 24,000 ticks.
 * 20 ticks = 1 real-world second, so one in-game day lasts 20 minutes.
 */
const TIME = {
    ticksPerDay: 24000,
    ticksPerHour: 1000,
    minutesPerHour: 60,
    hoursPerDay: 24,
    dayStartHour: 6
};

/**
 * WorldClock HUD configuration.
 * Coordinates, day count, and world time are always displayed together.
 */
const CONFIG = {
    updateInterval: 20,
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
 * Hide the duplicate vanilla Position and Days Played overlays.
 * These are world game rules, so this changes the world's saved settings.
 */
function hideVanillaHud() {
    try {
        world.gameRules.showCoordinates = false;
        world.gameRules.showDaysPlayed = false;
    } catch (error) {
        console.warn("[WorldClock] Could not hide the vanilla coordinate/day HUD.");
    }
}

/**
 * Read the selected accent color from Behavior Pack settings.
 * Unknown values safely fall back to the default color.
 *
 * @returns {{ accent: string }}
 */
function getHudSettings() {
    let settings = {};

    try {
        settings = world.getPackSettings();
    } catch (error) {
        // Keep the default color if pack settings are unavailable.
    }

    const selectedColor = settings["worldclock:color"];
    const color = Object.prototype.hasOwnProperty.call(CONFIG.colors, selectedColor)
        ? selectedColor
        : CONFIG.defaultColor;

    return {
        accent: CONFIG.colors[color]
    };
}

/**
 * Converts Minecraft world-time ticks into a 24-hour clock.
 * Tick 0 is 06:00; each 1,000 ticks advances the clock by one hour.
 *
 * @param {number} tick Value returned by world.getTimeOfDay().
 * @returns {string} Time in HH:MM format.
 */
function formatTime(tick) {
    const normalizedTick = ((tick % TIME.ticksPerDay) + TIME.ticksPerDay) % TIME.ticksPerDay;
    const elapsedMinutes = Math.floor(
        (normalizedTick * TIME.minutesPerHour) / TIME.ticksPerHour
    );
    const totalMinutes = (
        elapsedMinutes + TIME.dayStartHour * TIME.minutesPerHour
    ) % (TIME.hoursPerDay * TIME.minutesPerHour);

    const hours = String(Math.floor(totalMinutes / TIME.minutesPerHour)).padStart(2, "0");
    const minutes = String(totalMinutes % TIME.minutesPerHour).padStart(2, "0");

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
 * Builds the complete WorldClock Action Bar text.
 *
 * @param {import("@minecraft/server").Player} player
 * @param {{ accent: string }} hudSettings
 * @returns {string} Formatted HUD text.
 */
function buildHudText(player, hudSettings) {
    const day = world.getDay();
    const accent = hudSettings.accent;
    const text = CONFIG.textColor;
    const coordinates = formatCoordinates(player);
    const time = formatTime(world.getTimeOfDay());

    return `${accent}XYZ ${text}${coordinates} ${accent}| ${text}DAY ${day} ${accent}[${text}${time}${accent}]`;
}

// Apply the vanilla HUD cleanup once when the script starts.
let vanillaHudHidden = false;

system.runInterval(() => {
    if (!vanillaHudHidden) {
        hideVanillaHud();
        vanillaHudHidden = true;
    }

    const hudSettings = getHudSettings();

    for (const player of world.getPlayers()) {
        try {
            player.onScreenDisplay.setActionBar(buildHudText(player, hudSettings));
        } catch (error) {
            // The player may have left or become unavailable during the update.
        }
    }
}, CONFIG.updateInterval);

console.log("[WorldClock] v1.1.2 loaded.");
