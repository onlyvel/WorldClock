<div align="center">

# 🕒 WorldClock

**Waktu dunia Minecraft, langsung di HUD.**

![Minecraft Bedrock](https://img.shields.io/badge/Minecraft-Bedrock%20Edition-62B47A?style=for-the-badge&logo=minecraft&logoColor=white)
![Platform](https://img.shields.io/badge/Platform-Bedrock-3B82F6?style=for-the-badge)
![Type](https://img.shields.io/badge/Type-Behavior%20Pack-8B5CF6?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-In%20Development-F59E0B?style=for-the-badge)

**Minecraft Bedrock Edition** · Behavior Pack · World Time HUD

</div>

---

## 📖 About

**WorldClock** is a Minecraft Bedrock addon that displays the current in-game world time in a clean **24-hour format** directly on the HUD.

The time is read from the Minecraft world clock and displayed through the Action Bar, so players can check the time without opening chat or the debug screen.

WorldClock is made for **Minecraft Bedrock Edition** and uses the Bedrock Script API. It is a separate project from Java Edition mods such as Fabric-based Day Counter.

---

<div align="center">

<img src="assets/readme/features.svg" alt="Features" width="100%">

</div>



| Feature | Description |
|:--|:--|
| 🕒 **24-hour clock** | Displays time from `00:00` to `23:59`, without AM/PM. |
| 🌍 **World time** | Uses Minecraft's in-game time, not your device's real-world clock. |
| ⚡ **Lightweight HUD** | Updates the displayed time periodically through the Action Bar. |
| 🎮 **Multiplayer support** | Designed to show each player their current world time. |
| 🧩 **Behavior Pack** | Uses the Bedrock Script API. No custom Resource Pack is required for the basic display. |

---

## 🖼️ Preview

<div align="center">

<!-- Add a gameplay screenshot here -->

*In-game HUD preview*

</div>

---

<div align="center">

<img src="assets/readme/notes.svg" alt="Notes" width="100%">

</div>



- WorldClock displays **Minecraft world time**, not real-world time.
- Minecraft time `00:00` corresponds to approximately **06:00** on a real-world clock.
- The Action Bar is shared with other scripts and addons. Another addon that writes to it may overwrite the WorldClock display.
- If `doDaylightCycle` is disabled, the world clock stops advancing and the displayed time will remain unchanged.
- A compatible **Behavior Pack** and the required `@minecraft/server` module are needed.
- Resource Packs are optional and are only needed for additional visual changes.

---

<div align="center">

<img src="assets/readme/credits.svg" alt="Credits" width="100%">

</div>



<div align="center">

**WORLDClock · MINECRAFT BEDROCK ADDON**

Made by **kaeldev55**

</div>

