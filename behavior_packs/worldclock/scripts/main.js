import { world, system } from "@minecraft/server";

/**
 * Konfigurasi WorldClock.
 * Ubah nilainya langsung di sini, lalu muat ulang dunia.
 */
const CONFIG = {
    // Jeda pembaruan HUD dalam tick (20 tick kira-kira 1 detik).
    updateInterval: 20,

    // Teks di depan jam.
    label: "Waktu dunia: ",

    // Warna teks Action Bar (kode format Minecraft).
    warna: {
        label: "§7",
        waktu: "§f"
    }
};

/**
 * Ubah tick waktu dunia (0-23999) menjadi jam format 24 jam (HH:MM).
 * Tick 0 sama dengan pukul 06:00 dan setiap 1000 tick setara 1 jam.
 *
 * @param {number} tick Nilai dari world.getTimeOfDay().
 * @returns {string} Waktu dalam format HH:MM.
 */
function formatWaktu(tick) {
    const tickHariIni = ((tick % 24000) + 24000) % 24000;
    const menitDunia = Math.floor((tickHariIni * 60) / 1000);
    const totalMenit = (menitDunia + 6 * 60) % 1440;

    const jam = String(Math.floor(totalMenit / 60)).padStart(2, "0");
    const menit = String(totalMenit % 60).padStart(2, "0");

    return `${jam}:${menit}`;
}

/**
 * Susun teks Action Bar dari waktu dunia saat ini.
 *
 * @returns {string} Teks yang siap dikirim ke Action Bar.
 */
function teksHud() {
    const waktu = formatWaktu(world.getTimeOfDay());
    return `${CONFIG.warna.label}${CONFIG.label}${CONFIG.warna.waktu}${waktu}`;
}

// Perbarui Action Bar secara berkala untuk semua pemain.
system.runInterval(() => {
    let teks;

    try {
        teks = teksHud();
    } catch (error) {
        // Dunia belum siap atau waktu dunia tidak bisa dibaca.
        return;
    }

    for (const pemain of world.getPlayers()) {
        try {
            pemain.onScreenDisplay.setActionBar(teks);
        } catch (error) {
            // Pemain mungkin sudah keluar saat pembaruan berjalan.
        }
    }
}, CONFIG.updateInterval);

// Beri tahu pemain saat addon mulai aktif di dunianya.
world.afterEvents.playerSpawn.subscribe((event) => {
    if (!event.initialSpawn) {
        return;
    }

    event.player.sendMessage("§6[WorldClock]§r Aktif. Waktu dunia tampil di Action Bar.");
});

console.log("[WorldClock] v1.0.0 dimuat.");
