/* =========================================================
   LOGIKA INTERAKTIF PETA KONSEP BAKTERI (KELAS X SMA)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initFloatingBackground();
  initTabs();
  initScaleAndEndospore();
  initCellAnatomy();
  initClassificationLab();
  initReproductionLab();
  initPreventionAndQuiz();
});

/* 1. PARTIKEL MIKROORGANISME MELAYANG DI LATAR */
function initFloatingBackground() {
  const container = document.getElementById('floating-particles');
  if (!container) return;
  for (let i = 0; i < 14; i++) {
    const el = document.createElement('div');
    el.className = 'bg-microbe';
    const isRod = i % 2 === 0;
    el.style.width = isRod ? `${26 + (i % 4) * 8}px` : '16px';
    el.style.height = '16px';
    el.style.left = `${(i * 7.3) % 95}%`;
    el.style.top = `${(i * 11.7) % 92}%`;
    el.style.animationDuration = `${9 + (i % 6) * 2}s`;
    el.style.animationDelay = `${-i}s`;
    container.appendChild(el);
  }
}

/* 2. NAVIGASI TAB */
function initTabs() {
  const buttons = document.querySelectorAll('.nav-btn');
  const panels = document.querySelectorAll('.tab-panel');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.target);
      if (target) target.classList.add('active');
    });
  });
}

/* 3. PENGGARIS SKALA & SIMULASI ENDOSPORA */
function initScaleAndEndospore() {
  const slider = document.getElementById('bacteriaSizeSlider');
  const label = document.getElementById('scaleLabel');
  const bact = document.getElementById('dynamicBacterium');

  slider.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    label.textContent = `Ukuran Bakteri: ${val.toFixed(1)} μm`;
    bact.style.width = `${12 + val * 14}px`;
    bact.style.height = `${8 + val * 3.5}px`;
  });

  const endosporeBtn = document.getElementById('toggleEndosporeBtn');
  const traitsGrid = document.getElementById('traitsGrid');
  const statusBanner = document.getElementById('endosporeStatusBanner');
  let extremeActive = false;

  endosporeBtn.addEventListener('click', () => {
    extremeActive = !extremeActive;
    traitsGrid.classList.toggle('extreme-mode', extremeActive);
    if (extremeActive) {
      endosporeBtn.textContent = '❄️ Kembalikan ke Kondisi Normal';
      statusBanner.className = 'status-banner extreme-env';
      statusBanner.innerHTML =
        '🔥 <strong>LINGKUNGAN EKSTREM (Panas Tinggi / Kekeringan / Zat Kimia):</strong> Aktivitas metabolisme terhenti, bakteri membentuk <strong>ENDOSPORA</strong> pelindung untuk bertahan hidup!';
    } else {
      endosporeBtn.textContent = '🔥 Uji Lingkungan Ekstrem (Aktifkan Endospora)';
      statusBanner.className = 'status-banner normal-env';
      statusBanner.innerHTML =
        '🌡️ <strong>Kondisi Lingkungan Normal (25°C – 37°C):</strong> Bakteri dalam fase vegetatif aktif bermetabolisme dan membelah diri.';
    }
  });
}

