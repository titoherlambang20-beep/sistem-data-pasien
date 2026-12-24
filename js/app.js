/* ============================================================
   MedikaCare — Logika Aplikasi & Manipulasi DOM JavaScript
   Fitur: Dashboard real-time, formulir dinamis, CRUD pasien,
          pencarian, filter, sortir, modal detail, dan ekspor CSV
   ============================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "medikacare_data_pasien_v1";
  const THEME_KEY = "medikacare_tema_v1";

  const POLI_LIST = [
    "Poli Umum",
    "Poli Gigi",
    "Poli Anak",
    "Poli Kandungan",
    "Poli Penyakit Dalam",
    "Poli Mata"
  ];

  const LAYANAN_LIST = ["Rawat Jalan", "Rawat Inap", "IGD"];

  const STATUS_LIST = ["Menunggu", "Diperiksa", "Dirawat", "Selesai"];

  const GOLDAR_LIST = ["A", "B", "AB", "O", "Belum Diketahui"];

  const STATUS_COLORS = {
    Menunggu: "#d97706",
    Diperiksa: "#2563eb",
    Dirawat: "#0284c7",
    Selesai: "#16a34a"
  };

  /* -------------------- Data Awal (Contoh) -------------------- */
  function todayISO(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function createSeedData() {
    return [
      {
        id: "psn-1001",
        noRm: "RM-2026-001",
        nama: "Budi Santoso",
        nik: "3273011504880001",
        tglLahir: "1988-04-15",
        jenisKelamin: "Laki-laki",
        telepon: "081234567890",
        goldar: "O",
        alamat: "Jl. Merdeka No. 18, Bandung",
        poli: "Poli Umum",
        layanan: "Rawat Jalan",
        status: "Diperiksa",
        keluhan: "Demam ringan dan batuk kering selama 3 hari terakhir.",
        alergi: ["Debu"],
        ruangKamar: "",
        namaWali: "",
        tingkatDarurat: "",
        tglDaftar: todayISO(0),
        createdAt: Date.now() - 1000 * 60 * 35
      },
      {
        id: "psn-1002",
        noRm: "RM-2026-002",
        nama: "Siti Rahmawati",
        nik: "3273025209950004",
        tglLahir: "1995-09-12",
        jenisKelamin: "Perempuan",
        telepon: "081398765432",
        goldar: "A",
        alamat: "Jl. Cihampelas No. 45, Bandung",
        poli: "Poli Kandungan",
        layanan: "Rawat Jalan",
        status: "Menunggu",
        keluhan: "Pemeriksaan rutin trimester kedua dan konsultasi vitamin.",
        alergi: ["Penisilin"],
        ruangKamar: "",
        namaWali: "",
        tingkatDarurat: "",
        tglDaftar: todayISO(0),
        createdAt: Date.now() - 1000 * 60 * 15
      },
      {
        id: "psn-1003",
        noRm: "RM-2026-003",
        nama: "Hendra Wijaya",
        nik: "3174051011750002",
        tglLahir: "1975-11-10",
        jenisKelamin: "Laki-laki",
        telepon: "085712340099",
        goldar: "B",
        alamat: "Jl. Dipatiukur No. 92, Bandung",
        poli: "Poli Penyakit Dalam",
        layanan: "Rawat Inap",
        status: "Dirawat",
        keluhan: "Tekanan darah tinggi disertai pusing hebat, perlu observasi.",
        alergi: ["Udang", "Aspirin"],
        ruangKamar: "Melati 204",
        namaWali: "Rina Wijaya",
        tingkatDarurat: "",
        tglDaftar: todayISO(-1),
        createdAt: Date.now() - 1000 * 60 * 60 * 18
      },
      {
        id: "psn-1004",
        noRm: "RM-2026-004",
        nama: "Nadia Putri Lestari",
        nik: "3204116107160003",
        tglLahir: "2016-07-21",
        jenisKelamin: "Perempuan",
        telepon: "082144556677",
        goldar: "AB",
        alamat: "Komp. Buah Batu Asri Blok B3, Bandung",
        poli: "Poli Anak",
        layanan: "IGD",
        status: "Diperiksa",
        keluhan: "Demam tinggi mendadak 39.2°C dan mual sejak pagi.",
        alergi: [],
        ruangKamar: "",
        namaWali: "Agus Lestari",
        tingkatDarurat: "Kuning (Mendesak)",
        tglDaftar: todayISO(0),
        createdAt: Date.now() - 1000 * 60 * 8
      },
      {
        id: "psn-1005",
        noRm: "RM-2026-005",
        nama: "Dimas Pratama",
        nik: "3273080302010007",
        tglLahir: "2001-02-03",
        jenisKelamin: "Laki-laki",
        telepon: "087822334455",
        goldar: "O",
        alamat: "Jl. Sukajadi No. 112, Bandung",
        poli: "Poli Gigi",
        layanan: "Rawat Jalan",
        status: "Selesai",
        keluhan: "Sakit gigi geraham kanan bawah dan pembersihan karang gigi.",
        alergi: [],
        ruangKamar: "",
        namaWali: "",
        tingkatDarurat: "",
        tglDaftar: todayISO(-2),
        createdAt: Date.now() - 1000 * 60 * 60 * 44
      },
      {
        id: "psn-1006",
        noRm: "RM-2026-006",
        nama: "Dewi Anggraini",
        nik: "3273124808920005",
        tglLahir: "1992-08-08",
        jenisKelamin: "Perempuan",
        telepon: "081955667788",
        goldar: "A",
        alamat: "Jl. Braga No. 27, Bandung",
        poli: "Poli Mata",
        layanan: "Rawat Jalan",
        status: "Selesai",
        keluhan: "Mata terasa perih dan lelah saat menatap layar komputer.",
        alergi: ["Lateks"],
        ruangKamar: "",
        namaWali: "",
        tingkatDarurat: "",
        tglDaftar: todayISO(-3),
        createdAt: Date.now() - 1000 * 60 * 60 * 68
      }
    ];
  }

  /* -------------------- State -------------------- */
  let patients = loadPatients();
  let editingId = null;
  let activeSection = "dashboard";
  let draftAllergies = [];
  let quickFilterStatus = "";

  /* -------------------- Cache Elemen DOM -------------------- */
  const el = {
    sidebar: document.getElementById("sidebar"),
    sidebarBackdrop: document.getElementById("sidebarBackdrop"),
    sidebarCloseBtn: document.getElementById("sidebarCloseBtn"),
    menuToggleBtn: document.getElementById("menuToggleBtn"),
    sidebarQuickFilters: document.getElementById("sidebarQuickFilters"),
    sidebarClock: document.getElementById("sidebarClock"),
    navPatientCount: document.getElementById("navPatientCount"),

    pageTitle: document.getElementById("pageTitle"),
    pageSubtitle: document.getElementById("pageSubtitle"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIconSun: document.getElementById("themeIconSun"),
    themeIconMoon: document.getElementById("themeIconMoon"),
    topbarAddBtn: document.getElementById("topbarAddBtn"),

    greetingBadge: document.getElementById("greetingBadge"),
    heroDate: document.getElementById("heroDate"),
    heroAddBtn: document.getElementById("heroAddBtn"),
    heroViewBtn: document.getElementById("heroViewBtn"),
    statsGrid: document.getElementById("statsGrid"),
    poliChart: document.getElementById("poliChart"),
    poliTotalPill: document.getElementById("poliTotalPill"),
    statusBreakdown: document.getElementById("statusBreakdown"),
    recentPatientsList: document.getElementById("recentPatientsList"),
    viewAllRecentBtn: document.getElementById("viewAllRecentBtn"),

    editModeBanner: document.getElementById("editModeBanner"),
    editModeInfo: document.getElementById("editModeInfo"),
    cancelEditBtn: document.getElementById("cancelEditBtn"),
    formHeading: document.getElementById("formHeading"),
    formRmPreview: document.getElementById("formRmPreview"),
    patientForm: document.getElementById("patientForm"),

    searchInput: document.getElementById("searchInput"),
    filterPoli: document.getElementById("filterPoli"),
    filterLayanan: document.getElementById("filterLayanan"),
    filterStatus: document.getElementById("filterStatus"),
    sortSelect: document.getElementById("sortSelect"),
    clearFiltersBtn: document.getElementById("clearFiltersBtn"),
    exportCsvBtn: document.getElementById("exportCsvBtn"),
    resetDemoBtn: document.getElementById("resetDemoBtn"),

    tableSummaryText: document.getElementById("tableSummaryText"),
    patientTable: document.getElementById("patientTable"),
    patientTableBody: document.getElementById("patientTableBody"),
    emptyState: document.getElementById("emptyState"),
    emptyTitle: document.getElementById("emptyTitle"),
    emptyDesc: document.getElementById("emptyDesc"),
    emptyActionBtn: document.getElementById("emptyActionBtn"),

    modalRoot: document.getElementById("modalRoot"),
    toastRoot: document.getElementById("toastRoot")
  };

  /* -------------------- Helper DOM & Utilitas -------------------- */
  function createEl(tag, options = {}, children = []) {
    const node = document.createElement(tag);
    if (options.className) node.className = options.className;
    if (options.text !== undefined) node.textContent = options.text;
    if (options.attrs) {
      Object.entries(options.attrs).forEach(([k, v]) => {
        if (v !== undefined && v !== null) node.setAttribute(k, String(v));
      });
    }
    if (options.dataset) {
      Object.entries(options.dataset).forEach(([k, v]) => {
        node.dataset[k] = String(v);
      });
    }
    children.forEach((child) => {
      if (child === null || child === undefined) return;
      if (typeof child === "string") {
        node.appendChild(document.createTextNode(child));
      } else {
        node.appendChild(child);
      }
    });
    return node;
  }

  function createSvg(pathStrings, size = 18) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    pathStrings.forEach((d) => {
      const p = document.createElementNS(ns, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return svg;
  }

  function loadPatients() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {
      // Gunakan data contoh jika penyimpanan tidak tersedia
    }
    const seed = createSeedData();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    } catch (_) {}
    return seed;
  }

  function savePatients() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
    } catch (_) {}
  }

  function generateRmNumber() {
    const year = new Date().getFullYear();
    const maxNum = patients.reduce((acc, p) => {
      const match = String(p.noRm || "").match(/(\d+)$/);
      return match ? Math.max(acc, Number(match[1])) : acc;
    }, 0);
    return `RM-${year}-${String(maxNum + 1).padStart(3, "0")}`;
  }

  function calculateAge(dobString) {
    if (!dobString) return 0;
    const dob = new Date(dobString + "T00:00:00");
    if (Number.isNaN(dob.getTime())) return 0;
    const now = new Date();
    let age = now.getFullYear() - dob.getFullYear();
    const m = now.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) {
      age -= 1;
    }
    return Math.max(0, age);
  }

  function formatDateID(isoDate) {
    if (!isoDate) return "-";
    const d = new Date(isoDate + "T00:00:00");
    if (Number.isNaN(d.getTime())) return isoDate;
    return d.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  function getInitials(name) {
    const parts = String(name || "?").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function getStatusBadgeClass(status) {
    switch (status) {
      case "Menunggu": return "badge badge-menunggu";
      case "Diperiksa": return "badge badge-diperiksa";
      case "Dirawat": return "badge badge-rawat";
      case "Selesai": return "badge badge-selesai";
      default: return "badge";
    }
  }

  /* -------------------- Tema Gelap / Terang -------------------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    el.themeIconSun.classList.toggle("hidden", isDark);
    el.themeIconMoon.classList.toggle("hidden", !isDark);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
  }

  function initTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem(THEME_KEY) || "light";
    } catch (_) {}
    applyTheme(saved);
  }

  /* -------------------- Jam & Sapaan -------------------- */
  function updateClockAndGreeting() {
    const now = new Date();
    const hour = now.getHours();
    let greeting = "Selamat datang";
    if (hour < 11) greeting = "Selamat pagi";
    else if (hour < 15) greeting = "Selamat siang";
    else if (hour < 18) greeting = "Selamat sore";
    else greeting = "Selamat malam";

    el.greetingBadge.textContent = greeting;
    el.heroDate.textContent = now.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    el.sidebarClock.textContent = now.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit"
    }) + " WIB";
  }

  /* -------------------- Navigasi & Drawer Mobile -------------------- */
  const SECTION_META = {
    dashboard: {
      title: "Dashboard Pasien",
      subtitle: "Ringkasan operasional dan pendaftaran pasien klinik"
    },
    formulir: {
      title: "Formulir Data Pasien",
      subtitle: "Input atau perbarui data pasien dengan validasi otomatis"
    },
    "data-pasien": {
      title: "Data Pasien",
      subtitle: "Cari, filter, lihat detail, ubah, dan kelola daftar pasien"
    }
  };

  function switchSection(sectionId) {
    if (!SECTION_META[sectionId]) return;
    activeSection = sectionId;

    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `section-${sectionId}`);
    });

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sectionId);
    });

    el.pageTitle.textContent = SECTION_META[sectionId].title;
    el.pageSubtitle.textContent = SECTION_META[sectionId].subtitle;

    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openMobileSidebar() {
    el.sidebar.classList.add("open");
    el.sidebarBackdrop.classList.add("open");
  }

  function closeMobileSidebar() {
    el.sidebar.classList.remove("open");
    el.sidebarBackdrop.classList.remove("open");
  }

  /* -------------------- Toast Notification -------------------- */
  function showToast(title, message, type = "success") {
    const toast = createEl("div", { className: `toast ${type}` }, [
      createEl("div", { className: "toast-content" }, [
        createEl("strong", { text: title }),
        createEl("span", { text: message })
      ])
    ]);
    el.toastRoot.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("fade-out");
      setTimeout(() => toast.remove(), 220);
    }, 3200);
  }

  /* -------------------- Membangun Formulir via DOM -------------------- */
  function buildSelectOptions(selectEl, items, placeholder) {
    selectEl.replaceChildren();
    if (placeholder) {
      selectEl.appendChild(createEl("option", { text: placeholder, attrs: { value: "" } }));
    }
    items.forEach((item) => {
      selectEl.appendChild(createEl("option", { text: item, attrs: { value: item } }));
    });
  }

  function buildFormField({ id, label, type = "text", required = false, full = false, placeholder = "", hint = "", maxLength, options = [], attrs = {} }) {
    const wrapper = createEl("div", { className: `field${full ? " full" : ""}` });
    const labelEl = createEl("label", { attrs: { for: id } }, [label]);
    if (required) {
      labelEl.appendChild(document.createTextNode(" "));
      labelEl.appendChild(createEl("span", { className: "required-mark", text: "*" }));
    }
    wrapper.appendChild(labelEl);

    let inputEl;
    if (type === "select") {
      inputEl = createEl("select", { attrs: { id, name: id, ...attrs } });
      buildSelectOptions(inputEl, options, placeholder || `Pilih ${label}`);
    } else if (type === "textarea") {
      inputEl = createEl("textarea", { attrs: { id, name: id, placeholder, rows: 3, ...attrs } });
    } else {
      inputEl = createEl("input", { attrs: { id, name: id, type, placeholder, ...attrs } });
      if (maxLength) inputEl.setAttribute("maxlength", String(maxLength));
    }
    wrapper.appendChild(inputEl);

    if (hint) {
      wrapper.appendChild(createEl("span", { className: "field-hint", text: hint, attrs: { id: `${id}Hint` } }));
    }

    wrapper.appendChild(createEl("span", { className: "field-error", attrs: { id: `${id}Error`, role: "alert" } }));
    return wrapper;
  }

  function buildRadioGroupField({ name, label, options, required = false }) {
    const wrapper = createEl("div", { className: "field" });
    const labelEl = createEl("label", {}, [label]);
    if (required) {
      labelEl.appendChild(document.createTextNode(" "));
      labelEl.appendChild(createEl("span", { className: "required-mark", text: "*" }));
    }
    wrapper.appendChild(labelEl);

    const group = createEl("div", { className: "radio-group", attrs: { id: `${name}Group` } });
    options.forEach((opt, idx) => {
      const radioId = `${name}_${idx}`;
      const input = createEl("input", {
        attrs: { type: "radio", id: radioId, name, value: opt }
      });
      if (idx === 0) input.checked = true;

      const card = createEl("label", {
        className: `radio-card${idx === 0 ? " checked" : ""}`,
        attrs: { for: radioId }
      }, [input, document.createTextNode(opt)]);

      input.addEventListener("change", () => syncRadioCardStyles(name));
      group.appendChild(card);
    });

    wrapper.appendChild(group);
    wrapper.appendChild(createEl("span", { className: "field-error", attrs: { id: `${name}Error`, role: "alert" } }));
    return wrapper;
  }

  function syncRadioCardStyles(name) {
    const group = document.getElementById(`${name}Group`);
    if (!group) return;
    group.querySelectorAll(".radio-card").forEach((card) => {
      const radio = card.querySelector("input[type='radio']");
      card.classList.toggle("checked", Boolean(radio && radio.checked));
    });
  }

  function buildPatientForm() {
    const form = el.patientForm;
    form.replaceChildren();

    const grid = createEl("div", { className: "form-grid" });

    // Bagian 1: Identitas Pasien
    grid.appendChild(createEl("div", { className: "form-section-title", text: "1. Identitas Pasien" }));

    grid.appendChild(buildFormField({
      id: "inputNama",
      label: "Nama Lengkap",
      required: true,
      placeholder: "Contoh: Andi Saputra"
    }));

    grid.appendChild(buildFormField({
      id: "inputNik",
      label: "NIK (16 Digit)",
      required: true,
      placeholder: "3273xxxxxxxxxxxx",
      maxLength: 16,
      hint: "Hanya angka, tepat 16 digit."
    }));

    grid.appendChild(buildFormField({
      id: "inputTglLahir",
      label: "Tanggal Lahir",
      type: "date",
      required: true,
      hint: "Usia pasien akan dihitung otomatis.",
      attrs: { max: todayISO(0) }
    }));

    grid.appendChild(buildRadioGroupField({
      name: "jenisKelamin",
      label: "Jenis Kelamin",
      options: ["Laki-laki", "Perempuan"],
      required: true
    }));

    grid.appendChild(buildFormField({
      id: "inputTelepon",
      label: "No. Telepon / WhatsApp",
      type: "tel",
      required: true,
      placeholder: "08xxxxxxxxxx",
      maxLength: 15
    }));

    grid.appendChild(buildFormField({
      id: "inputGoldar",
      label: "Golongan Darah",
      type: "select",
      options: GOLDAR_LIST,
      placeholder: "Pilih golongan darah"
    }));

    grid.appendChild(buildFormField({
      id: "inputAlamat",
      label: "Alamat Lengkap",
      type: "textarea",
      required: true,
      full: true,
      placeholder: "Nama jalan, nomor rumah, RT/RW, kota..."
    }));

    // Bagian 2: Informasi Kunjungan
    grid.appendChild(createEl("div", { className: "form-section-title", text: "2. Informasi Kunjungan & Layanan" }));

    grid.appendChild(buildFormField({
      id: "inputPoli",
      label: "Poli Tujuan",
      type: "select",
      required: true,
      options: POLI_LIST
    }));

    grid.appendChild(buildFormField({
      id: "inputLayanan",
      label: "Jenis Layanan",
      type: "select",
      required: true,
      options: LAYANAN_LIST
    }));

    // Wadah dinamis yang muncul sesuai pilihan jenis layanan
    const dynamicSlot = createEl("div", { className: "dynamic-slot", attrs: { id: "dynamicServiceFields" } });
    grid.appendChild(dynamicSlot);

    grid.appendChild(buildFormField({
      id: "inputStatus",
      label: "Status Penanganan",
      type: "select",
      required: true,
      options: STATUS_LIST
    }));

    grid.appendChild(buildFormField({
      id: "inputTglDaftar",
      label: "Tanggal Pendaftaran",
      type: "date",
      required: true
    }));

    grid.appendChild(buildFormField({
      id: "inputKeluhan",
      label: "Keluhan Utama",
      type: "textarea",
      required: true,
      full: true,
      placeholder: "Jelaskan keluhan atau gejala yang dirasakan pasien..."
    }));

    // Elemen dinamis tag riwayat alergi
    const allergyField = createEl("div", { className: "field full" });
    allergyField.appendChild(createEl("label", { attrs: { for: "inputAlergi" }, text: "Riwayat Alergi (Opsional)" }));

    const chipInputRow = createEl("div", { className: "chip-input-row" }, [
      createEl("input", {
        attrs: { id: "inputAlergi", type: "text", placeholder: "Ketik alergi lalu klik Tambah (mis. Debu, Penisilin)" }
      }),
      createEl("button", {
        className: "btn btn-outline btn-sm",
        text: "+ Tambah Alergi",
        attrs: { type: "button", id: "addAllergyBtn" }
      })
    ]);
    const chipList = createEl("div", { className: "chip-list", attrs: { id: "allergyChipList" } });
    allergyField.appendChild(chipInputRow);
    allergyField.appendChild(chipList);
    allergyField.appendChild(createEl("span", { className: "field-hint", text: "Setiap alergi yang ditambahkan akan dibuat sebagai elemen tag interaktif." }));
    grid.appendChild(allergyField);

    // Tombol Aksi Form
    const actions = createEl("div", { className: "form-actions" }, [
      createEl("button", {
        className: "btn btn-ghost",
        text: "Reset Formulir",
        attrs: { type: "button", id: "resetFormBtn" }
      }),
      createEl("button", {
        className: "btn btn-primary",
        text: "Simpan Data Pasien",
        attrs: { type: "submit", id: "submitFormBtn" }
      })
    ]);
    grid.appendChild(actions);

    form.appendChild(grid);

    // Default tanggal pendaftaran
    document.getElementById("inputTglDaftar").value = todayISO(0);

    // Pasang listener interaksi form dinamis
    document.getElementById("inputTglLahir").addEventListener("change", updateAgeHint);
    document.getElementById("inputNik").addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/\D/g, "").slice(0, 16);
      clearFieldError("inputNik");
    });
    document.getElementById("inputTelepon").addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/[^\d+]/g, "").slice(0, 15);
      clearFieldError("inputTelepon");
    });
    document.getElementById("inputLayanan").addEventListener("change", (e) => {
      renderDynamicServiceFields(e.target.value);
      clearFieldError("inputLayanan");
    });
    document.getElementById("addAllergyBtn").addEventListener("click", handleAddAllergy);
    document.getElementById("inputAlergi").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleAddAllergy();
      }
    });
    document.getElementById("resetFormBtn").addEventListener("click", () => {
      resetFormState();
      showToast("Formulir Direset", "Seluruh kolom kembali kosong.", "warning");
    });

    form.addEventListener("submit", handleFormSubmit);

    // Hapus pesan error saat pengguna mengetik ulang
    ["inputNama", "inputTglLahir", "inputAlamat", "inputPoli", "inputStatus", "inputTglDaftar", "inputKeluhan"].forEach((id) => {
      const node = document.getElementById(id);
      if (node) {
        node.addEventListener("input", () => clearFieldError(id));
        node.addEventListener("change", () => clearFieldError(id));
      }
    });
  }

  function updateAgeHint() {
    const val = document.getElementById("inputTglLahir").value;
    const hint = document.getElementById("inputTglLahirHint");
    if (!val) {
      hint.textContent = "Usia pasien akan dihitung otomatis.";
      return;
    }
    const age = calculateAge(val);
    hint.textContent = `Usia terhitung: ${age} tahun.`;
  }

  function renderDynamicServiceFields(layanan, preset = {}) {
    const slot = document.getElementById("dynamicServiceFields");
    slot.replaceChildren();

    if (layanan === "Rawat Inap") {
      slot.appendChild(createEl("div", {
        className: "dynamic-slot-label",
        text: "Informasi Tambahan Rawat Inap (dibuat dinamis oleh JavaScript)"
      }));
      const kamarField = buildFormField({
        id: "inputRuangKamar",
        label: "Ruang / Nomor Kamar",
        required: true,
        placeholder: "Contoh: Melati 204"
      });
      const waliField = buildFormField({
        id: "inputNamaWali",
        label: "Nama Penanggung Jawab / Wali",
        required: true,
        placeholder: "Nama keluarga pasien"
      });
      slot.appendChild(kamarField);
      slot.appendChild(waliField);
      document.getElementById("inputRuangKamar").value = preset.ruangKamar || "";
      document.getElementById("inputNamaWali").value = preset.namaWali || "";
      document.getElementById("inputRuangKamar").addEventListener("input", () => clearFieldError("inputRuangKamar"));
      document.getElementById("inputNamaWali").addEventListener("input", () => clearFieldError("inputNamaWali"));
    } else if (layanan === "IGD") {
      slot.appendChild(createEl("div", {
        className: "dynamic-slot-label",
        text: "Informasi Triase IGD (dibuat dinamis oleh JavaScript)"
      }));
      const triaseField = buildFormField({
        id: "inputTingkatDarurat",
        label: "Tingkat Kegawatdaruratan",
        type: "select",
        required: true,
        options: ["Merah (Kritis)", "Kuning (Mendesak)", "Hijau (Ringan)"]
      });
      const waliField = buildFormField({
        id: "inputNamaWali",
        label: "Nama Pengantar / Wali",
        placeholder: "Opsional jika ada"
      });
      slot.appendChild(triaseField);
      slot.appendChild(waliField);
      document.getElementById("inputTingkatDarurat").value = preset.tingkatDarurat || "";
      document.getElementById("inputNamaWali").value = preset.namaWali || "";
      document.getElementById("inputTingkatDarurat").addEventListener("change", () => clearFieldError("inputTingkatDarurat"));
    }
  }

  function handleAddAllergy() {
    const input = document.getElementById("inputAlergi");
    const val = input.value.trim();
    if (!val) return;
    if (draftAllergies.some((a) => a.toLowerCase() === val.toLowerCase())) {
      showToast("Duplikat", `Alergi "${val}" sudah ditambahkan.`, "warning");
      return;
    }
    draftAllergies.push(val);
    input.value = "";
    renderAllergyChips();
  }

  function renderAllergyChips() {
    const list = document.getElementById("allergyChipList");
    if (!list) return;
    list.replaceChildren();
    draftAllergies.forEach((item, index) => {
      const removeBtn = createEl("button", {
        text: "×",
        attrs: { type: "button", "aria-label": `Hapus alergi ${item}` }
      });
      removeBtn.addEventListener("click", () => {
        draftAllergies.splice(index, 1);
        renderAllergyChips();
      });
      list.appendChild(createEl("span", { className: "chip" }, [item, removeBtn]));
    });
  }

  function setFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const err = document.getElementById(`${fieldId}Error`);
    if (input) input.classList.add("is-invalid");
    if (err) err.textContent = message;
  }

  function clearFieldError(fieldId) {
    const input = document.getElementById(fieldId);
    const err = document.getElementById(`${fieldId}Error`);
    if (input) input.classList.remove("is-invalid");
    if (err) err.textContent = "";
  }

  function clearAllErrors() {
    el.patientForm.querySelectorAll(".is-invalid").forEach((n) => n.classList.remove("is-invalid"));
    el.patientForm.querySelectorAll(".field-error").forEach((n) => { n.textContent = ""; });
  }

  function validateFormData(data) {
    let valid = true;
    clearAllErrors();

    if (!data.nama || data.nama.length < 3) {
      setFieldError("inputNama", "Nama lengkap minimal 3 karakter.");
      valid = false;
    }
    if (!/^\d{16}$/.test(data.nik)) {
      setFieldError("inputNik", "NIK wajib terdiri dari 16 digit angka.");
      valid = false;
    } else {
      const duplicate = patients.find((p) => p.nik === data.nik && p.id !== editingId);
      if (duplicate) {
        setFieldError("inputNik", `NIK sudah terdaftar atas nama ${duplicate.nama}.`);
        valid = false;
      }
    }
    if (!data.tglLahir) {
      setFieldError("inputTglLahir", "Tanggal lahir wajib diisi.");
      valid = false;
    }
    if (!/^\+?\d{9,15}$/.test(data.telepon)) {
      setFieldError("inputTelepon", "Masukkan nomor telepon yang valid (9–15 digit).");
      valid = false;
    }
    if (!data.alamat || data.alamat.length < 6) {
      setFieldError("inputAlamat", "Alamat lengkap minimal 6 karakter.");
      valid = false;
    }
    if (!data.poli) {
      setFieldError("inputPoli", "Pilih poli tujuan.");
      valid = false;
    }
    if (!data.layanan) {
      setFieldError("inputLayanan", "Pilih jenis layanan.");
      valid = false;
    }
    if (data.layanan === "Rawat Inap") {
      if (!data.ruangKamar) {
        setFieldError("inputRuangKamar", "Nomor ruang/kamar wajib diisi.");
        valid = false;
      }
      if (!data.namaWali) {
        setFieldError("inputNamaWali", "Nama wali wajib diisi untuk rawat inap.");
        valid = false;
      }
    }
    if (data.layanan === "IGD" && !data.tingkatDarurat) {
      setFieldError("inputTingkatDarurat", "Pilih tingkat kegawatdaruratan.");
      valid = false;
    }
    if (!data.status) {
      setFieldError("inputStatus", "Pilih status penanganan.");
      valid = false;
    }
    if (!data.tglDaftar) {
      setFieldError("inputTglDaftar", "Tanggal pendaftaran wajib diisi.");
      valid = false;
    }
    if (!data.keluhan || data.keluhan.length < 5) {
      setFieldError("inputKeluhan", "Tuliskan keluhan minimal 5 karakter.");
      valid = false;
    }

    return valid;
  }

  function handleFormSubmit(e) {
    e.preventDefault();

    const checkedGender = el.patientForm.querySelector("input[name='jenisKelamin']:checked");
    const layanan = document.getElementById("inputLayanan").value;
    const ruangEl = document.getElementById("inputRuangKamar");
    const waliEl = document.getElementById("inputNamaWali");
    const triaseEl = document.getElementById("inputTingkatDarurat");

    const data = {
      nama: document.getElementById("inputNama").value.trim(),
      nik: document.getElementById("inputNik").value.trim(),
      tglLahir: document.getElementById("inputTglLahir").value,
      jenisKelamin: checkedGender ? checkedGender.value : "Laki-laki",
      telepon: document.getElementById("inputTelepon").value.trim(),
      goldar: document.getElementById("inputGoldar").value || "Belum Diketahui",
      alamat: document.getElementById("inputAlamat").value.trim(),
      poli: document.getElementById("inputPoli").value,
      layanan,
      status: document.getElementById("inputStatus").value,
      tglDaftar: document.getElementById("inputTglDaftar").value,
      keluhan: document.getElementById("inputKeluhan").value.trim(),
      alergi: [...draftAllergies],
      ruangKamar: layanan === "Rawat Inap" && ruangEl ? ruangEl.value.trim() : "",
      namaWali: (layanan === "Rawat Inap" || layanan === "IGD") && waliEl ? waliEl.value.trim() : "",
      tingkatDarurat: layanan === "IGD" && triaseEl ? triaseEl.value : ""
    };

    if (!validateFormData(data)) {
      showToast("Periksa Formulir", "Ada beberapa kolom yang belum lengkap atau tidak valid.", "error");
      const firstInvalid = el.patientForm.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (editingId) {
      const idx = patients.findIndex((p) => p.id === editingId);
      if (idx !== -1) {
        patients[idx] = { ...patients[idx], ...data };
        savePatients();
        renderAll();
        showToast("Data Diperbarui", `Data pasien ${data.nama} berhasil diperbarui.`, "success");
      }
    } else {
      const newPatient = {
        id: `psn-${Date.now()}`,
        noRm: generateRmNumber(),
        ...data,
        createdAt: Date.now()
      };
      patients.unshift(newPatient);
      savePatients();
      renderAll();
      showToast("Pasien Terdaftar", `${data.nama} (${newPatient.noRm}) berhasil ditambahkan.`, "success");
    }

    resetFormState();
    switchSection("data-pasien");
  }

  function startEditPatient(id) {
    const patient = patients.find((p) => p.id === id);
    if (!patient) return;

    editingId = patient.id;
    clearAllErrors();

    document.getElementById("inputNama").value = patient.nama;
    document.getElementById("inputNik").value = patient.nik;
    document.getElementById("inputTglLahir").value = patient.tglLahir;
    updateAgeHint();

    const radio = el.patientForm.querySelector(`input[name='jenisKelamin'][value='${patient.jenisKelamin}']`);
    if (radio) radio.checked = true;
    syncRadioCardStyles("jenisKelamin");

    document.getElementById("inputTelepon").value = patient.telepon;
    document.getElementById("inputGoldar").value = patient.goldar === "Belum Diketahui" ? "Belum Diketahui" : (patient.goldar || "");
    document.getElementById("inputAlamat").value = patient.alamat;
    document.getElementById("inputPoli").value = patient.poli;
    document.getElementById("inputLayanan").value = patient.layanan;
    renderDynamicServiceFields(patient.layanan, patient);
    document.getElementById("inputStatus").value = patient.status;
    document.getElementById("inputTglDaftar").value = patient.tglDaftar;
    document.getElementById("inputKeluhan").value = patient.keluhan;

    draftAllergies = Array.isArray(patient.alergi) ? [...patient.alergi] : [];
    renderAllergyChips();

    el.editModeBanner.classList.remove("hidden");
    el.editModeInfo.textContent = `Memperbarui ${patient.nama} (${patient.noRm}).`;
    el.formHeading.textContent = "Perbarui Data Pasien";
    el.formRmPreview.textContent = `No. RM: ${patient.noRm}`;
    document.getElementById("submitFormBtn").textContent = "Simpan Perubahan";

    switchSection("formulir");
  }

  function resetFormState() {
    editingId = null;
    el.patientForm.reset();
    clearAllErrors();
    draftAllergies = [];
    renderAllergyChips();
    renderDynamicServiceFields("");
    syncRadioCardStyles("jenisKelamin");
    document.getElementById("inputTglDaftar").value = todayISO(0);
    updateAgeHint();

    el.editModeBanner.classList.add("hidden");
    el.formHeading.textContent = "Formulir Pendaftaran Pasien";
    el.formRmPreview.textContent = `No. RM: ${generateRmNumber()}`;
    document.getElementById("submitFormBtn").textContent = "Simpan Data Pasien";
  }

  /* -------------------- Render Dashboard -------------------- */
  function renderStats() {
    const today = todayISO(0);
    const total = patients.length;
    const todayCount = patients.filter((p) => p.tglDaftar === today).length;
    const inapIgd = patients.filter((p) => p.layanan === "Rawat Inap" || p.layanan === "IGD").length;
    const selesai = patients.filter((p) => p.status === "Selesai").length;

    const cards = [
      {
        label: "Total Pasien",
        value: total,
        note: "Seluruh data terdaftar",
        color: "teal",
        icon: ["M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2", "M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M23 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"]
      },
      {
        label: "Daftar Hari Ini",
        value: todayCount,
        note: "Kunjungan tanggal hari ini",
        color: "blue",
        icon: ["M8 2v4", "M16 2v4", "M3 10h18", "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"]
      },
      {
        label: "Rawat Inap / IGD",
        value: inapIgd,
        note: "Memerlukan perhatian khusus",
        color: "amber",
        icon: ["M22 12h-4l-3 9L9 3l-3 9H2"]
      },
      {
        label: "Penanganan Selesai",
        value: selesai,
        note: total ? `${Math.round((selesai / total) * 100)}% dari total pasien` : "Belum ada data",
        color: "green",
        icon: ["M22 11.08V12a10 10 0 1 1-5.93-9.14", "M22 4 12 14.01l-3-3"]
      }
    ];

    el.statsGrid.replaceChildren();
    cards.forEach((c) => {
      const card = createEl("article", { className: "stat-card" }, [
        createEl("div", {}, [
          createEl("p", { className: "stat-label", text: c.label }),
          createEl("p", { className: "stat-value", text: String(c.value) }),
          createEl("p", { className: "stat-note", text: c.note })
        ]),
        createEl("div", { className: `stat-icon ${c.color}` }, [createSvg(c.icon, 21)])
      ]);
      el.statsGrid.appendChild(card);
    });

    el.navPatientCount.textContent = String(total);
  }

  function renderPoliChart() {
    el.poliChart.replaceChildren();
    el.poliTotalPill.textContent = `${patients.length} Pasien`;

    const counts = POLI_LIST.map((poli) => ({
      poli,
      count: patients.filter((p) => p.poli === poli).length
    }));
    const maxCount = Math.max(1, ...counts.map((c) => c.count));

    counts.forEach(({ poli, count }) => {
      const pct = Math.round((count / maxCount) * 100);
      const barFill = createEl("div", { className: "bar-fill" });
      barFill.style.width = `${count === 0 ? 0 : Math.max(8, pct)}%`;

      const row = createEl("div", { className: "bar-row" }, [
        createEl("span", { className: "bar-label", text: poli.replace("Poli ", "") }),
        createEl("div", { className: "bar-track" }, [barFill]),
        createEl("span", { className: "bar-count", text: String(count) })
      ]);
      el.poliChart.appendChild(row);
    });
  }

  function renderStatusBreakdown() {
    el.statusBreakdown.replaceChildren();

    STATUS_LIST.forEach((status) => {
      const count = patients.filter((p) => p.status === status).length;
      const pct = patients.length ? Math.round((count / patients.length) * 100) : 0;

      const dot = createEl("span", { className: "quick-dot" });
      dot.style.background = STATUS_COLORS[status];

      el.statusBreakdown.appendChild(createEl("div", { className: "status-row" }, [
        createEl("div", { className: "status-row-left" }, [
          dot,
          createEl("div", {}, [
            createEl("div", { className: "status-row-title", text: status }),
            createEl("div", { className: "status-row-sub", text: `${pct}% dari total` })
          ])
        ]),
        createEl("span", { className: "status-row-value", text: String(count) })
      ]));
    });

    el.statusBreakdown.appendChild(createEl("div", { className: "status-divider" }));

    const layananSummary = LAYANAN_LIST.map((lay) => {
      const cnt = patients.filter((p) => p.layanan === lay).length;
      return `${lay}: ${cnt}`;
    }).join("  •  ");
    el.statusBreakdown.appendChild(createEl("p", {
      className: "stat-note",
      text: layananSummary
    }));
  }

  function renderRecentPatients() {
    el.recentPatientsList.replaceChildren();
    const recent = [...patients].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 5);

    if (recent.length === 0) {
      el.recentPatientsList.appendChild(createEl("div", { className: "empty-state" }, [
        createEl("p", { text: "Belum ada data pendaftaran pasien." })
      ]));
      return;
    }

    recent.forEach((p) => {
      const avatarClass = p.jenisKelamin === "Perempuan" ? "avatar female" : "avatar";
      const detailBtn = createEl("button", {
        className: "btn btn-outline btn-sm",
        text: "Detail",
        attrs: { type: "button" }
      });
      detailBtn.addEventListener("click", () => openDetailModal(p.id));

      const item = createEl("div", { className: "recent-item" }, [
        createEl("div", { className: "recent-patient" }, [
          createEl("div", { className: avatarClass, text: getInitials(p.nama) }),
          createEl("div", { className: "recent-info" }, [
            createEl("strong", { text: p.nama }),
            createEl("span", { text: `${p.noRm} • ${p.poli} • ${formatDateID(p.tglDaftar)}` })
          ])
        ]),
        createEl("div", { className: "recent-right" }, [
          createEl("span", { className: getStatusBadgeClass(p.status), text: p.status }),
          detailBtn
        ])
      ]);
      el.recentPatientsList.appendChild(item);
    });
  }

  function renderSidebarQuickFilters() {
    el.sidebarQuickFilters.replaceChildren();

    const items = [
      { label: "Semua Pasien", value: "", color: "#0f766e", count: patients.length },
      ...STATUS_LIST.map((s) => ({
        label: s,
        value: s,
        color: STATUS_COLORS[s],
        count: patients.filter((p) => p.status === s).length
      }))
    ];

    items.forEach((item) => {
      const dot = createEl("span", { className: "quick-dot" });
      dot.style.background = item.color;

      const btn = createEl("button", {
        className: `quick-filter-btn${quickFilterStatus === item.value ? " active" : ""}`,
        attrs: { type: "button" }
      }, [
        createEl("span", { className: "quick-filter-label" }, [dot, item.label]),
        createEl("span", { className: "quick-count", text: String(item.count) })
      ]);

      btn.addEventListener("click", () => {
        quickFilterStatus = item.value;
        el.filterStatus.value = item.value;
        renderSidebarQuickFilters();
        renderPatientTable();
        switchSection("data-pasien");
      });

      el.sidebarQuickFilters.appendChild(btn);
    });
  }

  /* -------------------- Render Tabel Data Pasien -------------------- */
  function initTableFilters() {
    buildSelectOptions(el.filterPoli, POLI_LIST, "Semua Poli");
    buildSelectOptions(el.filterLayanan, LAYANAN_LIST, "Semua Layanan");
    buildSelectOptions(el.filterStatus, STATUS_LIST, "Semua Status");
  }

  function getFilteredAndSortedPatients() {
    const query = el.searchInput.value.trim().toLowerCase();
    const poli = el.filterPoli.value;
    const layanan = el.filterLayanan.value;
    const status = el.filterStatus.value;
    const sortBy = el.sortSelect.value;

    const filtered = patients.filter((p) => {
      if (poli && p.poli !== poli) return false;
      if (layanan && p.layanan !== layanan) return false;
      if (status && p.status !== status) return false;
      if (!query) return true;
      return (
        p.nama.toLowerCase().includes(query) ||
        p.nik.toLowerCase().includes(query) ||
        p.noRm.toLowerCase().includes(query) ||
        p.keluhan.toLowerCase().includes(query) ||
        p.poli.toLowerCase().includes(query)
      );
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "oldest": return (a.createdAt || 0) - (b.createdAt || 0);
        case "name-asc": return a.nama.localeCompare(b.nama, "id");
        case "name-desc": return b.nama.localeCompare(a.nama, "id");
        case "age-asc": return calculateAge(a.tglLahir) - calculateAge(b.tglLahir);
        case "age-desc": return calculateAge(b.tglLahir) - calculateAge(a.tglLahir);
        case "newest":
        default: return (b.createdAt || 0) - (a.createdAt || 0);
      }
    });

    return filtered;
  }

  function renderPatientTable() {
    const list = getFilteredAndSortedPatients();
    el.patientTableBody.replaceChildren();
    el.tableSummaryText.textContent = `Menampilkan ${list.length} dari ${patients.length} pasien`;

    const isEmpty = list.length === 0;
    el.patientTable.classList.toggle("hidden", isEmpty);
    el.emptyState.classList.toggle("hidden", !isEmpty);

    if (isEmpty) {
      if (patients.length === 0) {
        el.emptyTitle.textContent = "Belum ada data pasien";
        el.emptyDesc.textContent = "Tambahkan data pasien pertama Anda melalui formulir pendaftaran.";
      } else {
        el.emptyTitle.textContent = "Data pasien tidak ditemukan";
        el.emptyDesc.textContent = "Tidak ada pasien yang cocok dengan pencarian atau filter saat ini.";
      }
      return;
    }

    list.forEach((p) => {
      const tr = document.createElement("tr");

      // Kolom 1: Pasien
      const avatarClass = p.jenisKelamin === "Perempuan" ? "avatar female" : "avatar";
      const tdPatient = createEl("td", { attrs: { "data-label": "Pasien" } }, [
        createEl("div", { className: "cell-patient" }, [
          createEl("div", { className: avatarClass, text: getInitials(p.nama) }),
          createEl("div", {}, [
            createEl("span", { className: "cell-primary", text: p.nama }),
            createEl("span", { className: "cell-secondary", text: formatDateID(p.tglDaftar) })
          ])
        ])
      ]);

      // Kolom 2: No RM & NIK
      const tdRm = createEl("td", { attrs: { "data-label": "No. RM / NIK" } }, [
        createEl("div", {}, [
          createEl("span", { className: "cell-primary", text: p.noRm }),
          createEl("span", { className: "cell-secondary", text: p.nik })
        ])
      ]);

      // Kolom 3: Umur / JK
      const tdAge = createEl("td", { attrs: { "data-label": "Umur / JK" } }, [
        createEl("div", {}, [
          createEl("span", { className: "cell-primary", text: `${calculateAge(p.tglLahir)} thn` }),
          createEl("span", { className: "cell-secondary", text: p.jenisKelamin === "Laki-laki" ? "Laki-laki" : "Perempuan" })
        ])
      ]);

      // Kolom 4: Poli & Layanan
      const layananSpan = createEl("span", {
        className: p.layanan === "IGD" ? "badge badge-service-igd" : "cell-secondary",
        text: p.ruangKamar ? `${p.layanan} (${p.ruangKamar})` : p.layanan
      });
      const tdPoli = createEl("td", { attrs: { "data-label": "Poli & Layanan" } }, [
        createEl("div", {}, [
          createEl("span", { className: "cell-primary", text: p.poli }),
          layananSpan
        ])
      ]);

      // Kolom 5: Keluhan
      const tdKeluhan = createEl("td", { attrs: { "data-label": "Keluhan" } }, [
        createEl("div", { className: "cell-complaint", text: p.keluhan, attrs: { title: p.keluhan } })
      ]);

      // Kolom 6: Status
      const tdStatus = createEl("td", { attrs: { "data-label": "Status" } }, [
        createEl("span", { className: getStatusBadgeClass(p.status), text: p.status })
      ]);

      // Kolom 7: Aksi
      const btnDetail = createEl("button", {
        className: "action-btn",
        attrs: { type: "button", title: "Lihat detail pasien", "aria-label": `Lihat detail ${p.nama}` }
      }, [createSvg(["M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"], 16)]);
      btnDetail.addEventListener("click", () => openDetailModal(p.id));

      const btnEdit = createEl("button", {
        className: "action-btn",
        attrs: { type: "button", title: "Ubah data pasien", "aria-label": `Ubah ${p.nama}` }
      }, [createSvg(["M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"], 15)]);
      btnEdit.addEventListener("click", () => startEditPatient(p.id));

      const btnDelete = createEl("button", {
        className: "action-btn delete",
        attrs: { type: "button", title: "Hapus data pasien", "aria-label": `Hapus ${p.nama}` }
      }, [createSvg(["M3 6h18", "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"], 15)]);
      btnDelete.addEventListener("click", () => openDeleteModal(p.id));

      const tdActions = createEl("td", { className: "col-actions", attrs: { "data-label": "Aksi" } }, [
        createEl("div", { className: "row-actions" }, [btnDetail, btnEdit, btnDelete])
      ]);

      tr.append(tdPatient, tdRm, tdAge, tdPoli, tdKeluhan, tdStatus, tdActions);
      el.patientTableBody.appendChild(tr);
    });
  }

  /* -------------------- Modal Detail & Konfirmasi -------------------- */
  function closeModal() {
    el.modalRoot.replaceChildren();
  }

  function createModalShell(title, bodyNode, footerButtons, small = false) {
    closeModal();
    const overlay = createEl("div", { className: "modal-overlay", attrs: { role: "dialog", "aria-modal": "true" } });
    const box = createEl("div", { className: `modal-box${small ? " modal-sm" : ""}` });

    const closeBtn = createEl("button", {
      className: "icon-btn",
      attrs: { type: "button", "aria-label": "Tutup jendela" }
    }, [createSvg(["M18 6 6 18", "M6 6l12 12"], 18)]);
    closeBtn.addEventListener("click", closeModal);

    box.appendChild(createEl("div", { className: "modal-header" }, [
      createEl("h3", { text: title }),
      closeBtn
    ]));

    box.appendChild(createEl("div", { className: "modal-body" }, [bodyNode]));
    box.appendChild(createEl("div", { className: "modal-footer" }, footerButtons));
    overlay.appendChild(box);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal();
    });

    el.modalRoot.appendChild(overlay);
  }

  function openDetailModal(id) {
    const p = patients.find((item) => item.id === id);
    if (!p) return;

    const avatarClass = p.jenisKelamin === "Perempuan" ? "avatar female detail-avatar" : "avatar detail-avatar";
    const body = createEl("div", {}, [
      createEl("div", { className: "detail-profile" }, [
        createEl("div", { className: avatarClass, text: getInitials(p.nama) }),
        createEl("div", {}, [
          createEl("h4", { text: p.nama }),
          createEl("p", { className: "stat-note", text: `${p.noRm} • ${p.poli}` }),
          createEl("span", { className: getStatusBadgeClass(p.status), text: p.status })
        ])
      ])
    ]);

    const grid = createEl("div", { className: "detail-grid" });
    const rows = [
      { label: "NIK", value: p.nik },
      { label: "Tanggal Lahir / Usia", value: `${formatDateID(p.tglLahir)} (${calculateAge(p.tglLahir)} tahun)` },
      { label: "Jenis Kelamin", value: p.jenisKelamin },
      { label: "Golongan Darah", value: p.goldar || "Belum Diketahui" },
      { label: "No. Telepon", value: p.telepon },
      { label: "Tanggal Daftar", value: formatDateID(p.tglDaftar) },
      { label: "Jenis Layanan", value: p.layanan }
    ];

    if (p.ruangKamar) rows.push({ label: "Ruang / Kamar", value: p.ruangKamar });
    if (p.tingkatDarurat) rows.push({ label: "Triase IGD", value: p.tingkatDarurat });
    if (p.namaWali) rows.push({ label: "Nama Wali / Pengantar", value: p.namaWali });

    rows.forEach((r) => {
      grid.appendChild(createEl("div", { className: "detail-item" }, [
        createEl("span", { text: r.label }),
        createEl("strong", { text: r.value })
      ]));
    });

    grid.appendChild(createEl("div", { className: "detail-item full" }, [
      createEl("span", { text: "Alamat Lengkap" }),
      createEl("strong", { text: p.alamat })
    ]));

    grid.appendChild(createEl("div", { className: "detail-item full" }, [
      createEl("span", { text: "Keluhan Utama" }),
      createEl("strong", { text: p.keluhan })
    ]));

    grid.appendChild(createEl("div", { className: "detail-item full" }, [
      createEl("span", { text: "Riwayat Alergi" }),
      createEl("strong", { text: p.alergi && p.alergi.length ? p.alergi.join(", ") : "Tidak ada alergi tercatat" })
    ]));

    body.appendChild(grid);

    const closeBtn = createEl("button", { className: "btn btn-outline btn-sm", text: "Tutup", attrs: { type: "button" } });
    closeBtn.addEventListener("click", closeModal);

    const editBtn = createEl("button", { className: "btn btn-primary btn-sm", text: "Ubah Data", attrs: { type: "button" } });
    editBtn.addEventListener("click", () => {
      closeModal();
      startEditPatient(p.id);
    });

    createModalShell("Detail Rekam Pasien", body, [closeBtn, editBtn], false);
  }

  function openDeleteModal(id) {
    const p = patients.find((item) => item.id === id);
    if (!p) return;

    const body = createEl("p", {
      text: `Apakah Anda yakin ingin menghapus data pasien ${p.nama} (${p.noRm})? Tindakan ini tidak dapat dibatalkan.`
    });

    const cancelBtn = createEl("button", { className: "btn btn-outline btn-sm", text: "Batal", attrs: { type: "button" } });
    cancelBtn.addEventListener("click", closeModal);

    const confirmBtn = createEl("button", { className: "btn btn-danger btn-sm", text: "Ya, Hapus", attrs: { type: "button" } });
    confirmBtn.addEventListener("click", () => {
      patients = patients.filter((item) => item.id !== id);
      if (editingId === id) resetFormState();
      savePatients();
      closeModal();
      renderAll();
      showToast("Data Dihapus", `Pasien ${p.nama} telah dihapus dari daftar.`, "warning");
    });

    createModalShell("Hapus Data Pasien", body, [cancelBtn, confirmBtn], true);
  }

  function openResetDemoModal() {
    const body = createEl("p", {
      text: "Daftar pasien saat ini akan dikembalikan ke 6 data contoh awal. Lanjutkan?"
    });

    const cancelBtn = createEl("button", { className: "btn btn-outline btn-sm", text: "Batal", attrs: { type: "button" } });
    cancelBtn.addEventListener("click", closeModal);

    const confirmBtn = createEl("button", { className: "btn btn-primary btn-sm", text: "Reset Data", attrs: { type: "button" } });
    confirmBtn.addEventListener("click", () => {
      patients = createSeedData();
      savePatients();
      resetFormState();
      clearAllFilters();
      closeModal();
      renderAll();
      showToast("Data Direset", "Data contoh pasien berhasil dipulihkan.", "success");
    });

    createModalShell("Reset Data Contoh", body, [cancelBtn, confirmBtn], true);
  }

  /* -------------------- Ekspor CSV -------------------- */
  function exportPatientsToCsv() {
    const list = getFilteredAndSortedPatients();
    if (list.length === 0) {
      showToast("Tidak Ada Data", "Tidak ada data pasien yang dapat diekspor.", "warning");
      return;
    }

    const headers = [
      "No RM", "Nama", "NIK", "Tanggal Lahir", "Usia", "Jenis Kelamin",
      "Telepon", "Golongan Darah", "Alamat", "Poli", "Jenis Layanan",
      "Ruang/Kamar", "Triase IGD", "Nama Wali", "Status", "Tanggal Daftar",
      "Keluhan", "Alergi"
    ];

    const escapeCsv = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = list.map((p) => [
      p.noRm, p.nama, `'${p.nik}`, p.tglLahir, calculateAge(p.tglLahir), p.jenisKelamin,
      p.telepon, p.goldar, p.alamat, p.poli, p.layanan,
      p.ruangKamar, p.tingkatDarurat, p.namaWali, p.status, p.tglDaftar,
      p.keluhan, (p.alergi || []).join("; ")
    ].map(escapeCsv).join(","));

    const csvContent = "\uFEFF" + [headers.map(escapeCsv).join(","), ...rows].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `data-pasien-${todayISO(0)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    showToast("Ekspor Berhasil", `${list.length} data pasien disimpan sebagai file CSV.`, "success");
  }

  function clearAllFilters() {
    el.searchInput.value = "";
    el.filterPoli.value = "";
    el.filterLayanan.value = "";
    el.filterStatus.value = "";
    el.sortSelect.value = "newest";
    quickFilterStatus = "";
    renderSidebarQuickFilters();
    renderPatientTable();
  }

  /* -------------------- Render Keseluruhan -------------------- */
  function renderAll() {
    renderStats();
    renderPoliChart();
    renderStatusBreakdown();
    renderRecentPatients();
    renderSidebarQuickFilters();
    renderPatientTable();
    if (!editingId) {
      el.formRmPreview.textContent = `No. RM: ${generateRmNumber()}`;
    }
  }

  /* -------------------- Event Listeners Global -------------------- */
  function bindEvents() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchSection(btn.dataset.section));
    });

    document.querySelector("[data-nav='dashboard']").addEventListener("click", (e) => {
      e.preventDefault();
      switchSection("dashboard");
    });

    el.menuToggleBtn.addEventListener("click", openMobileSidebar);
    el.sidebarCloseBtn.addEventListener("click", closeMobileSidebar);
    el.sidebarBackdrop.addEventListener("click", closeMobileSidebar);

    el.themeToggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    const goToNewForm = () => {
      resetFormState();
      switchSection("formulir");
    };

    el.topbarAddBtn.addEventListener("click", goToNewForm);
    el.heroAddBtn.addEventListener("click", goToNewForm);
    el.emptyActionBtn.addEventListener("click", goToNewForm);

    el.heroViewBtn.addEventListener("click", () => switchSection("data-pasien"));
    el.viewAllRecentBtn.addEventListener("click", () => switchSection("data-pasien"));

    el.cancelEditBtn.addEventListener("click", () => {
      resetFormState();
      switchSection("data-pasien");
    });

    el.searchInput.addEventListener("input", renderPatientTable);
    el.filterPoli.addEventListener("change", renderPatientTable);
    el.filterLayanan.addEventListener("change", renderPatientTable);
    el.filterStatus.addEventListener("change", () => {
      quickFilterStatus = el.filterStatus.value;
      renderSidebarQuickFilters();
      renderPatientTable();
    });
    el.sortSelect.addEventListener("change", renderPatientTable);
    el.clearFiltersBtn.addEventListener("click", clearAllFilters);

    el.exportCsvBtn.addEventListener("click", exportPatientsToCsv);
    el.resetDemoBtn.addEventListener("click", openResetDemoModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        closeMobileSidebar();
      }
    });
  }

  /* -------------------- Inisialisasi -------------------- */
  function init() {
    initTheme();
    updateClockAndGreeting();
    setInterval(updateClockAndGreeting, 30000);

    initTableFilters();
    buildPatientForm();
    bindEvents();
    renderAll();
  }

  init();
})();
