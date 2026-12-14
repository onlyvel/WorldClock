<div align="center">

<!-- ⬇️ Ganti semua placeholder {{...}} dengan milikmu sendiri -->

<img src="{{BANNER_IMAGE_URL}}" alt="WorldClock banner" width="100%">

# 🕒 WorldClock

**{{TAGLINE — contoh: Waktu dunia Minecraft dalam format 24 jam, langsung di HUD.}}**

[![Minecraft](https://img.shields.io/badge/Minecraft-Bedrock%20{{MINECRAFT_VERSION}}-62B47A?style=for-the-badge&logo=minecraft&logoColor=white)]({{LINK_DOWNLOAD}})
[![Version](https://img.shields.io/badge/versi-{{ADDON_VERSION}}-3B82F6?style=for-the-badge)](/{{LINK_RELEASES}})
[![Download](https://img.shields.io/badge/unduh-{{NAMA_PLATFORM-contoh:_MCPEDL}}-1BD96A?style=for-the-badge)]({{LINK_DOWNLOAD}})
[![License](https://img.shields.io/badge/lisensi-{{NAMA_LISENSI-contoh:_MIT}}-9CA3AF?style=for-the-badge)]({{LINK_FILE_LISENSI}})
[![Status](https://img.shields.io/badge/status-{{STATUS-contoh:_Beta}}-F59E0B?style=for-the-badge)]()

<br>

**Minecraft Bedrock {{MINECRAFT_VERSION}}** · {{JENIS-contoh: Behavior Pack}} · **v{{ADDON_VERSION}}**

</div>

<br>

---

<br>

### 📖 Deskripsi

**WorldClock** adalah addon Minecraft Bedrock yang menampilkan **waktu dunia** (in-game time) dalam format **24 jam** tepat di HUD, tanpa perlu membuka chat atau debug screen.

Tampilan dibaca langsung dari tick dunia Minecraft dan diperbarui secara berkala lewat Action Bar, jadi setiap pemain selalu tahu kapan malam tiba dan kapan mob mulai muncul. Dibuat dengan **{{TEKNOLOGI-contoh: Script API `@minecraft/server`}}**, berjalan di Multiplayer, Realms, {{DAN_PLATFORM_LAIN-contoh: server}}.

{{TAMBAHAN_DESKRIPSI-contoh: Versi ini fokus pada pembaruan ringan dan kompatibilitas lintas pemain.}}

<br>

<div align="center">

<img src="{{PREVIEW_IMAGE_URL}}" width="750" alt="WorldClock preview">

<sub><i>{{CAPTION_GAMBAR-contoh: HUD waktu dunia di atas hotbar}}</i></sub>

</div>

<br>

---

<br>

<div align="center">

<img src="{{FEATURES_HEADER_IMAGE}}" alt="Features" height="60">

### ✨ Features

</div>

- 🕒 **Format 24 jam** — `00:00` sampai `23:59`, tanpa AM/PM.
- 🌍 **Waktu dunia, bukan jam nyata** — dibaca langsung dari tick dunia Minecraft.
- ⚡ **Ringan** — Action Bar diperbarui tiap `{{INTERVAL_TICK-contoh: 20}}` tick (± `{{DETIK-contoh: 1}}` detik nyata).
- 🎮 **Multiplayer & Realms** — setiap pemain menerima tampilan waktunya sendiri.
- 🧩 **Tanpa Resource Pack wajib** — berjalan sebagai Behavior Pack.
- 🔧 **Bisa diatur** — `{{OPSI_1}}`, `{{OPSI_2}}`, `{{OPSI_3}}`.
- 🖼️ **{{FITUR_TAMBAHAN-contoh: Item khusus untuk toggle di tangan}}**.

<br>

---

<br>

<div align="center">

<img src="{{NOTES_HEADER_IMAGE}}" alt="Notes" height="60">

### 📝 Notes

</div>

- Waktu yang ditampilkan adalah **waktu Minecraft**, bukan jam nyata. `00:00` waktu Minecraft sama dengan pukul `06:00`.
- Action Bar dipakai bersama: skrip atau addon lain yang menulis ke Action Bar **bisa menimpa** teks WorldClock.
- Kalau `doDaylightCycle` dimatikan, jam dunia ikut berhenti — tampilan akan diam di nilai terakhir.
- Fitur ini memerlukan **Behavior Pack** (Script API); Resource Pack hanya mengubah tampilan/tekstur.
- Pastikan `manifest.json` mendeklarasikan dependensi `@minecraft/server` versi `{{SERVER_MODULE_VERSION-contoh: 2.x.x}}` sesuai target Bedrock.
- Eksperimen/Beta APIs: `{{YA/TIDAK}}`. Diuji di `{{MINECRAFT_VERSION}}` pada `{{PLATFORM-contoh: Windows / Android / iOS}}`.
- {{CATATAN_TAMBAHAN-contoh: Konflik dengan addon HUD lain belum diuji}}.

<br>

---

<br>

<div align="center">

<img src="{{CREDIT_HEADER_IMAGE}}" alt="Credit" height="60">

### 👏 Credit

<br>

**DIBUAT OLEH {{NAMA_PEMBUAT-contoh: kaeldev55}}**

**{{KONTRIBUTOR_LAIN-contoh: Dengan bantuan komunitas Bedrock Indonesia}}**

</div>

- Referensi struktur README: [Day-Counter-v2](https://github.com/novz32/Day-Counter-v2/) oleh **novz32**.
- Badge dibuat dengan [shields.io](https://shields.io).
- {{KREDIT_LAIN-contoh: Ikon dibuat dengan Canva}}.
- © {{TAHUN-contoh: 2026}} {{NAMA_PEMBUAT}} — {{NAMA_LISENSI-contoh: All Rights Reserved / MIT}}.