/* 4. INSPEKTOR ANATOMI SEL BAKTERI */
function initCellAnatomy() {
  const partsData = {
    kapsul: {
      layer: 'Lapisan Terluar',
      title: 'Kapsul',
      func: 'Melindungi sel bakteri dari kekeringan, zat kimia, dan fagositosis (serangan sel darah putih inang).',
      extra: 'Tersusun atas lapisan lendir polisakarida atau polipeptida yang juga membantu perlekatan.'
    },
    dinding: {
      layer: 'Pelindung Struktural',
      title: 'Dinding Sel',
      func: 'Memberi bentuk tetap pada sel bakteri dan melindungi sel dari tekanan osmotik (pecah).',
      extra: 'Tersusun atas peptidoglikan (gabungan protein dan gula) yang menjadi dasar pembeda bakteri Gram positif dan Gram negatif.'
    },
    membran: {
      layer: 'Lapisan Dalam Dinding Sel',
      title: 'Membran Plasma',
      func: 'Mengatur keluar masuknya zat (bersifat selektif permeabel) serta tempat berlangsungnya respirasi sel.',
      extra: 'Tersusun atas fosfolipid bilayer dan protein membran.'
    },
    ribosom: {
      layer: 'Sitoplasma',
      title: 'Ribosom',
      func: 'Tempat berlangsungnya sintesis protein untuk pertumbuhan dan metabolisme sel.',
      extra: 'Bakteri memiliki ribosom tipe 70S yang tersebar bebas di dalam sitoplasma.'
    },
    nukleoid: {
      layer: 'Pusat Kendali Genetik',
      title: 'Nukleoid (DNA)',
      func: 'Pengendali seluruh aktivitas sel dan pembawa informasi genetik.',
      extra: 'Berupa DNA sirkuler untai ganda yang tidak dibungkus membran inti (ciri khas sel prokariotik).'
    },
    pili: {
      layer: 'Alat Tambahan Permukaan',
      title: 'Pili (Fimbriae)',
      func: 'Alat perlekatan pada substrat atau sel inang, serta jembatan transfer DNA saat konjugasi (pilus seks).',
      extra: 'Berbentuk rambut-rambut halus yang lebih pendek dan kaku dibandingkan flagelum.'
    },
    flagelum: {
      layer: 'Alat Gerak',
      title: 'Flagelum',
      func: 'Alat pergerakan (motilitas) sel bakteri menuju nutrisi atau menjauhi racun.',
      extra: 'Tersusun dari protein flagelin yang berputar seperti baling-baling.'
    }
  };

  const partButtons = document.querySelectorAll('.part-btn');
  const svgParts = document.querySelectorAll('.svg-part');

  function selectPart(key) {
    const info = partsData[key];
    if (!info) return;

    partButtons.forEach((b) => b.classList.toggle('active', b.dataset.part === key));
    svgParts.forEach((s) => s.classList.toggle('highlighted', s.dataset.part === key));

    document.getElementById('detailLayer').textContent = info.layer;
    document.getElementById('detailTitle').textContent = info.title;
    document.getElementById('detailFunc').innerHTML = `<strong>Fungsi Utama:</strong> ${info.func}`;
    document.getElementById('detailExtra').textContent = info.extra;
  }

  partButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectPart(btn.dataset.part));
  });

  svgParts.forEach((el) => {
    el.addEventListener('click', () => selectPart(el.dataset.part));
  });
}

