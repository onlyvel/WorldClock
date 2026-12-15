<div align="center">

<img src="https://raw.githubusercontent.com/onlyvel/WorldClock/main/assets/readme/banner.svg" alt="WorldClock banner" width="100%">

[![Minecraft Bedrock](https://img.shields.io/badge/Minecraft-Bedrock%20Edition-62B47A?style=for-the-badge&logo=minecraft&logoColor=white)](https://www.minecraft.net/)
![CurseForge Downloads](https://img.shields.io/curseforge/dt/1875522?logo=curseforge&logoColor=white&label=CurseForge%20Downloads&style=for-the-badge)
![Type](https://img.shields.io/badge/Type-Behavior%20%2B%20Resource%20Pack-8B5CF6?style=for-the-badge)
[![Source Code](https://img.shields.io/badge/Source%20Code-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/onlyvel/WorldClock)

</div>

---

**WorldClock** is a Minecraft Bedrock addon that displays the current in-game world time directly above the hotbar. It uses a 24-hour clock format, allowing players to check the time without opening chat or the debug screen.

The addon includes an optional companion Resource Pack that removes the Action Bar's background while keeping its text visible.

<div align="center">

<img src="assets/readme/preview.jpg" alt="WorldClock in-game HUD preview" width="100%">

<sub><i>WorldClock HUD displayed in-game</i></sub>

</div>

---

<p align="center">
  <img src="https://raw.githubusercontent.com/onlyvel/WorldClock/main/assets/readme/features.svg" alt="Features" width="100%">
</p>

| Feature | Description |
|:--|:--|
| **24-hour clock** | Displays world time in 00:00 format, without AM/PM. |
| **Real-time updates** | Updates the displayed time periodically through the Action Bar. |
| **World time sync** | Reads the time directly from the Minecraft world. |
| **Coordinates and day** | Displays the player's coordinates and current world day. |
| **Transparent Action Bar** | Optional Resource Pack removes the Action Bar background. |
| **Lightweight** | Keeps the time visible without opening additional menus. |
| **Bedrock support** | Uses the Minecraft Bedrock Script API and Resource Pack UI JSON. |

---

### Installation

1. Import or copy the Behavior Pack from `behavior_packs/worldclock`.
2. Import or copy the optional Resource Pack from `resource_packs/worldclock_ui`.
3. Activate **WorldClock** in the world's Behavior Packs.
4. Activate **WorldClock UI** in the world's Resource Packs.

The transparent background feature requires the **WorldClock UI** Resource Pack. Without it, the addon still displays the HUD with Minecraft's default Action Bar background.

---

<p align="center">
  <img src="https://raw.githubusercontent.com/onlyvel/WorldClock/main/assets/readme/notes.svg" alt="Notes" width="100%">
</p>

- **Achievement-friendly design:** WorldClock does not change gameplay progression or provide gameplay advantages. However, Minecraft may disable achievements when custom Behavior Packs are active.
- WorldClock displays Minecraft world time, not your device's real-world clock.
- The Action Bar is shared with other scripts and addons, so another addon may overwrite the time display.
- The UI Resource Pack changes the Action Bar background globally, including messages from other addons.
