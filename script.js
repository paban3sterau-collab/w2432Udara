/* ============================================================================
 * DASHBOARD KETAHANAN PANGAN TNI AU — SWA BHUWANA PAKSA
 * File: script.js
 * ============================================================================ */

const FIREBASE_CONFIG = {
    // apiKey: "YOUR_API_KEY",
    // authDomain: "YOUR_PROJECT.firebaseapp.com",
    // databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
    // projectId: "YOUR_PROJECT_ID",
    // storageBucket: "YOUR_PROJECT.appspot.com",
    // messagingSenderId: "YOUR_SENDER_ID",
    // appId: "YOUR_APP_ID"
};
const FIREBASE_DB_PATH = "ketahanan_pangan_tniau_v2";
const LOCAL_STORAGE_KEY = "ketahanan_pangan_tniau_data_v2";

const DATA_WILAYAH_LANUD = {
    "KODAU I": {
        "Lanud Halim Perdanakusuma (Jakarta)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" },
            { sektor: "Pertanian", komoditas: "Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Atang Sendjaja (Bogor)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" },
            { sektor: "Perikanan", komoditas: "Ikan Nila", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Husein Sastranegara (Bandung)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Roesmin Nurjadin (Pekanbaru)": [
            { sektor: "Pertanian", komoditas: "Jagung Hibrida", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Supadio (Pontianak)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Suryadarma (Kalijati)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Soewondo (Medan)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Raden Sadjad (Ranai)": [
            { sektor: "Pertanian", komoditas: "Hortikultura & Umbi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sulaiman (Bandung)": [
            { sektor: "Pertanian", komoditas: "Sayuran Hidroponik", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Iskandar Muda (Aceh)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sri Mulyono Herlambang (Palembang)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sutan Sjahrir (Padang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Cabai", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Raja Haji Fisabilillah (Tanjung Pinang)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Cabai", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Wiriadinata (Tasikmalaya)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Maimun Saleh (Sabang)": [
            { sektor: "Pertanian", komoditas: "Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud H.A.S. Hanandjoeddin (Tanjung Pandan)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Hang Nadim (Batam)": [
            { sektor: "Pertanian", komoditas: "Sayuran Hidroponik", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Pangeran M. Bun Yamin (Lampung)": [
            { sektor: "Pertanian", komoditas: "Singkong & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Harry Hadisoemantri (Singkawang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sugiri Sukani (Majalengka)": [
            { sektor: "Pertanian", komoditas: "Padi & Tebu", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Iskandar (Pangkalan Bun)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Ageng Tirtayasa (Serang)": [
            { sektor: "Pertanian", komoditas: "Padi & Palawija", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Saleh Basarah (Rumpin Bogor)": [
            { sektor: "Pertanian", komoditas: "Jagung & Singkong", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ]
    },
    "KODAU II": {
        "Lanud Iswahjudi (Madiun)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Abdulrachman Saleh (Malang)": [
            { sektor: "Pertanian", komoditas: "Padi & Tebu", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Hasanuddin (Makassar)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sam Ratulangi (Manado)": [
            { sektor: "Pertanian", komoditas: "Jagung & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud El Tari (Kupang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Kacang Tanah", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Adisutjipto (Yogyakarta)": [
            { sektor: "Pertanian", komoditas: "Padi & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Adi Soemarmo (Surakarta)": [
            { sektor: "Pertanian", komoditas: "Padi & Palawija", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Anang Busra (Tarakan)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Muljono (Surabaya)": [
            { sektor: "Perikanan", komoditas: "Ikan Nila", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Dhomber (Balikpapan)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud I Gusti Ngurah Rai (Bali)": [
            { sektor: "Pertanian", komoditas: "Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud TGKH. M. Zainuddin Abdul Madjid (Mataram)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sjamsudin Noor (Banjarmasin)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Haluoleo (Kendari)": [
            { sektor: "Pertanian", komoditas: "Jagung & Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Jenderal Besar Soedirman (Purbalingga)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ]
    },
    "KODAU III": {
        "Lanud Manuhua (Biak)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Umbi-umbian", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Silas Papare (Jayapura)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Pattimura (Ambon)": [
            { sektor: "Pertanian", komoditas: "Hortikultura & Umbi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Johannes Abraham Dimara (Merauke)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Leo Wattimena (Morotai)": [
            { sektor: "Pertanian", komoditas: "Jagung & Kelapa", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Yohanis Kapiyau (Timika)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Perikanan", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Dumatubun (Langgur)": [
            { sektor: "Pertanian", komoditas: "Umbi-umbian & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud IG. Dewanto (Saumlaki)": [
            { sektor: "Pertanian", komoditas: "Jagung & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ]
    }
};

const OPSI_SEKTOR = ["Pertanian", "Perkebunan", "Peternakan", "Perikanan"];

const el = {
    jamWib: document.getElementById("jam-wib"),
    jamWita: document.getElementById("jam-wita"),
    jamWit: document.getElementById("jam-wit"),
    cardJamWib: document.getElementById("card-jam-wib"),
    cardJamWita: document.getElementById("card-jam-wita"),
    cardJamWit: document.getElementById("card-jam-wit"),
    tanggalOperasiHeader: document.getElementById("tanggal-operasi-header"),
    statusSinkron: document.getElementById("status-sinkron"),
    btnUpdateWaktu: document.getElementById("btn-update-waktu"),
    layoutUtama: document.getElementById("layout-utama"),
    btnToggleLebar: document.getElementById("btn-toggle-lebar"),
    judulForm: document.getElementById("judul-form"),
    form: document.getElementById("form-pangan"),
    kodau: document.getElementById("kodau"),
    lanud: document.getElementById("lanud"),
    tanggal: document.getElementById("tanggal"),
    pelapor: document.getElementById("pelapor"),
    btnTambahKomoditasRow: document.getElementById("btn-tambah-komoditas-row"),
    bulkList: document.getElementById("bulk-komoditas-list"),
    btnSimpanForm: document.getElementById("btn-simpan-form"),
    btnBatalEdit: document.getElementById("btn-batal-edit"),
    aktivitasTerbaru: document.getElementById("aktivitas-terbaru"),
    filterKodau: document.getElementById("filter-kodau"),
    filterLanud: document.getElementById("filter-lanud"),
    filterCari: document.getElementById("filter-cari"),
    kpiJumlah: document.getElementById("kpi-jumlah"),
    totalLuas: document.getElementById("total-luas"),
    totalHasil: document.getElementById("total-hasil"),
    outputTbody: document.getElementById("output-tbody"),
    btnDownloadExcel: document.getElementById("btn-download-excel")
};

let dbRef = null;
let stateRecords = [];
let editingLanudKey = null;
let recentHighlightKey = null;

// ============================================================================
// JAM REAL-TIME WIB, WITA, WIT
// ============================================================================
function formatClockForTimeZone(dateObj, timeZone) {
    return new Intl.DateTimeFormat("id-ID", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    })
        .format(dateObj)
        .replace(/\./g, ":");
}

function updateClocksWilayah() {
    const now = new Date();
    const wibStr = formatClockForTimeZone(now, "Asia/Jakarta");
    const witaStr = formatClockForTimeZone(now, "Asia/Makassar");
    const witStr = formatClockForTimeZone(now, "Asia/Jayapura");

    if (el.jamWib) el.jamWib.textContent = wibStr;
    if (el.jamWita) el.jamWita.textContent = witaStr;
    if (el.jamWit) el.jamWit.textContent = witStr;

    if (el.cardJamWib) el.cardJamWib.textContent = `${wibStr} WIB`;
    if (el.cardJamWita) el.cardJamWita.textContent = `${witaStr} WITA`;
    if (el.cardJamWit) el.cardJamWit.textContent = `${witStr} WIT`;

    if (el.tanggalOperasiHeader) {
        const tglLabel = new Intl.DateTimeFormat("id-ID", {
            timeZone: "Asia/Jakarta",
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(now);
        el.tanggalOperasiHeader.textContent = tglLabel.toUpperCase();
    }
}

// ============================================================================
// UTILITAS & FORMAT
// ============================================================================
function getTodayISO() {
    const now = new Date();
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Jakarta",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(now);
}

function formatNumber(num) {
    const val = Number(num) || 0;
    return val.toLocaleString("id-ID", { maximumFractionDigits: 2 });
}

function parseNumber(val) {
    if (typeof val === "number") return Number.isFinite(val) ? val : 0;
    const cleaned = String(val ?? "")
        .trim()
        .replace(/\s+/g, "")
        .replace(/\.(?=\d{3}(?:\D|$))/g, "")
        .replace(",", ".");
    const parsed = parseFloat(cleaned);
    return Number.isFinite(parsed) ? parsed : 0;
}

function escapeHtml(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function makeLanudKey(kodau, lanud) {
    return `${String(kodau || "").trim()}__${String(lanud || "").trim()}`;
}

function setSyncStatus(text, isOnline = false) {
    if (!el.statusSinkron) return;
    el.statusSinkron.textContent = text;
    el.statusSinkron.classList.toggle("online", Boolean(isOnline));
}

function setAktivitasBanner(text, isUpdated = false) {
    if (!el.aktivitasTerbaru) return;
    el.aktivitasTerbaru.textContent = text;
    el.aktivitasTerbaru.classList.toggle("terupdate", Boolean(isUpdated));
}

function setTableExpanded(expanded) {
    if (!el.layoutUtama || !el.btnToggleLebar) return;
    el.layoutUtama.classList.toggle("table-expanded", Boolean(expanded));
    el.btnToggleLebar.setAttribute("aria-pressed", expanded ? "true" : "false");
    el.btnToggleLebar.textContent = expanded ? "Tampilkan Form & Tabel" : "Perlebar Tabel";
}

// ============================================================================
// DATA AWAL & PENYIMPANAN (LOCALSTORAGE + FIREBASE OPSIONAL)
// ============================================================================
function buildDefaultRecords() {
    const rows = [];
    const defaultTanggal = getTodayISO();
    const defaultPelapor = "Tim Satgas Hanpangan Satuan";

    Object.entries(DATA_WILAYAH_LANUD).forEach(([kodau, lanudMap]) => {
        Object.entries(lanudMap).forEach(([lanud, items], idx) => {
            items.forEach((item, subIdx) => {
                rows.push({
                    id: `${makeLanudKey(kodau, lanud)}_${idx}_${subIdx}`,
                    tanggal: defaultTanggal,
                    kodau,
                    lanud,
                    sektor: item.sektor || "Pertanian",
                    komoditas: item.komoditas || "",
                    masaTanam: item.masaTanam || "",
                    masaPanen: item.masaPanen || "",
                    luas: parseNumber(item.luas),
                    hasil: parseNumber(item.hasil),
                    kondisi: item.kondisi || "Sesuai",
                    keterangan: item.keterangan || "",
                    pelapor: defaultPelapor,
                    statusUpdate: "Awal",
                    updateTerakhir: `Data awal (${defaultTanggal})`,
                    updatedAt: Date.now() - (idx + subIdx) * 1000
                });
            });
        });
    });

    return rows;
}

function saveLocalRecords() {
    try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateRecords));
    } catch (err) {
        console.warn("Gagal menyimpan ke localStorage:", err);
    }
}

function loadLocalRecords() {
    try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
    } catch (err) {
        console.warn("Gagal membaca localStorage:", err);
        return null;
    }
}

function syncAllToFirebase() {
    if (!dbRef) return;
    dbRef.set(stateRecords).catch((err) => {
        console.error("Gagal sinkronisasi ke Firebase:", err);
    });
}

function initFirebaseIfConfigured() {
    const hasConfig = Boolean(FIREBASE_CONFIG && FIREBASE_CONFIG.databaseURL);
    if (!hasConfig || typeof firebase === "undefined") {
        setSyncStatus("Mode Lokal", false);
        return;
    }

    try {
        if (!firebase.apps.length) {
            firebase.initializeApp(FIREBASE_CONFIG);
        }
        dbRef = firebase.database().ref(FIREBASE_DB_PATH);
        setSyncStatus("Terhubung Cloud", true);

        dbRef.on("value", (snapshot) => {
            const val = snapshot.val();
            if (Array.isArray(val) && val.length > 0) {
                stateRecords = val.filter(Boolean);
                saveLocalRecords();
                populateFilterLanudDropdown();
                renderAll();
            } else if (stateRecords.length > 0) {
                syncAllToFirebase();
            }
        });
    } catch (err) {
        console.warn("Firebase tidak aktif, memakai mode lokal:", err);
        setSyncStatus("Mode Lokal", false);
    }
}

// ============================================================================
// DROPDOWN KODAU & LANUD
// ============================================================================
function populateLanudSelect(kodauValue, selectedLanud = "") {
    el.lanud.innerHTML = "";
    const lanudMap = DATA_WILAYAH_LANUD[kodauValue];

    if (!lanudMap) {
        el.lanud.disabled = true;
        el.lanud.innerHTML = `<option value="">-- Pilih KODAU Terlebih Dahulu --</option>`;
        return;
    }

    el.lanud.disabled = false;
    el.lanud.innerHTML = `<option value="">-- Pilih Satuan / Lanud (${Object.keys(lanudMap).length} Lanud) --</option>`;

    Object.keys(lanudMap).forEach((namaLanud) => {
        const opt = document.createElement("option");
        opt.value = namaLanud;
        opt.textContent = namaLanud;
        if (namaLanud === selectedLanud) {
            opt.selected = true;
        }
        el.lanud.appendChild(opt);
    });
}

function populateFilterLanudDropdown() {
    const selectedKodau = el.filterKodau.value;
    const prevSelected = el.filterLanud.value;
    const lanudSet = new Set();

    Object.entries(DATA_WILAYAH_LANUD).forEach(([kodau, lanudMap]) => {
        if (selectedKodau === "ALL" || selectedKodau === kodau) {
            Object.keys(lanudMap).forEach((l) => lanudSet.add(l));
        }
    });

    stateRecords.forEach((r) => {
        if (selectedKodau === "ALL" || selectedKodau === r.kodau) {
            if (r.lanud) lanudSet.add(r.lanud);
        }
    });

    const sortedLanud = Array.from(lanudSet).sort((a, b) => a.localeCompare(b, "id"));
    el.filterLanud.innerHTML = `<option value="ALL">Semua Lanud (${sortedLanud.length})</option>`;
    sortedLanud.forEach((namaLanud) => {
        const opt = document.createElement("option");
        opt.value = namaLanud;
        opt.textContent = namaLanud;
        if (namaLanud === prevSelected) {
            opt.selected = true;
        }
        el.filterLanud.appendChild(opt);
    });
}

// ============================================================================
// FORM MASSAL KOMODITAS PER LANUD
// ============================================================================
function createBulkItemCard(item = {}) {
    const card = document.createElement("div");
    card.className = "bulk-item-card";

    const kondisiVal = item.kondisi === "Tidak Sesuai" ? "Tidak Sesuai" : "Sesuai";
    if (kondisiVal === "Tidak Sesuai") {
        card.classList.add("is-tidak-sesuai");
    }

    const sektorOptions = OPSI_SEKTOR.map((s) => {
        const sel = item.sektor === s ? "selected" : "";
        return `<option value="${escapeHtml(s)}" ${sel}>${escapeHtml(s)}</option>`;
    }).join("");

    card.innerHTML = `
        <div class="bulk-item-top">
            <input
                type="text"
                class="bulk-komoditas-nama"
                placeholder="Nama Komoditas (mis. Padi, Jagung, Nila)"
                value="${escapeHtml(item.komoditas || "")}"
                required
            >
            <select class="bulk-sektor" aria-label="Sektor Komoditas">
                ${sektorOptions}
            </select>
            <button type="button" class="btn-hapus-baris-bulk" title="Hapus komoditas" aria-label="Hapus komoditas">&times;</button>
        </div>

        <div class="bulk-kondisi-row">
            <select class="bulk-kondisi-lapangan" aria-label="Kondisi Lapangan">
                <option value="Sesuai" ${kondisiVal === "Sesuai" ? "selected" : ""}>Kondisi: Sesuai</option>
                <option value="Tidak Sesuai" ${kondisiVal === "Tidak Sesuai" ? "selected" : ""}>Kondisi: Tidak Sesuai</option>
            </select>
            <input
                type="text"
                class="bulk-keterangan-lapangan"
                placeholder="Keterangan / kendala lapangan (opsional)"
                value="${escapeHtml(item.keterangan || "")}"
            >
        </div>

        <div class="bulk-item-grid">
            <label class="bulk-mini-field">
                Masa Tanam
                <input type="date" class="bulk-masa-tanam" value="${escapeHtml(item.masaTanam || "")}">
            </label>
            <label class="bulk-mini-field">
                Masa Panen
                <input type="date" class="bulk-masa-panen" value="${escapeHtml(item.masaPanen || "")}">
            </label>
            <label class="bulk-mini-field">
                Luas Lahan (M)
                <input type="number" step="any" min="0" class="bulk-luas" placeholder="0" value="${item.luas ?? ""}">
            </label>
            <label class="bulk-mini-field">
                Hasil Panen (Ton)
                <input type="number" step="any" min="0" class="bulk-hasil" placeholder="0" value="${item.hasil ?? ""}">
            </label>
        </div>
    `;

    const selectKondisi = card.querySelector(".bulk-kondisi-lapangan");
    selectKondisi.addEventListener("change", () => {
        card.classList.toggle("is-tidak-sesuai", selectKondisi.value === "Tidak Sesuai");
    });

    const btnHapus = card.querySelector(".btn-hapus-baris-bulk");
    btnHapus.addEventListener("click", () => {
        card.remove();
        updateBulkTotalsBar();
        if (!el.bulkList.querySelector(".bulk-item-card")) {
            el.bulkList.innerHTML = `<p class="bulk-empty">Belum ada komoditas. Klik <strong>+ Komoditas</strong> untuk menambahkan.</p>`;
        }
    });

    card.querySelectorAll("input, select").forEach((inp) => {
        inp.addEventListener("input", updateBulkTotalsBar);
        inp.addEventListener("change", updateBulkTotalsBar);
    });

    return card;
}

function updateBulkTotalsBar() {
    const cards = Array.from(el.bulkList.querySelectorAll(".bulk-item-card"));
    if (cards.length === 0) {
        const bar = el.bulkList.querySelector(".bulk-totals-bar");
        if (bar) bar.remove();
        return;
    }

    let sumLuas = 0;
    let sumHasil = 0;
    cards.forEach((c) => {
        sumLuas += parseNumber(c.querySelector(".bulk-luas")?.value);
        sumHasil += parseNumber(c.querySelector(".bulk-hasil")?.value);
    });

    let bar = el.bulkList.querySelector(".bulk-totals-bar");
    if (!bar) {
        bar = document.createElement("div");
        bar.className = "bulk-totals-bar";
        el.bulkList.prepend(bar);
    }

    bar.innerHTML = `
        <span>Item: <strong>${cards.length}</strong></span>
        <span>Luas: <strong>${formatNumber(sumLuas)} M</strong></span>
        <span>Hasil: <strong>${formatNumber(sumHasil)} Ton</strong></span>
    `;
}

function loadBulkKomoditasForLanud(kodau, lanud, overrideRecords = null) {
    el.bulkList.innerHTML = "";

    if (!kodau || !lanud) {
        el.bulkList.innerHTML = `<p class="bulk-empty">Silakan pilih <strong>KODAU</strong> dan <strong>Satuan / Lanud</strong> terlebih dahulu.</p>`;
        return;
    }

    const existingForLanud = (overrideRecords || stateRecords).filter(
        (r) => r.kodau === kodau && r.lanud === lanud
    );

    let itemsToRender = [];
    if (existingForLanud.length > 0) {
        itemsToRender = existingForLanud;
        const first = existingForLanud[0];
        if (first.tanggal) el.tanggal.value = first.tanggal;
        if (first.pelapor && first.pelapor !== "Tim Satgas Hanpangan Satuan") {
            el.pelapor.value = first.pelapor;
        }
    } else if (DATA_WILAYAH_LANUD[kodau] && DATA_WILAYAH_LANUD[kodau][lanud]) {
        itemsToRender = DATA_WILAYAH_LANUD[kodau][lanud];
    }

    if (itemsToRender.length === 0) {
        el.bulkList.innerHTML = `<p class="bulk-empty">Belum ada komoditas terdaftar. Klik <strong>+ Komoditas</strong> untuk menambah.</p>`;
        return;
    }

    itemsToRender.forEach((item) => {
        el.bulkList.appendChild(createBulkItemCard(item));
    });
    updateBulkTotalsBar();
}

function resetFormState() {
    editingLanudKey = null;
    el.judulForm.textContent = "Update Semua Komoditas Lanud";
    el.btnSimpanForm.textContent = "Simpan Semua Komoditas Lanud";
    el.btnBatalEdit.hidden = true;
    el.form.reset();
    el.tanggal.value = getTodayISO();
    el.lanud.disabled = true;
    el.lanud.innerHTML = `<option value="">-- Pilih KODAU Terlebih Dahulu --</option>`;
    el.bulkList.innerHTML = `<p class="bulk-empty">Silakan pilih <strong>KODAU</strong> dan <strong>Satuan / Lanud</strong> terlebih dahulu.</p>`;
}

// ============================================================================
// PENGELOMPOKAN DATA PER LANUD ("1 RUMAH") & FILTERING
// ============================================================================
function getGroupedLanudRows() {
    const groupsMap = new Map();

    stateRecords.forEach((rec) => {
        const key = makeLanudKey(rec.kodau, rec.lanud);
        if (!groupsMap.has(key)) {
            groupsMap.set(key, {
                key,
                kodau: rec.kodau || "",
                lanud: rec.lanud || "",
                tanggal: rec.tanggal || "",
                pelapor: rec.pelapor || "",
                items: [],
                latestUpdatedAt: 0,
                latestUpdateLabel: ""
            });
        }

        const grp = groupsMap.get(key);
        grp.items.push(rec);

        if (rec.tanggal && rec.tanggal >= grp.tanggal) {
            grp.tanggal = rec.tanggal;
        }
        if (rec.pelapor) {
            grp.pelapor = rec.pelapor;
        }
        const updAt = Number(rec.updatedAt) || 0;
        if (updAt >= grp.latestUpdatedAt) {
            grp.latestUpdatedAt = updAt;
            grp.latestUpdateLabel = rec.updateTerakhir || "Tercatat";
        }
    });

    const kodauOrder = { "KODAU I": 1, "KODAU II": 2, "KODAU III": 3 };
    const groupedList = Array.from(groupsMap.values()).map((grp) => {
        const sektorSet = new Set(grp.items.map((i) => i.sektor).filter(Boolean));
        const totalLuas = grp.items.reduce((acc, i) => acc + parseNumber(i.luas), 0);
        const totalHasil = grp.items.reduce((acc, i) => acc + parseNumber(i.hasil), 0);
        const hasDiedit = grp.items.some((i) =>
            String(i.statusUpdate || "").toLowerCase().includes("edit") ||
            String(i.updateTerakhir || "").toLowerCase().includes("edit")
        );
        const hasTidakSesuai = grp.items.some((i) => i.kondisi === "Tidak Sesuai");

        return {
            ...grp,
            sektorText: Array.from(sektorSet).join(", ") || "-",
            totalLuas,
            totalHasil,
            hasDiedit,
            hasTidakSesuai
        };
    });

    groupedList.sort((a, b) => {
        const ka = kodauOrder[a.kodau] ?? 99;
        const kb = kodauOrder[b.kodau] ?? 99;
        if (ka !== kb) return ka - kb;
        return a.lanud.localeCompare(b.lanud, "id");
    });

    return groupedList;
}

function getFilteredGroups() {
    const fKodau = el.filterKodau.value;
    const fLanud = el.filterLanud.value;
    const keyword = String(el.filterCari.value || "").trim().toLowerCase();

    return getGroupedLanudRows().filter((grp) => {
        if (fKodau !== "ALL" && grp.kodau !== fKodau) return false;
        if (fLanud !== "ALL" && grp.lanud !== fLanud) return false;

        if (keyword) {
            const komoditasNames = grp.items.map((i) => i.komoditas).join(" ");
            const haystack = [
                grp.kodau,
                grp.lanud,
                grp.sektorText,
                grp.pelapor,
                grp.latestUpdateLabel,
                komoditasNames
            ]
                .join(" ")
                .toLowerCase();

            if (!haystack.includes(keyword)) return false;
        }

        return true;
    });
}

// ============================================================================
// RENDER KPI & TABEL
// ============================================================================
function renderKPI(filteredGroups) {
    let totalKomoditas = 0;
    let sumLuas = 0;
    let sumHasil = 0;

    filteredGroups.forEach((grp) => {
        totalKomoditas += grp.items.length;
        sumLuas += grp.totalLuas;
        sumHasil += grp.totalHasil;
    });

    el.kpiJumlah.textContent = `${formatNumber(totalKomoditas)} Data`;
    el.totalLuas.textContent = `${formatNumber(sumLuas)} M`;
    el.totalHasil.textContent = `${formatNumber(sumHasil)} Ton`;
}

function renderTable(filteredGroups) {
    el.outputTbody.innerHTML = "";

    if (!filteredGroups.length) {
        el.outputTbody.innerHTML = `
            <tr>
                <td colspan="13" style="text-align:center; padding:18px; color:#475569;">
                    Tidak ada data ketahanan pangan yang sesuai dengan filter aktif.
                </td>
            </tr>
        `;
        return;
    }

    filteredGroups.forEach((grp, idx) => {
        const tr = document.createElement("tr");
        if (editingLanudKey === grp.key) {
            tr.classList.add("row-editing");
        } else if (recentHighlightKey === grp.key) {
            tr.classList.add("row-recent");
        }

        const chipsHtml = grp.items
            .map((item) => {
                const isBad = item.kondisi === "Tidak Sesuai";
                const cls = isBad ? "komoditas-chip komoditas-chip-tidak-sesuai" : "komoditas-chip";
                const infoAngka = `${formatNumber(item.luas)} M / ${formatNumber(item.hasil)} Ton`;
                const ket = item.keterangan ? ` (${item.keterangan})` : "";
                return `<span class="${cls}" title="${escapeHtml(item.sektor)} - ${escapeHtml(item.kondisi)}${escapeHtml(ket)}"><strong>${escapeHtml(item.komoditas)}</strong>: ${infoAngka}</span>`;
            })
            .join("");

        const masaTanamHtml = grp.items
            .map((item) => `
                <div class="jadwal-item">
                    <strong>${escapeHtml(item.komoditas || "-")}</strong>
                    <span>${escapeHtml(item.masaTanam || "-")}</span>
                </div>
            `)
            .join("");

        const masaPanenHtml = grp.items
            .map((item) => `
                <div class="jadwal-item">
                    <strong>${escapeHtml(item.komoditas || "-")}</strong>
                    <span>${escapeHtml(item.masaPanen || "-")}</span>
                </div>
            `)
            .join("");

        const badgeClass = grp.hasDiedit ? "badge-riwayat diedit" : "badge-riwayat";
        const badgeText = grp.latestUpdateLabel || (grp.hasDiedit ? "Sudah Di-update" : "Data Awal");
        const tidakSesuaiBadge = grp.hasTidakSesuai
            ? `<span class="badge-tidak-sesuai">Ada Catatan</span>`
            : "";

        tr.innerHTML = `
            <td>${idx + 1}</td>
            <td class="cell-edit" contenteditable="true" data-group-key="${escapeHtml(grp.key)}" data-field="tanggal">${escapeHtml(grp.tanggal)}</td>
            <td>${escapeHtml(grp.kodau)}</td>
            <td><strong>${escapeHtml(grp.lanud)}</strong></td>
            <td>${escapeHtml(grp.sektorText)}</td>
            <td class="cell-komoditas-gabungan">
                ${chipsHtml}
                <span class="badge-jumlah-komoditas">${grp.items.length} Komoditas</span>
                ${tidakSesuaiBadge}
            </td>
            <td class="cell-jadwal-komoditas">${masaTanamHtml}</td>
            <td class="cell-jadwal-komoditas">${masaPanenHtml}</td>
            <td class="cell-num">${formatNumber(grp.totalLuas)}</td>
            <td class="cell-num">${formatNumber(grp.totalHasil)}</td>
            <td class="cell-edit" contenteditable="true" data-group-key="${escapeHtml(grp.key)}" data-field="pelapor">${escapeHtml(grp.pelapor)}</td>
            <td class="cell-update-terakhir"><span class="${badgeClass}" title="${escapeHtml(badgeText)}">${escapeHtml(badgeText)}</span></td>
            <td>
                <div class="aksi-cell">
                    <button type="button" class="btn-edit" data-action="edit-lanud" data-group-key="${escapeHtml(grp.key)}">Update Lanud</button>
                    <button type="button" class="btn-hapus" data-action="delete-lanud" data-group-key="${escapeHtml(grp.key)}">Hapus</button>
                </div>
            </td>
        `;

        el.outputTbody.appendChild(tr);
    });
}

function renderAll() {
    const filtered = getFilteredGroups();
    renderKPI(filtered);
    renderTable(filtered);
}

// ============================================================================
// AKSI FORM, INLINE EDIT & HAPUS
// ============================================================================
function handleFormSubmit(e) {
    e.preventDefault();

    const kodau = el.kodau.value.trim();
    const lanud = el.lanud.value.trim();
    const tanggal = el.tanggal.value.trim();
    const pelapor = el.pelapor.value.trim();

    if (!kodau || !lanud || !tanggal || !pelapor) {
        alert("Mohon lengkapi KODAU, Satuan / Lanud, Tanggal Update, dan Pelapor.");
        return;
    }

    const cards = Array.from(el.bulkList.querySelectorAll(".bulk-item-card"));
    if (!cards.length) {
        alert("Tambahkan minimal satu komoditas terlebih dahulu.");
        return;
    }

    const nowTs = Date.now();
    const jamWibSekarang = formatClockForTimeZone(new Date(), "Asia/Jakarta");
    const newItemsForLanud = [];

    cards.forEach((card, i) => {
        const komoditas = card.querySelector(".bulk-komoditas-nama")?.value.trim() || "";
        if (!komoditas) return;

        const sektor = card.querySelector(".bulk-sektor")?.value || "Pertanian";
        const kondisi = card.querySelector(".bulk-kondisi-lapangan")?.value || "Sesuai";
        const keterangan = card.querySelector(".bulk-keterangan-lapangan")?.value.trim() || "";
        const masaTanam = card.querySelector(".bulk-masa-tanam")?.value.trim() || "";
        const masaPanen = card.querySelector(".bulk-masa-panen")?.value.trim() || "";
        const luas = parseNumber(card.querySelector(".bulk-luas")?.value);
        const hasil = parseNumber(card.querySelector(".bulk-hasil")?.value);

        newItemsForLanud.push({
            id: `${makeLanudKey(kodau, lanud)}_${nowTs}_${i}`,
            tanggal,
            kodau,
            lanud,
            sektor,
            komoditas,
            masaTanam,
            masaPanen,
            luas,
            hasil,
            kondisi,
            keterangan,
            pelapor,
            statusUpdate: "Diedit",
            updateTerakhir: `Di-update (${tanggal} ${jamWibSekarang} WIB)`,
            updatedAt: nowTs
        });
    });

    if (!newItemsForLanud.length) {
        alert("Nama komoditas tidak boleh kosong.");
        return;
    }

    const targetKey = makeLanudKey(kodau, lanud);
    stateRecords = stateRecords.filter((r) => makeLanudKey(r.kodau, r.lanud) !== targetKey);
    stateRecords.push(...newItemsForLanud);

    recentHighlightKey = targetKey;
    saveLocalRecords();
    syncAllToFirebase();
    populateFilterLanudDropdown();
    renderAll();

    setAktivitasBanner(
        `Berhasil menyimpan ${newItemsForLanud.length} komoditas untuk ${lanud} (${kodau}) oleh ${pelapor} pukul ${jamWibSekarang} WIB.`,
        true
    );
    resetFormState();
}

function handleTableClick(e) {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;

    const action = btn.dataset.action;
    const groupKey = btn.dataset.groupKey;
    const grp = getGroupedLanudRows().find((g) => g.key === groupKey);
    if (!grp) return;

    if (action === "edit-lanud") {
        setTableExpanded(false);
        editingLanudKey = groupKey;
        el.kodau.value = grp.kodau;
        populateLanudSelect(grp.kodau, grp.lanud);
        el.lanud.value = grp.lanud;
        if (grp.tanggal) el.tanggal.value = grp.tanggal;
        if (grp.pelapor) el.pelapor.value = grp.pelapor;

        loadBulkKomoditasForLanud(grp.kodau, grp.lanud, grp.items);
        el.judulForm.textContent = `Update Komoditas: ${grp.lanud}`;
        el.btnSimpanForm.textContent = "Simpan Perubahan Lanud";
        el.btnBatalEdit.hidden = false;
        renderAll();
        document.getElementById("bagian-input")?.scrollIntoView({ behavior: "smooth" });
    } else if (action === "delete-lanud") {
        const yakin = confirm(`Hapus seluruh data komoditas untuk ${grp.lanud} (${grp.kodau})?`);
        if (!yakin) return;

        stateRecords = stateRecords.filter((r) => makeLanudKey(r.kodau, r.lanud) !== groupKey);
        if (editingLanudKey === groupKey) {
            resetFormState();
        }
        saveLocalRecords();
        syncAllToFirebase();
        populateFilterLanudDropdown();
        renderAll();
        setAktivitasBanner(`Data komoditas ${grp.lanud} (${grp.kodau}) telah dihapus.`, true);
    }
}

function handleInlineCellBlur(e) {
    const cell = e.target.closest("td.cell-edit[data-group-key]");
    if (!cell) return;

    const groupKey = cell.dataset.groupKey;
    const field = cell.dataset.field;
    const newValue = cell.textContent.trim();
    if (!groupKey || !field || !newValue) return;

    const nowTs = Date.now();
    const jamWibSekarang = formatClockForTimeZone(new Date(), "Asia/Jakarta");
    let changed = false;

    stateRecords = stateRecords.map((rec) => {
        if (makeLanudKey(rec.kodau, rec.lanud) !== groupKey) return rec;
        if (rec[field] !== newValue) {
            changed = true;
            return {
                ...rec,
                [field]: newValue,
                statusUpdate: "Diedit",
                updateTerakhir: `Diedit (${getTodayISO()} ${jamWibSekarang} WIB)`,
                updatedAt: nowTs
            };
        }
        return rec;
    });

    if (changed) {
        recentHighlightKey = groupKey;
        saveLocalRecords();
        syncAllToFirebase();
        renderAll();
        setAktivitasBanner(`Perubahan langsung pada kolom ${field} tersimpan pukul ${jamWibSekarang} WIB.`, true);
    }
}

// ============================================================================
// EXPORT KE EXCEL (.XLSX)
// ============================================================================
function downloadExcel() {
    if (typeof XLSX === "undefined") {
        alert("Library Excel (SheetJS) belum termuat. Periksa koneksi internet Anda.");
        return;
    }

    const filteredGroups = getFilteredGroups();
    const exportRows = [];
    let nomor = 1;

    filteredGroups.forEach((grp) => {
        grp.items.forEach((item) => {
            exportRows.push({
                No: nomor++,
                Tanggal: item.tanggal || grp.tanggal || "",
                KODAU: item.kodau || grp.kodau || "",
                Lanud: item.lanud || grp.lanud || "",
                Sektor: item.sektor || "",
                Komoditas: item.komoditas || "",
                "Masa Tanam": item.masaTanam || "",
                "Masa Panen": item.masaPanen || "",
                "Luas (M)": parseNumber(item.luas),
                "Hasil (Ton)": parseNumber(item.hasil),
                Kondisi: item.kondisi || "Sesuai",
                Keterangan: item.keterangan || "",
                Pelapor: item.pelapor || grp.pelapor || "",
                "Update Terakhir": item.updateTerakhir || ""
            });
        });
    });

    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Ketahanan Pangan TNI AU");

    const fileName = `Ketahanan_Pangan_TNI_AU_${getTodayISO()}.xlsx`;
    XLSX.writeFile(workbook, fileName);
}

// ============================================================================
// EVENT LISTENERS & INISIALISASI
// ============================================================================
function bindEvents() {
    if (el.btnToggleLebar) {
        el.btnToggleLebar.addEventListener("click", () => {
            const isExpanded = el.layoutUtama?.classList.contains("table-expanded");
            setTableExpanded(!isExpanded);
        });
    }

    el.kodau.addEventListener("change", () => {
        const selectedKodau = el.kodau.value;
        populateLanudSelect(selectedKodau, "");
        loadBulkKomoditasForLanud(selectedKodau, "");
    });

    el.lanud.addEventListener("change", () => {
        loadBulkKomoditasForLanud(el.kodau.value, el.lanud.value);
    });

    el.btnTambahKomoditasRow.addEventListener("click", () => {
        const emptyMsg = el.bulkList.querySelector(".bulk-empty");
        if (emptyMsg) emptyMsg.remove();
        el.bulkList.appendChild(createBulkItemCard({ sektor: "Pertanian", kondisi: "Sesuai" }));
        updateBulkTotalsBar();
    });

    el.form.addEventListener("submit", handleFormSubmit);
    el.btnBatalEdit.addEventListener("click", resetFormState);

    el.filterKodau.addEventListener("change", () => {
        populateFilterLanudDropdown();
        renderAll();
    });

    el.filterLanud.addEventListener("change", renderAll);
    el.filterCari.addEventListener("input", renderAll);

    el.outputTbody.addEventListener("click", handleTableClick);
    el.outputTbody.addEventListener("blur", handleInlineCellBlur, true);
    el.outputTbody.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && e.target.matches("td.cell-edit")) {
            e.preventDefault();
            e.target.blur();
        }
    });

    el.btnDownloadExcel.addEventListener("click", downloadExcel);

    el.btnUpdateWaktu.addEventListener("click", () => {
        updateClocksWilayah();
        el.tanggal.value = getTodayISO();
        const now = new Date();
        const wib = formatClockForTimeZone(now, "Asia/Jakarta");
        const wita = formatClockForTimeZone(now, "Asia/Makassar");
        const wit = formatClockForTimeZone(now, "Asia/Jayapura");
        setAktivitasBanner(
            `Waktu diperbarui: ${wib} WIB (Barat) | ${wita} WITA (Tengah) | ${wit} WIT (Timur).`,
            true
        );
    });
}

document.addEventListener("DOMContentLoaded", () => {
    updateClocksWilayah();
    setInterval(updateClocksWilayah, 1000);

    el.tanggal.value = getTodayISO();

    const saved = loadLocalRecords();
    stateRecords = saved || buildDefaultRecords();
    if (!saved) {
        saveLocalRecords();
    }

    populateFilterLanudDropdown();
    bindEvents();
    renderAll();
    initFirebaseIfConfigured();
});