/* 5. LABORATORIUM KLASIFIKASI BAKTERI */
function initClassificationLab() {
  // Bentuk
  const shapeViewport = document.getElementById('shapeViewport');
  const shapeCaption = document.getElementById('shapeCaption');
  const shapeButtons = document.querySelectorAll('#shapeSelector .chip-btn');

  const shapeInfo = {
    kokus: {
      cls: 'morph-coccus',
      count: 6,
      text: '<strong>Kokus (Bulat):</strong> Berbentuk bulat seperti bola; dapat hidup sendiri (monokokus), berpasangan (diplokokus), rantai (streptokokus), atau bergerombol (stafilokokus).'
    },
    basil: {
      cls: 'morph-bacillus',
      count: 4,
      text: '<strong>Basil (Batang):</strong> Berbentuk silinder atau batang (contoh: <em>Escherichia coli</em> dan <em>Bacillus anthracis</em>).'
    },
    spirilum: {
      cls: 'morph-spirillum',
      count: 3,
      text: '<strong>Spirilum (Spiral):</strong> Berbentuk lengkung atau spiral bergelombang (contoh: <em>Treponema pallidum</em>).'
    }
  };

  function renderShape(type) {
    const data = shapeInfo[type];
    shapeViewport.innerHTML = '';
    for (let i = 0; i < data.count; i++) {
      const cell = document.createElement('div');
      cell.className = data.cls;
      shapeViewport.appendChild(cell);
    }
    shapeCaption.innerHTML = data.text;
    shapeButtons.forEach((b) => b.classList.toggle('active', b.dataset.shape === type));
  }

  shapeButtons.forEach((btn) => {
    btn.addEventListener('click', () => renderShape(btn.dataset.shape));
  });
  renderShape('kokus');

  // Pewarnaan Gram
  const gramButtons = document.querySelectorAll('#gramSelector .chip-btn');
  const gramCells = document.getElementById('gramCells');
  const peptidoFill = document.getElementById('peptidoFill');
  const gramCaption = document.getElementById('gramCaption');

  gramButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.gram;
      gramButtons.forEach((b) => b.classList.toggle('active', b.dataset.gram === type));
      if (type === 'positif') {
        gramCells.className = 'gram-cells gram-purple';
        peptidoFill.style.width = '85%';
        peptidoFill.style.background = '#6d28d9';
        peptidoFill.textContent = 'Peptidoglikan Tebal';
        gramCaption.innerHTML =
          '<strong>Gram Positif (Warna Ungu):</strong> Dinding sel memiliki lapisan peptidoglikan tebal sehingga menyerap kuat pewarna kristal violet.';
      } else {
        gramCells.className = 'gram-cells gram-pink';
        peptidoFill.style.width = '28%';
        peptidoFill.style.background = '#e11d48';
        peptidoFill.textContent = 'Tipis';
        gramCaption.innerHTML =
          '<strong>Gram Negatif (Warna Merah Muda):</strong> Lapisan peptidoglikan tipis dengan membran luar lipid, sehingga berwarna merah muda setelah pewarnaan safranin.';
      }
    });
  });

  // Kebutuhan Oksigen
  const o2Buttons = document.querySelectorAll('#oxygenSelector .chip-btn');
  const tubeColonies = document.getElementById('tubeColonies');
  const oxygenCaption = document.getElementById('oxygenCaption');

  o2Buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.o2;
      o2Buttons.forEach((b) => b.classList.toggle('active', b.dataset.o2 === mode));
      if (mode === 'aerob') {
        tubeColonies.className = 'tube-colonies top-zone';
        oxygenCaption.innerHTML =
          '<strong>Aerob (Memerlukan O₂):</strong> Bakteri berkumpul di bagian atas tabung yang kaya oksigen untuk respirasi.';
      } else {
        tubeColonies.className = 'tube-colonies bottom-zone';
        oxygenCaption.innerHTML =
          '<strong>Anaerob (Tidak Memerlukan O₂):</strong> Bakteri tumbuh di dasar tabung yang minim atau bebas oksigen.';
      }
    });
  });
}

/* 6. SIMULATOR REPRODUKSI */
function initReproductionLab() {
  const divideBtn = document.getElementById('divideBtn');
  const resetBtn = document.getElementById('resetBinaryBtn');
  const binaryDish = document.getElementById('binaryDish');
  const binaryCounter = document.getElementById('binaryCounter');

  let gen = 0;
  let cells = 1;

  function renderBinary() {
    binaryCounter.textContent = `Generasi ${gen} • ${cells} Sel`;
    binaryDish.innerHTML = '';
    const displayLimit = Math.min(cells, 64);
    for (let i = 0; i < displayLimit; i++) {
      const clone = document.createElement('div');
      clone.className = 'bact-clone';
      binaryDish.appendChild(clone);
    }
  }

  divideBtn.addEventListener('click', () => {
    if (gen >= 6) {
      binaryCounter.textContent = `Generasi 6 • 64 Sel (Kapasitas Cawan Maksimal)`;
      return;
    }
    gen++;
    cells = Math.pow(2, gen);
    renderBinary();
  });

  resetBtn.addEventListener('click', () => {
    gen = 0;
    cells = 1;
    renderBinary();
  });

  // Konjugasi
  const conjBtn = document.getElementById('conjugateBtn');
  const packet = document.getElementById('plasmidPacket');
  const recipient = document.getElementById('recipientCell');
  const conjStatus = document.getElementById('conjStatus');

  conjBtn.addEventListener('click', () => {
    packet.classList.remove('moving');
    recipient.classList.remove('transferred');
    void packet.offsetWidth;
    conjStatus.textContent = 'Mentransfer Plasmid via Jembatan Sitoplasma...';
    packet.classList.add('moving');

    setTimeout(() => {
      recipient.classList.add('transferred');
      conjStatus.textContent = 'Berhasil! Variasi Genetik Baru Terbentuk';
    }, 1100);
  });
}

