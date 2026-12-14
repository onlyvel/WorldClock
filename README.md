<div align="center">

<!-- ⬇️ Ganti semua placeholder {{...}} dengan milikmu sendiri -->

<img src="{{BANNER_IMAGE_URL}}" alt="WorldClock banner" width="70%">

# 🕒 WorldClock

**{{TAGLINE_CONTOH: Lihat waktu dunia Minecraft langsung di HUD — tanpa perlu buka chat atau debug screen.}}**

[![Minecraft](https://img.shields.io/badge/Minecraft-Bedrock%20{{MINECRAFT_VERSION}}-62B47A?style=for-the-badge&logo=minecraft&logoColor=white)]({{LINK_MARKETPLACE_ATAU_REPO}})
[![Version](https://img.shields.io/badge/versi-{{ADDON_VERSION}}-3B82F6?style=for-the-badge)]({{LINK_RELEASES}})
[![License](https://img.shields.io/badge/lisensi-{{NAMA_LISENSI-contoh:_MIT}}-9CA3AF?style=for-the-badge)]({{LINK_FILE_LISENSI}})
[![Status](https://img.shields.io/badge/status-{{STATUS-contoh:_Beta}}-F59E0B?style=for-the-badge)]()

`WorldClock` menampilkan **waktu dunia** (in-game time) dalam format **24 jam** pada Action Bar, sehingga pemain tahu kapan malam tiba, kapan mob muncul, dan kapan waktu tidur di server.

</div>

---

## ✨ Fitur

- 🕒 **Format 24 jam** — `00:00` sampai `23:59`, tanpa AM/PM.
- 🌗 **Waktu dunia, bukan jam nyata** — dibaca langsung dari tick dunia Minecraft.
- ⚡ **Pembaruan ringan** — Action Bar diperbarui tiap {{INTERVAL_TICK-contoh:_20}} tick (± {{DETIK-contoh:_1}} detik nyata).
- 🎮 **Multi-pemain** — setiap pemain menerima tampilan waktunya sendiri.
- 🧩 **Tanpa Resource Pack wajib** — berjalan sebagai Behavior Pack (Script API).
- 🔧 **Bisa diatur** — aktif/nonaktif, format, dan posisi tampilan lewat {{METODE_KONFIGURASI-contoh:_world_dynamic_properties}}.

> 💡 Catatan: Action Bar dipakai bersama. Skrip atau addon lain yang menulis ke Action Bar dapat menimpa teks WorldClock.

---

## 📸 Tangkapan Layar

| Action Bar | Contoh Tampilan |
| :--: | :--: |
| <img src="{{SCREENSHOT_1_URL}}" alt="screenshot 1" width="100%"> | <img src="{{SCREENSHOT_2_URL}}" alt="screenshot 2" width="100%"> |

---

## 📦 Instalasi

### Cara cepat (file `.mcpack` / `.mcaddon`)

1. Unduh `{{NAMA_FILE-Rilis.mcaddon}}` dari halaman [Releases]({{LINK_RELEASES}}).
2. Buka file tersebut — Minecraft akan mengimpor pack secara otomatis.
3. Di dunia/Realms/Server, buka **Pengaturan → Behavior Packs** dan aktifkan **WorldClock**.
4. Masuk ke dunia, waktu akan tampil di Action Bar.

### Cara manual (folder development)

```text
{{WORLD_FOLDER}}/behavior_packs/worldclock/
├── manifest.json
├── pack_icon.png
└── scripts/
    └── main.js
```

---

## 🚀 Cara Pakai

| Perintah / Aksi | Keterangan |
| --- | --- |
| `{{PERINTAH_1-contoh: /function worldclock/toggle}}` | {{DESKRIPSI_1-contoh: Menyalakan atau mematikan tampilan waktu}} |
| `{{PERINTAH_2}}` | {{DESKRIPSI_2}} |
| `{{PERINTAH_3}}` | {{DESKRIPSI_3}} |

---

## ⚙️ Konfigurasi

| Opsi | Tipe | Default | Keterangan |
| --- | --- | --- | --- |
| `{{OPSI_1-contoh: format24Jam}}` | `boolean` | `true` | Gunakan format 24 jam |
| `{{OPSI_2-contoh: intervalTick}}` | `number` | `20` | Jeda pembaruan Action Bar (tick) |
| `{{OPSI_3-contoh: tampilkanHari}}` | `boolean` | `false` | Tampilkan juga hari ke-`{{N}}` |
| `{{OPSI_4}}` | `{{TIPE}}` | `{{DEFAULT}}` | {{KETERANGAN}} |

Contoh (mengubah nilai saat runtime):

```
{{CONTOH_SNIPPET_KONFIGURASI}}
```

---

## ✅ Kompatibilitas

| Komponen | Nilai |
| --- | --- |
| Minecraft Bedrock | `{{MINECRAFT_VERSION-contoh: 1.21.x}}` |
| Versi `@minecraft/server` | `{{SERVER_MODULE_VERSION-contoh: 2.x.x}}` |
| Eksperimen (Beta APIs) | `{{YA/TIDAK}}` |
| Platform | {{Windows / Android / iOS / Console / Realms}} |
| Realm / Server | {{Didukung / Tidak didukung}} |

---

## 🗂️ Struktur Proyek

```text
{{NAMA_REPO}}/
├── behavior_packs/
│   └── worldclock/
│       ├── manifest.json
│       ├── pack_icon.png
│       └── scripts/
│           ├── main.js
│           └── {{FILE_LAIN}}
├── resource_packs/          # opsional
│   └── {{NAMA_RP}}
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🗺️ Roadmap

- [x] Tampilkan waktu dunia di Action Bar
- [x] Format 24 jam
- [ ] {{FITUR_BERIKUTNYA_1-contoh: Item khusus untuk toggle di tangan}}
- [ ] {{FITUR_BERIKUTNYA_2-contoh: Pilihan lokasi tampilan (Action Bar / Title / Bossbar)}}
- [ ] {{FITUR_BERIKUTNYA_3-contoh: Dukungan bahasa (i18n)}}

---

## 🤝 Kontribusi

1. Fork repo ini.
2. Buat branch: `git checkout -b fitur/{{NAMA_FITUR}}`.
3. Commit: `git commit -m "{{PESAN_COMMIT}}"`.
4. Push dan buka Pull Request.

Ditemukan bug atau punya ide? Buka [Issues]({{LINK_ISSUES}}).

---

## 📄 Lisensi

Didistribusikan di bawah lisensi **{{NAMA_LISENSI-contoh: MIT}}**. Lihat [`LICENSE`]({{LINK_FILE_LISENSI}}) untuk detailnya.

---

<div align="center">

Dibuat dengan ❤️ oleh **{{NAMA_PEMBUAT-contoh: kaeldev55}}** · {{TAHUN-contoh: 2026}}

<!-- Kalau README ini berguna, jangan lupa ⭐ repo-nya! -->

</div>