/* 7. PENCEGAHAN & KUIS INTERAKTIF */
function initPreventionAndQuiz() {
  const checks = document.querySelectorAll('.prev-check');
  const scoreEl = document.getElementById('sterileScore');
  const feedbackEl = document.getElementById('sterileFeedback');

  checks.forEach((chk) => {
    chk.addEventListener('change', () => {
      let total = 0;
      checks.forEach((c) => {
        if (c.checked) total += parseInt(c.value, 10);
      });
      scoreEl.textContent = `${total}%`;
      if (total === 100) {
        scoreEl.style.background = '#16a34a';
        feedbackEl.textContent = 'Sempurna! Semua langkah sanitasi, vaksinasi, dan pengendalian diterapkan.';
      } else if (total >= 60) {
        scoreEl.style.background = '#0284c7';
        feedbackEl.textContent = 'Bagus! Risiko infeksi bakteri patogen sudah jauh berkurang.';
      } else {
        scoreEl.style.background = '#ea580c';
        feedbackEl.textContent = 'Centang lebih banyak langkah pencegahan untuk perlindungan maksimal.';
      }
    });
  });

  const questions = [
    {
      q: '1. Mengapa bakteri digolongkan sebagai organisme prokariotik?',
      opts: [
        'Memiliki banyak sel yang berkoloni',
        'Tidak memiliki membran inti sel',
        'Dinding selnya tersusun dari selulosa',
        'Hanya dapat hidup di lingkungan beroksigen'
      ],
      ans: 1,
      exp: 'Prokariotik berarti sel tidak memiliki membran inti sehingga DNA berada di wilayah nukleoid.'
    },
    {
      q: '2. Bagian struktur sel bakteri yang berfungsi sebagai tempat sintesis protein adalah...',
      opts: ['Kapsul', 'Flagelum', 'Ribosom', 'Pili'],
      ans: 2,
      exp: 'Ribosom berfungsi sebagai tempat terjadinya sintesis protein di dalam sitoplasma.'
    },
    {
      q: '3. Bakteri Gram positif berwarna ungu setelah pewarnaan Gram karena...',
      opts: [
        'Memiliki lapisan peptidoglikan yang tebal',
        'Tidak memiliki dinding sel',
        'Berbentuk spiral memanjang',
        'Hidup secara anaerob obligat'
      ],
      ans: 0,
      exp: 'Peptidoglikan yang tebal pada bakteri Gram positif menahan zat warna kristal violet (ungu).'
    },
    {
      q: '4. Cara reproduksi bakteri yang meningkatkan variasi genetik melalui jembatan sitoplasma disebut...',
      opts: ['Pembelahan biner', 'Fragmentasi', 'Konjugasi', 'Pembentukan endospora'],
      ans: 2,
      exp: 'Konjugasi adalah transfer materi genetik secara langsung melalui jembatan sitoplasma antara dua bakteri.'
    },
    {
      q: '5. Bakteri yang berperan mengikat nitrogen bebas (fiksasi nitrogen) untuk menyuburkan tanah adalah...',
      opts: ['Vibrio cholerae', 'Rhizobium', 'Clostridium botulinum', 'Mycobacterium tuberculosis'],
      ans: 1,
      exp: 'Rhizobium bersimbiosis dengan akar tanaman polong-polongan untuk mengikat nitrogen dari udara.'
    }
  ];

  const quizContainer = document.getElementById('quizContainer');
  const scoreBadge = document.getElementById('quizScoreBadge');
  let score = 0;

  questions.forEach((item, qIdx) => {
    const card = document.createElement('div');
    card.className = 'q-card';

    const title = document.createElement('p');
    title.className = 'q-title';
    title.textContent = item.q;
    card.appendChild(title);

    const optsGrid = document.createElement('div');
    optsGrid.className = 'q-options';

    const explain = document.createElement('p');
    explain.className = 'q-explain';
    explain.textContent = `💡 Pembahasan: ${item.exp}`;

    let answered = false;
    item.opts.forEach((optText, oIdx) => {
      const btn = document.createElement('button');
      btn.className = 'opt-btn';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        if (oIdx === item.ans) {
          btn.classList.add('correct');
          score++;
          scoreBadge.textContent = `Skor: ${score} / ${questions.length}`;
        } else {
          btn.classList.add('wrong');
          optsGrid.children[item.ans].classList.add('correct');
        }
        explain.style.display = 'block';
      });
      optsGrid.appendChild(btn);
    });

    card.appendChild(optsGrid);
    card.appendChild(explain);
    quizContainer.appendChild(card);
  });
}
