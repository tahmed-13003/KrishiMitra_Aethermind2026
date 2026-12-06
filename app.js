// Pure Client-Side Multi-Role UI Controller for KrishiMitra Round 1 Static Frontend Mockup

let currentLang = localStorage.getItem('km_lang') || 'bn';
let selectedLoginRole = 'farmer';
let activeRole = localStorage.getItem('km_active_role') || null;

let currentFarmerTab = 'dashboard';
let currentBizTab = 'overview';
let currentOfficerTab = 'overview';

let currentCropPreset = 'Rice___Blast';
let currentCropApiResult = null;
let isCustomPhotoPreview = false;
let currentSoilKey = 'silty';
let currentPondId = 'pond1';
let isPondCrisis = false;
let manualPondOverride = null;
let farmerAerators = { unit1: true, unit2: false };

let listings = [...window.KM_MOCK_DATA.initialListings];
let supplyContracts = [...window.KM_MOCK_DATA.initialSupplyContracts];
let shopReservations = [];
let hatcheryFleet = window.KM_MOCK_DATA.hatcheryFleet.map((p) => ({ ...p }));
let officerFarmers = window.KM_MOCK_DATA.officerFarmers.map((f) => ({ ...f }));
let activeInspectFarmerId = null;
let customBroadcastText = null;
let chatHistory = [];

// ======================== INIT ========================
document.addEventListener('DOMContentLoaded', () => {
  initChatHistory();
  selectLoginRole(activeRole || 'farmer');
  applyLanguage(currentLang);

  if (activeRole && window.KM_MOCK_DATA.roles[activeRole]) {
    enterRolePortal(activeRole, false);
  } else {
    showAuthScreen();
  }
  lucide.createIcons();
});

// ======================== AUTH & ROLE SWITCHING ========================
function selectLoginRole(roleKey) {
  selectedLoginRole = roleKey;
  const roleData = window.KM_MOCK_DATA.roles[roleKey];
  if (!roleData) return;

  document.querySelectorAll('.role-card').forEach((card) => {
    card.className = 'role-card cursor-pointer bg-white dark:bg-loam-900 p-5 rounded-2xl border border-peach-300 dark:border-loam-700 hover:border-paddy-800 dark:hover:border-mint-300/60 shadow-sm flex flex-col justify-between gap-4 transition';
  });
  const activeCard = document.getElementById('role-card-' + roleKey);
  if (activeCard) {
    activeCard.className = 'role-card cursor-pointer bg-white dark:bg-loam-900 p-5 rounded-2xl border-2 border-paddy-900 dark:border-mint-300 shadow-md flex flex-col justify-between gap-4 transition';
  }

  document.getElementById('auth-credential').value = roleData.defaultCredential;
  document.getElementById('auth-pin').value = roleData.defaultPin;
}

function handleAuthSubmit(event) {
  event.preventDefault();
  enterRolePortal(selectedLoginRole, true);
}

function quickDemoLogin(roleKey) {
  selectLoginRole(roleKey);
  enterRolePortal(roleKey, true);
}

function showAuthScreen() {
  document.getElementById('auth-screen').classList.remove('hidden');
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('role-nav-bar').classList.add('hidden');
  const userArea = document.getElementById('header-user-area');
  userArea.classList.add('hidden');
  userArea.classList.remove('flex');
  document.getElementById('header-role-badge').classList.add('hidden');
  document.getElementById('mobile-farmer-nav').classList.add('hidden');
}

function logoutToAuth() {
  activeRole = null;
  localStorage.removeItem('km_active_role');
  showAuthScreen();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function enterRolePortal(roleKey, toast = true) {
  activeRole = roleKey;
  localStorage.setItem('km_active_role', roleKey);
  const roleInfo = window.KM_MOCK_DATA.roles[roleKey];
  const dict = window.KM_TRANSLATIONS[currentLang];

  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');
  document.getElementById('role-nav-bar').classList.remove('hidden');

  const userArea = document.getElementById('header-user-area');
  userArea.classList.remove('hidden');
  userArea.classList.add('flex');

  const avatarImg = document.getElementById('header-avatar-img');
  const avatarText = document.getElementById('header-avatar');
  if (roleKey === 'farmer') {
    avatarImg.classList.remove('hidden');
    avatarText.classList.add('hidden');
  } else {
    avatarImg.classList.add('hidden');
    avatarText.classList.remove('hidden');
    avatarText.textContent = roleInfo.initials[currentLang];
  }

  document.getElementById('header-user-name').textContent = roleInfo.name[currentLang];
  document.getElementById('header-user-id').textContent = roleInfo.memberId[currentLang];

  const badgeMap = { farmer: dict.badgeFarmer, biz: dict.badgeBiz, officer: dict.badgeOfficer };
  const roleBadge = document.getElementById('header-role-badge');
  roleBadge.textContent = badgeMap[roleKey];
  roleBadge.classList.remove('hidden');

  ['nav-farmer', 'nav-biz', 'nav-officer'].forEach((id) => document.getElementById(id).classList.add('hidden'));
  ['portal-farmer', 'portal-biz', 'portal-officer'].forEach((id) => document.getElementById(id).classList.add('hidden'));
  document.getElementById('mobile-farmer-nav').classList.add('hidden');

  if (roleKey === 'farmer') {
    document.getElementById('nav-farmer').classList.remove('hidden');
    document.getElementById('portal-farmer').classList.remove('hidden');
    document.getElementById('mobile-farmer-nav').classList.remove('hidden');
    switchFarmerTab(currentFarmerTab);
    selectCropPreset(currentCropPreset, false);
    renderCommunityFeed();
    renderSoilVisualCards();
    updateSoilCalculator();
    updatePondView();
    renderMarketPrices();
    renderMarketForecast();
    renderListings();
    renderBotQuickChips();
    renderBotChat();
  } else if (roleKey === 'biz') {
    document.getElementById('nav-biz').classList.remove('hidden');
    document.getElementById('portal-biz').classList.remove('hidden');
    switchBizTab(currentBizTab);
    renderBizPortal();
  } else if (roleKey === 'officer') {
    document.getElementById('nav-officer').classList.remove('hidden');
    document.getElementById('portal-officer').classList.remove('hidden');
    switchOfficerTab(currentOfficerTab);
    renderOfficerPortal();
  }

  if (toast) {
    showToast(`${roleInfo.name[currentLang]} (${badgeMap[roleKey]})`);
  }
  lucide.createIcons();
}

// ======================== THEME & LANGUAGE ========================
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.classList.toggle('dark');
  localStorage.setItem('km_theme', isDark ? 'dark' : 'light');
  renderPondChart();
  renderMarketPrices();
  renderMarketForecast();
  lucide.createIcons();
}

function toggleLanguage() {
  currentLang = currentLang === 'bn' ? 'en' : 'bn';
  localStorage.setItem('km_lang', currentLang);
  applyLanguage(currentLang);
}

function applyLanguage(lang) {
  const dict = window.KM_TRANSLATIONS[lang];
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });

  if (customBroadcastText) {
    document.getElementById('global-advisory-text').textContent = customBroadcastText;
  }

  if (activeRole) {
    const roleInfo = window.KM_MOCK_DATA.roles[activeRole];
    const badgeMap = { farmer: dict.badgeFarmer, biz: dict.badgeBiz, officer: dict.badgeOfficer };
    document.getElementById('header-avatar').textContent = roleInfo.initials[lang];
    document.getElementById('header-user-name').textContent = roleInfo.name[lang];
    document.getElementById('header-user-id').textContent = roleInfo.memberId[lang];
    document.getElementById('header-role-badge').textContent = badgeMap[activeRole];
  }

  if (currentCropApiResult) {
    renderCropDetails(currentCropApiResult);
  } else {
    selectCropPreset(currentCropPreset, false);
  }
  renderCommunityFeed();
  renderSoilVisualCards();
  updateSoilCalculator();
  updatePondView();
  renderMarketPrices();
  renderMarketForecast();
  renderListings();
  renderBotQuickChips();
  renderBotChat();
  renderBizPortal();
  renderOfficerPortal();
  lucide.createIcons();
}

// ======================== FARMER NAVIGATION ========================
function switchFarmerTab(tabId) {
  currentFarmerTab = tabId;
  document.querySelectorAll('.ftab-content').forEach((el) => el.classList.add('hidden'));
  const target = document.getElementById('tab-' + tabId);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.ftab-btn').forEach((btn) => {
    btn.className = 'ftab-btn px-3.5 py-2 rounded-xl text-stone-700 dark:text-slate-300 hover:bg-peach-100 dark:hover:bg-loam-800 flex items-center gap-1.5 whitespace-nowrap';
  });
  const activeBtn = document.getElementById('btn-' + tabId);
  if (activeBtn) {
    activeBtn.className = 'ftab-btn px-3.5 py-2 rounded-xl bg-paddy-900 dark:bg-mint-300 text-white dark:text-mint-950 shadow-sm flex items-center gap-1.5 whitespace-nowrap';
  }

  document.querySelectorAll('.mtab-btn').forEach((btn) => {
    btn.className = 'mtab-btn flex flex-col items-center py-1 rounded-lg text-stone-500 dark:text-slate-400';
  });
  const activeMobile = document.getElementById('mbtn-' + tabId);
  if (activeMobile) {
    activeMobile.className = 'mtab-btn flex flex-col items-center py-1 rounded-lg text-paddy-900 dark:text-mint-300 bg-peach-100 dark:bg-mint-300/15';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ======================== FARMER: CROP DOCTOR ========================
async function selectCropPreset(presetKey, animate = true) {
  if (!window.KM_MOCK_DATA.cropPresets[presetKey]) presetKey = 'Rice___Blast';
  currentCropPreset = presetKey;
  isCustomPhotoPreview = false;
  document.getElementById('crop-custom-note').classList.add('hidden');
  document.getElementById('crop-ai-badge').classList.remove('hidden');

  document.querySelectorAll('.crop-preset-btn').forEach((b) => {
    b.className = 'crop-preset-btn px-2.5 py-1 rounded-lg text-[11px] font-bold bg-peach-100 dark:bg-loam-800 text-stone-700 dark:text-slate-300';
  });
  const active = document.getElementById('crop-preset-' + presetKey);
  if (active) {
    active.className = 'crop-preset-btn px-2.5 py-1 rounded-lg text-[11px] font-bold bg-paddy-900 dark:bg-mint-300 text-white dark:text-mint-950';
  }

  const preset = window.KM_MOCK_DATA.cropPresets[presetKey];
  document.getElementById('crop-preview-img').src = preset.image;
  const grabcut = Boolean(document.getElementById('crop-grabcut-toggle')?.checked);

  const invokeRender = async () => {
    currentCropApiResult = await window.KM_ADAPTER.detectCropDisease(null, { grabcut, presetKey });
    renderCropDetails(currentCropApiResult);
  };

  if (animate) {
    runCropScanAnimation(invokeRender);
  } else {
    await invokeRender();
  }
}

function handleCropUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const objUrl = URL.createObjectURL(file);
  isCustomPhotoPreview = true;
  document.getElementById('crop-preview-img').src = objUrl;
  const dImg = document.getElementById('dash-crop-img');
  if (dImg) dImg.src = objUrl;
  document.getElementById('crop-ai-badge').classList.add('hidden');
  document.getElementById('crop-custom-note').classList.remove('hidden');

  const grabcut = Boolean(document.getElementById('crop-grabcut-toggle')?.checked);
  runCropScanAnimation(async () => {
    try {
      currentCropApiResult = await window.KM_ADAPTER.detectCropDisease(file, { grabcut, presetKey: currentCropPreset });
    } catch {
      currentCropApiResult = await window.KM_ADAPTER.detectCropDisease(null, { grabcut, presetKey: currentCropPreset });
    }
    renderCropDetails(currentCropApiResult);
    showToast(currentLang === 'bn' ? 'ছবির UI প্রিভিউ সম্পন্ন হয়েছে' : 'Leaf image evaluated via adapter interface');
  });
}

function runCropScanAnimation(callback) {
  const overlay = document.getElementById('crop-scan-overlay');
  overlay.classList.remove('hidden');
  setTimeout(async () => {
    overlay.classList.add('hidden');
    await callback();
  }, 750);
}

function renderCropDetails(apiResult) {
  if (!apiResult) return;
  const preset = window.KM_MOCK_DATA.cropPresets[currentCropPreset] || window.KM_MOCK_DATA.cropPresets['Rice___Blast'];
  const diag = apiResult.diagnosis || {};
  const confNum = Number(apiResult.confidence || 0);
  const certainty = apiResult.certainty_level || 'definitive';

  const statusColor =
    certainty === 'uncertain'
      ? 'amber'
      : String(diag.severity || '').includes('Healthy') || String(diag.severity || '').includes('সুস্থ')
      ? 'emerald'
      : 'red';

  const badge = document.getElementById('crop-status-badge');
  const colorMap = {
    red: 'bg-rose-600 text-white',
    amber: 'bg-amber-500 text-stone-950',
    emerald: 'bg-paddy-800 text-white'
  };
  badge.className = `absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full shadow ${colorMap[statusColor]}`;
  badge.textContent = diag.severity || preset.lesionLabel[currentLang];

  // Certainty badge matching FastAPI certainty_level
  const certPill = document.getElementById('crop-certainty-pill');
  if (certPill) {
    const certEnMap = {
      definitive: 'Definitive Identification (>80%)',
      likely: 'Likely Disease (50–80%)',
      uncertain: 'Uncertain (<50%) — Consult Agri Officer'
    };
    const certCls =
      certainty === 'uncertain'
        ? 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-200 border border-rose-300 dark:border-rose-700 animate-pulse'
        : certainty === 'likely'
        ? 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-200 border border-amber-300'
        : 'bg-[#e9f7f0] dark:bg-mint-300/15 text-paddy-900 dark:text-mint-300';
    certPill.className = `text-[10px] font-bold px-2.5 py-0.5 rounded-full ${certCls}`;
    certPill.textContent = currentLang === 'bn' ? apiResult.certainty_message_bn : certEnMap[certainty];
  }

  const diseaseName = currentLang === 'bn' ? (diag.name_bn || apiResult.disease_key) : (diag.name_en || apiResult.disease_key);
  const confDisplay = `${confNum.toFixed(1)}%`;

  document.getElementById('crop-lesion-label').textContent = preset.lesionLabel[currentLang];
  document.getElementById('crop-disease-name').textContent = diseaseName;
  document.getElementById('crop-scientific-name').textContent = `${apiResult.disease_key} • ${preset.scientific}`;
  document.getElementById('crop-desc').textContent = preset.description[currentLang];
  document.getElementById('crop-confidence').textContent = confDisplay;
  document.getElementById('crop-humidity').textContent = preset.humidity[currentLang];
  document.getElementById('crop-temp').textContent = preset.temp[currentLang];
  document.getElementById('crop-severity').textContent = diag.severity || 'Moderate';

  const bar = document.getElementById('crop-severity-bar');
  bar.style.width = preset.severityPct + '%';
  bar.className = `h-full transition-all duration-500 rounded-full ${
    statusColor === 'emerald' ? 'bg-paddy-800 dark:bg-mint-300' : statusColor === 'red' ? 'bg-amber-600' : 'bg-amber-500'
  }`;

  // Top-3 Differential Probabilities
  const top3El = document.getElementById('crop-top3-list');
  if (top3El && Array.isArray(apiResult.top_3_predictions)) {
    top3El.innerHTML = apiResult.top_3_predictions
      .map((p, idx) => {
        const tr = window.KM_MOCK_DATA.cropTreatments[p.disease_key];
        const lbl = currentLang === 'bn' ? (tr?.name_bn || p.disease_key) : (tr?.name_en || p.disease_key);
        return `<div class="p-2 rounded-xl bg-peach-50 dark:bg-loam-800 border border-peach-200 dark:border-loam-700 text-[10px]">
          <div class="flex justify-between items-center gap-1 font-bold">
            <span class="truncate text-stone-800 dark:text-slate-200">${idx + 1}. ${lbl}</span>
            <span class="font-mono text-paddy-900 dark:text-mint-300 shrink-0">${p.confidence}%</span>
          </div>
          <div class="h-1.5 rounded-full bg-peach-200 dark:bg-loam-900 mt-1 overflow-hidden">
            <div class="h-full ${idx === 0 ? 'bg-paddy-900 dark:bg-mint-300' : 'bg-amber-500/80'} rounded-full" style="width:${Math.min(100, p.confidence)}%"></div>
          </div>
        </div>`;
      })
      .join('');
  }

  // Dynamic Organic Remedy
  const orgBox = document.getElementById('crop-organic-box');
  if (orgBox) {
    orgBox.textContent = currentLang === 'bn' ? (diag.organic_bn || preset.organicEn) : (preset.organicEn || diag.organic_bn || '');
  }

  // Highlight Officer escalation button when <50% uncertain
  const escBtn = document.getElementById('crop-escalate-btn');
  if (escBtn) {
    escBtn.className = certainty === 'uncertain'
      ? 'py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold transition ring-2 ring-rose-300 animate-pulse'
      : 'py-2.5 px-3 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 dark:bg-mint-300 dark:hover:bg-teal-200 text-white dark:text-mint-950 text-xs font-extrabold transition';
  }

  // Sync Overview Telemetry Card 1
  if (!isCustomPhotoPreview) {
    const dImg = document.getElementById('dash-crop-img');
    if (dImg) dImg.src = preset.image;
  }
  const dBadge = document.getElementById('dash-crop-badge');
  if (dBadge) dBadge.textContent = diag.severity || preset.lesionLabel[currentLang];
  const dDis = document.getElementById('dash-crop-disease');
  if (dDis) dDis.textContent = diseaseName;
  const dConf = document.getElementById('dash-crop-conf');
  if (dConf) dConf.textContent = confDisplay;
  const dLesion = document.getElementById('dash-crop-lesion');
  if (dLesion) dLesion.textContent = preset.lesionLabel[currentLang];
  const dSevTag = document.getElementById('dash-crop-sev-tag');
  if (dSevTag) dSevTag.textContent = currentLang === 'bn' ? apiResult.certainty_message_bn : (certainty === 'uncertain' ? 'Uncertain (<50%)' : 'Severity Active');
  const dSevBar = document.getElementById('dash-crop-sev-bar');
  if (dSevBar) {
    dSevBar.style.width = preset.severityPct + '%';
    dSevBar.className = bar.className;
  }

  const stepsList = currentLang === 'bn' ? (diag.steps_bn || preset.stepsEn) : (preset.stepsEn || diag.steps_bn || []);
  const dCure = document.getElementById('dash-crop-cure');
  if (dCure && stepsList[0]) {
    dCure.textContent = `${currentLang === 'bn' ? 'করণীয়:' : 'Action:'} ${stepsList[0]}`;
  }

  const rxContainer = document.getElementById('crop-rx-list');
  const stylesOrder = [
    'bg-[#e9f7f0] dark:bg-loam-800 border-emerald-200 dark:border-mint-300/35',
    'bg-peach-50 dark:bg-loam-800 border-peach-300 dark:border-loam-700',
    'bg-[#eef6fb] dark:bg-loam-800 border-sky-200 dark:border-loam-700'
  ];
  rxContainer.innerHTML = stepsList
    .map(
      (stepText, idx) => `<div class="p-3.5 border rounded-xl leading-relaxed flex items-start gap-3 ${stylesOrder[idx % stylesOrder.length]}">
        <span class="w-6 h-6 rounded-full bg-paddy-900 dark:bg-mint-300 text-white dark:text-mint-950 text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
        <div class="flex-1">
          <span class="text-stone-800 dark:text-slate-100 font-medium">${stepText}</span>
        </div>
      </div>`
    )
    .join('');
}

function renderCommunityFeed() {
  const container = document.getElementById('crop-community-feed');
  if (!container) return;
  container.innerHTML = window.KM_MOCK_DATA.communityOutbreaks
    .map((c) => {
      const riskCls =
        c.riskColor === 'red'
          ? 'text-rose-700 dark:text-rose-300 bg-rose-100 dark:bg-rose-950/60'
          : c.riskColor === 'amber'
          ? 'text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/60'
          : 'text-paddy-900 dark:text-mint-300 bg-[#e9f7f0] dark:bg-mint-300/15';
      return `<div class="rounded-2xl border border-peach-300 dark:border-loam-700 bg-peach-50/40 dark:bg-loam-800/60 overflow-hidden flex flex-col justify-between">
        <div class="relative aspect-[16/9] bg-stone-900">
          <img src="${c.image}" alt="${c.title[currentLang]}" class="w-full h-full object-cover">
          <span class="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/90 text-stone-900">${c.cropTag[currentLang]}</span>
          <span class="absolute bottom-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-md bg-black/75 text-emerald-300">${c.confidence[currentLang]}</span>
        </div>
        <div class="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex justify-between items-center text-[10px] text-stone-500 dark:text-slate-400">
              <span>${c.location[currentLang]}</span>
              <span class="font-bold px-1.5 py-0.5 rounded ${riskCls}">${c.riskBadge[currentLang]}</span>
            </div>
            <h4 class="text-sm font-black text-paddy-950 dark:text-white mt-1">${c.title[currentLang]}</h4>
            <div class="text-[10px] italic text-stone-500">${c.scientific}</div>
          </div>
          <p class="text-[11px] bg-white dark:bg-loam-900 p-2.5 rounded-xl border border-peach-200 dark:border-loam-700 text-stone-700 dark:text-slate-300">${c.action[currentLang]}</p>
        </div>
      </div>`;
    })
    .join('');
}

function submitInlineCropBot(event) {
  event.preventDefault();
  const inp = document.getElementById('crop-mini-bot-input');
  const txt = inp.value.trim();
  if (!txt) return;
  inp.value = '';
  switchFarmerTab('bot');
  sendBotMessage(txt);
}

function speakCropPrescription() {
  const res = currentCropApiResult;
  const preset = window.KM_MOCK_DATA.cropPresets[currentCropPreset] || window.KM_MOCK_DATA.cropPresets['Rice___Blast'];
  const title = currentLang === 'bn' ? (res?.diagnosis?.name_bn || preset.diseaseKey) : (res?.diagnosis?.name_en || preset.diseaseKey);
  const steps = currentLang === 'bn' ? (res?.diagnosis?.steps_bn || preset.stepsEn) : (preset.stepsEn || res?.diagnosis?.steps_bn || []);
  const speechText = `${title}. ${steps.join(' ')}`;
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(speechText);
    u.lang = currentLang === 'bn' ? 'bn-BD' : 'en-US';
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
    showToast(currentLang === 'bn' ? '🔊 প্রেসক্রিপশন পড়ে শোনানো হচ্ছে...' : '🔊 Reading prescription aloud...');
  } else {
    showToast(currentLang === 'bn' ? 'এই ব্রাউজারে অডিও সমর্থিত নয়' : 'Audio readout not supported here');
  }
}

function escalateCropToOfficer() {
  const res = currentCropApiResult;
  const preset = window.KM_MOCK_DATA.cropPresets[currentCropPreset] || window.KM_MOCK_DATA.cropPresets['Rice___Blast'];
  const nameBn = res?.diagnosis?.name_bn || preset.diseaseKey;
  const nameEn = res?.diagnosis?.name_en || preset.diseaseKey;
  const conf = res ? `${res.confidence}%` : `${preset.confidenceNum}%`;
  const rahim = officerFarmers.find((f) => f.id === 'F-7823');
  if (rahim) {
    rahim.status = 'pending';
    rahim.risk = preset.statusColor === 'emerald' ? 'low' : 'high';
    rahim.issue = {
      bn: `কৃষক প্রেরিত: ${nameBn} (${conf})`,
      en: `Escalated by Farmer: ${nameEn} (${conf})`
    };
  }
  showToast(currentLang === 'bn' ? 'কেসটি উপজেলা কৃষি কর্মকর্তার তালিকায় পাঠানো হয়েছে!' : 'Case sent to Upazila Agri Officer queue!');
}

function askBotFromCrop() {
  const preset = window.KM_MOCK_DATA.cropPresets[currentCropPreset];
  switchFarmerTab('bot');
  sendBotMessage(preset.botQuestion[currentLang]);
}

// ======================== FARMER: SOIL & DEALER ORDER ========================
function renderSoilVisualCards() {
  const container = document.getElementById('soil-visual-cards');
  if (!container) return;
  container.innerHTML = Object.entries(window.KM_MOCK_DATA.soilProfiles)
    .map(([key, prof]) => {
      const selected = key === currentSoilKey;
      const borderCls = selected
        ? 'border-2 border-paddy-900 dark:border-mint-300 bg-[#e9f7f0] dark:bg-loam-800'
        : 'border border-peach-300 dark:border-loam-700 bg-peach-50/70 dark:bg-loam-800/50 hover:border-paddy-800';
      return `<button type="button" onclick="selectSoilProfile('${key}')" class="text-left p-3 rounded-xl transition flex items-start gap-2.5 ${borderCls}">
        <span class="w-8 h-8 rounded-lg shrink-0 border border-black/15 shadow-inner mt-0.5" style="background:${prof.swatch};"></span>
        <div class="min-w-0">
          <div class="text-[11px] font-extrabold text-paddy-950 dark:text-white truncate">${prof.shortName[currentLang]}</div>
          <div class="text-[10px] text-stone-500 dark:text-slate-400 leading-tight mt-0.5">${prof.clue[currentLang]}</div>
        </div>
      </button>`;
    })
    .join('');
}

function selectSoilProfile(key) {
  currentSoilKey = key;
  renderSoilVisualCards();
  updateSoilCalculator();
}

function handleSoilUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const img = document.getElementById('soil-preview-img');
  if (img) img.src = URL.createObjectURL(file);
  const note = document.getElementById('soil-custom-note');
  if (note) note.classList.remove('hidden');
  showToast(currentLang === 'bn' ? 'মাটির ছবির প্রিভিউ আপডেট হয়েছে' : 'Soil sample photo preview updated');
}

function updateSoilCalculator() {
  const cropKey = document.getElementById('soil-crop-select').value;
  const prevCrop = document.getElementById('soil-prev-crop') ? document.getElementById('soil-prev-crop').value : 'aman';
  const bigha = parseInt(document.getElementById('soil-bigha-slider').value, 10) || 1;
  const soil = window.KM_MOCK_DATA.soilProfiles[currentSoilKey];

  document.getElementById('soil-bigha-val').textContent = bigha;
  document.getElementById('soil-type-badge').textContent = soil.shortName[currentLang];
  document.getElementById('soil-ph-val').textContent = soil.ph.toFixed(1);
  document.getElementById('soil-carbon-val').textContent = soil.carbon[currentLang];

  const carbonBadge = document.getElementById('soil-carbon-badge');
  if (carbonBadge) carbonBadge.textContent = soil.carbon[currentLang];

  const moistPill = document.getElementById('soil-moisture-pill');
  if (moistPill) moistPill.textContent = currentLang === 'bn' ? `আর্দ্রতা: ${soil.moisture}% (পরিমিত)` : `Moisture: ${soil.moisture}%`;

  const phPercent = Math.min(94, Math.max(4, ((soil.ph - 4.5) / 4.0) * 100));
  document.getElementById('soil-ph-marker').style.left = phPercent + '%';

  // Pulse/Jute preceding crop gives modest biological N credit (-2 kg/bigha Urea adjustment)
  const nCredit = prevCrop === 'jute' ? 2 : 0;
  const [u, t, m] = soil.baseNpk[cropKey];
  const totalU = Math.max(8, (u - nCredit) * bigha);
  const totalT = t * bigha;
  const totalM = m * bigha;

  document.getElementById('npk-urea').textContent = totalU;
  document.getElementById('npk-tsp').textContent = totalT;
  document.getElementById('npk-mop').textContent = totalM;

  const gypEl = document.getElementById('npk-gypsum');
  const zincEl = document.getElementById('npk-zinc');
  const vermiEl = document.getElementById('npk-vermi');
  if (gypEl) gypEl.textContent = (soil.microBase.gypsum * bigha).toFixed(0);
  if (zincEl) zincEl.textContent = (soil.microBase.zinc * bigha).toFixed(1);
  if (vermiEl) vermiEl.textContent = (soil.microBase.vermi * bigha).toFixed(0);

  // Render 5-column nutrient bars
  const nBars = document.getElementById('soil-nutrient-bars');
  if (nBars && soil.nutrients) {
    nBars.innerHTML = soil.nutrients
      .map(
        (nut) => `<div class="p-2 rounded-xl bg-peach-50 dark:bg-loam-800 border border-peach-200 dark:border-loam-700 text-center space-y-1">
          <div class="text-[10px] font-bold text-stone-500 dark:text-slate-400">${nut.code}</div>
          <div class="text-[11px] font-black text-stone-900 dark:text-white">${nut.level[currentLang]}</div>
          <div class="h-1.5 rounded-full bg-peach-200 dark:bg-loam-900 overflow-hidden">
            <div class="h-full ${nut.barColor} rounded-full" style="width:${nut.pct}%"></div>
          </div>
        </div>`
      )
      .join('');
  }

  // Sync Dashboard Soil Card
  document.getElementById('dash-soil-badge').textContent = soil.shortName[currentLang];
  document.getElementById('dash-soil-ph').textContent = soil.ph.toFixed(1);
  document.getElementById('dash-soil-carbon').textContent = soil.carbon[currentLang];
  const dMoist = document.getElementById('dash-soil-moisture');
  if (dMoist) dMoist.textContent = soil.moisture + '%';

  const dPhBar = document.getElementById('dash-soil-ph-bar');
  const dCBar = document.getElementById('dash-soil-carbon-bar');
  const dMBar = document.getElementById('dash-soil-moist-bar');
  if (dPhBar) dPhBar.style.width = phPercent + '%';
  if (dCBar) dCBar.style.width = soil.carbonPct + '%';
  if (dMBar) dMBar.style.width = soil.moisture + '%';

  document.getElementById('dash-urea-val').textContent = totalU;
  document.getElementById('dash-tsp-val').textContent = totalT;
  document.getElementById('dash-mop-val').textContent = totalM;

  document.getElementById('soil-total-savings').textContent = `৳${(soil.savingsPerBigha * bigha).toLocaleString()}`;
  document.getElementById('soil-yield-boost').textContent = soil.yieldBoost;
}

function reserveBalancedInputPack() {
  const u = document.getElementById('npk-urea').textContent;
  const t = document.getElementById('npk-tsp').textContent;
  const m = document.getElementById('npk-mop').textContent;
  const estTotal = parseInt(u, 10) * 27 + parseInt(t, 10) * 28 + parseInt(m, 10) * 20;
  const ticketId = `PK-${String(Date.now()).slice(-4)}`;

  shopReservations.unshift({
    id: ticketId,
    shop: "মেসার্স সততা এন্টারপ্রাইজ (DAE)",
    items: { bn: `ইউরিয়া ${u} কেজি, টিএসপি ${t} কেজি, এমওপি ${m} কেজি`, en: `Urea ${u}kg, TSP ${t}kg, MoP ${m}kg` },
    total: `৳${estTotal.toLocaleString()}`
  });

  showToast(
    currentLang === 'bn'
      ? `পিকআপ কোড #${ticketId}: মেসার্স সততা এন্টারপ্রাইজে (৳${estTotal.toLocaleString()}) SMS রিজার্ভ সম্পন্ন!`
      : `Pickup Code #${ticketId}: Balanced NPK reserved at Verified Shop (৳${estTotal.toLocaleString()}) via SMS pass!`
  );
}

// ======================== FARMER: POND MONITOR ========================
function togglePondCrisis() {
  isPondCrisis = !isPondCrisis;
  manualPondOverride = null;
  updatePondView();
}

function toggleManualPondForm() {
  document.getElementById('pond-manual-drawer').classList.toggle('hidden');
}

function applyManualPondReading() {
  const d = parseFloat(document.getElementById('manual-do').value) || 5.4;
  const p = parseFloat(document.getElementById('manual-ph').value) || 7.3;
  const t = parseFloat(document.getElementById('manual-temp').value) || 28.0;
  manualPondOverride = { do: d, ph: p, temp: t };
  isPondCrisis = d < 3.5;
  updatePondView();
  document.getElementById('pond-manual-drawer').classList.add('hidden');
  showToast(currentLang === 'bn' ? 'টেস্ট স্ট্রিপ রিডিং আপডেট হয়েছে' : 'Test-strip reading updated');
}

function toggleFarmerAerator(unitKey) {
  farmerAerators[unitKey] = !farmerAerators[unitKey];
  renderPondAerators();
  showToast(
    farmerAerators[unitKey]
      ? currentLang === 'bn' ? 'এরেটর ইউনিট চালু হয়েছে' : 'Aerator unit turned ON'
      : currentLang === 'bn' ? 'এরেটর ইউনিট বন্ধ হয়েছে' : 'Aerator unit turned OFF'
  );
}

function turnOnAllFarmerAerators() {
  farmerAerators = { unit1: true, unit2: true };
  renderPondAerators();
  showToast(currentLang === 'bn' ? '🚨 জরুরি সব প্যাডেল এরেটর চালু করা হয়েছে!' : '🚨 All paddle aerators switched ON!');
}

function renderPondAerators() {
  const container = document.getElementById('pond-aerator-grid');
  if (!container) return;
  const units = [
    { key: 'unit1', title: { bn: 'ইউনিট ১ (পূর্ব পাড়)', en: 'Unit 1 (East Bank)' }, spec: '১.৫ কি.ও. • অটো-সিঙ্ক' },
    { key: 'unit2', title: { bn: 'ইউনিট ২ (পশ্চিম পাড়)', en: 'Unit 2 (West Bank)' }, spec: '১.৫ কি.ও. • স্ট্যান্ডবাই' }
  ];
  container.innerHTML = units
    .map((u) => {
      const on = farmerAerators[u.key];
      return `<div class="p-3 rounded-xl border ${on ? 'bg-[#e9f7f0] dark:bg-loam-800 border-emerald-200 dark:border-mint-300/40' : 'bg-peach-50 dark:bg-loam-800/60 border-peach-200 dark:border-loam-700'} flex items-center justify-between gap-2">
        <div>
          <strong class="block text-paddy-950 dark:text-white">${u.title[currentLang]}</strong>
          <span class="text-[10px] text-stone-500 dark:text-slate-400">${u.spec}</span>
        </div>
        <button onclick="toggleFarmerAerator('${u.key}')" class="px-3 py-1.5 rounded-lg text-[11px] font-extrabold transition ${
        on
          ? 'bg-paddy-900 dark:bg-mint-300 text-white dark:text-mint-950'
          : 'bg-white dark:bg-loam-900 border border-peach-300 dark:border-loam-700 text-stone-700 dark:text-slate-300'
      }">
          ${on ? (currentLang === 'bn' ? '● চালু (ON)' : '● ON') : (currentLang === 'bn' ? 'অফ (OFF)' : 'OFF')}
        </button>
      </div>`;
    })
    .join('');
}

function updatePondView() {
  currentPondId = document.getElementById('pond-select').value;
  const pond = window.KM_MOCK_DATA.ponds[currentPondId];
  const state = isPondCrisis ? pond.crisis : pond.normal;
  const dict = window.KM_TRANSLATIONS[currentLang];

  const doVal = manualPondOverride ? manualPondOverride.do : state.do;
  const phVal = manualPondOverride ? manualPondOverride.ph : state.ph;
  const tempVal = manualPondOverride ? manualPondOverride.temp : state.temp;
  const nh3Val = state.nh3;

  document.getElementById('pond-title').textContent = pond.title[currentLang];
  document.getElementById('pond-meta').textContent = pond.meta[currentLang];

  document.getElementById('pond-do-val').textContent = doVal.toFixed(1);
  document.getElementById('pond-ph-val').textContent = phVal.toFixed(1);
  document.getElementById('pond-temp-val').textContent = tempVal.toFixed(1);
  document.getElementById('pond-nh3-val').textContent = nh3Val.toFixed(2);

  document.getElementById('dash-do-val').textContent = doVal.toFixed(1) + ' mg/L';
  document.getElementById('dash-ph-val').textContent = phVal.toFixed(1);
  document.getElementById('dash-temp-val').textContent = tempVal.toFixed(1) + '°C';
  document.getElementById('dash-nh3-val').textContent = nh3Val.toFixed(2) + ' ppm';

  // Position multi-color spectrum pins
  const doBar = document.getElementById('pond-do-bar');
  const phBar = document.getElementById('pond-ph-bar');
  const tempBar = document.getElementById('pond-temp-bar');
  const nh3Bar = document.getElementById('pond-nh3-bar');
  if (doBar) doBar.style.left = Math.min(94, Math.max(4, ((doVal - 2) / 6.5) * 100)) + '%';
  if (phBar) phBar.style.left = Math.min(94, Math.max(4, ((phVal - 5.5) / 3.5) * 100)) + '%';
  if (tempBar) tempBar.style.left = Math.min(94, Math.max(4, ((tempVal - 18) / 18) * 100)) + '%';
  if (nh3Bar) nh3Bar.style.left = Math.min(94, Math.max(4, (nh3Val / 0.12) * 100)) + '%';

  const feedEl = document.getElementById('pond-feed-kg');
  if (feedEl && pond.feedKg) {
    feedEl.textContent = doVal < 3.5 ? (currentLang === 'bn' ? '০ কেজি (বন্ধ)' : '0 kg (Halted)') : pond.feedKg[currentLang];
  }

  // Dynamic bilingual status for all 4 cards
  const doStatus = document.getElementById('pond-do-status');
  if (doVal < 3.5) {
    doStatus.className = 'text-[10px] text-rose-600 dark:text-rose-400 font-black animate-pulse';
    doStatus.textContent = currentLang === 'bn' ? '● জরুরি সংকট (< ৩.৫)' : '● CRITICAL (< 3.5)';
  } else {
    doStatus.className = 'text-[10px] text-paddy-800 dark:text-mint-300 font-bold';
    doStatus.textContent = currentLang === 'bn' ? '● স্বাভাবিক (৫.০–৮.০)' : '● Normal (5.0–8.0)';
  }

  const phStatus = document.getElementById('pond-ph-status');
  if (phVal < 6.8 || phVal > 8.5) {
    phStatus.className = 'text-[10px] text-amber-700 dark:text-amber-400 font-black';
    phStatus.textContent = currentLang === 'bn' ? '⚠ অম্লীয় চাপ' : '⚠ Acidic Stress';
  } else {
    phStatus.className = 'text-[10px] text-paddy-800 dark:text-mint-300 font-bold';
    phStatus.textContent = currentLang === 'bn' ? '● সুষম মাত্রা' : '● Balanced';
  }

  const tempStatus = document.getElementById('pond-temp-status');
  if (tempVal > 30.5) {
    tempStatus.className = 'text-[10px] text-amber-700 dark:text-amber-400 font-black';
    tempStatus.textContent = currentLang === 'bn' ? '⚠ উচ্চ তাপ' : '⚠ Warm (Low DO Risk)';
  } else {
    tempStatus.className = 'text-[10px] text-cyan-700 dark:text-teal-300 font-bold';
    tempStatus.textContent = currentLang === 'bn' ? '● অনুকূল' : '● Favorable';
  }

  const nh3Status = document.getElementById('pond-nh3-status');
  if (nh3Val >= 0.05) {
    nh3Status.className = 'text-[10px] text-rose-600 dark:text-rose-400 font-black animate-pulse';
    nh3Status.textContent = currentLang === 'bn' ? '🚨 বিষাক্ত ঝুঁকি!' : '🚨 Toxic Risk!';
  } else {
    nh3Status.className = 'text-[10px] text-paddy-800 dark:text-mint-300 font-bold';
    nh3Status.textContent = currentLang === 'bn' ? '● বিষমুক্ত' : '● Non-Toxic';
  }

  const crisisBtn = document.getElementById('pond-crisis-btn');
  if (isPondCrisis) {
    crisisBtn.className = 'px-3.5 py-2 rounded-xl bg-paddy-900 hover:bg-paddy-800 dark:bg-mint-300 text-white dark:text-mint-950 text-xs font-extrabold transition shadow-sm';
    crisisBtn.textContent = dict.pondSimNormal;
  } else {
    crisisBtn.className = 'px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition shadow-sm';
    crisisBtn.textContent = dict.pondSimAlert;
  }

  const alertBox = document.getElementById('pond-alert-box');
  if (state.alertType === 'critical') {
    alertBox.className = 'bg-rose-50 dark:bg-rose-950/50 border-2 border-rose-400 dark:border-rose-700 p-4 rounded-2xl text-xs text-rose-950 dark:text-rose-100 leading-relaxed font-bold';
  } else if (state.alertType === 'safe') {
    alertBox.className = 'bg-[#e9f7f0] dark:bg-loam-900 border border-emerald-200 dark:border-mint-300/40 p-4 rounded-2xl text-xs text-paddy-950 dark:text-mint-200 leading-relaxed font-medium';
  } else {
    alertBox.className = 'bg-[#fff2e2] dark:bg-loam-900 border border-amber-300 dark:border-amber-500/40 p-4 rounded-2xl text-xs text-amber-950 dark:text-amber-200 leading-relaxed font-medium';
  }
  alertBox.textContent = state.alertText[currentLang];

  renderPondAerators();
  renderPondChart();
}

function renderPondChart() {
  const pond = window.KM_MOCK_DATA.ponds[currentPondId];
  const state = isPondCrisis ? pond.crisis : pond.normal;
  const values = [...state.series];
  if (manualPondOverride) values[values.length - 1] = manualPondOverride.do;

  const isDark = document.documentElement.classList.contains('dark');
  const dict = window.KM_TRANSLATIONS[currentLang];
  const strokeColor = isPondCrisis ? '#f43f5e' : isDark ? '#5eead4' : '#0b3d2e';
  const fillColor = isPondCrisis ? 'rgba(244,63,94,0.16)' : isDark ? 'rgba(94,234,212,0.16)' : 'rgba(11,61,46,0.13)';
  const labelColor = isDark ? '#94a3b8' : '#57534e';
  const gridColor = isDark ? '#1e3f38' : '#eadad0';

  // Full Pond Tab Chart
  const container = document.getElementById('pond-svg-chart');
  if (container) {
    const w = 720, h = 175, padX = 36, padY = 20, minY = 2.0, maxY = 8.0;
    const xStep = (w - padX * 2) / (values.length - 1);
    const toY = (v) => h - padY - ((Math.max(minY, Math.min(maxY, v)) - minY) / (maxY - minY)) * (h - padY * 2);
    const pts = values.map((v, i) => `${(padX + i * xStep).toFixed(1)},${toY(v).toFixed(1)}`);
    const linePath = 'M ' + pts.join(' L ');
    const areaPath = `${linePath} L ${(padX + (values.length - 1) * xStep).toFixed(1)},${h - padY} L ${padX},${h - padY} Z`;
    const thresholdY = toY(3.5).toFixed(1);
    const hours = ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '00:00', '03:00', dict.pondChartAxisNow];

    container.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" class="w-full h-full overflow-visible">
        <line x1="${padX}" y1="${toY(6)}" x2="${w - padX}" y2="${toY(6)}" stroke="${gridColor}" stroke-width="1" />
        <line x1="${padX}" y1="${thresholdY}" x2="${w - padX}" y2="${thresholdY}" stroke="#ef4444" stroke-dasharray="5,5" stroke-width="1.5" />
        <text x="${w - padX}" y="${thresholdY - 5}" text-anchor="end" fill="#ef4444" font-size="10" font-weight="700">${dict.pondThresholdNote}</text>
        <path d="${areaPath}" fill="${fillColor}" />
        <path d="${linePath}" fill="none" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        ${values
          .map((v, i) => {
            const cx = (padX + i * xStep).toFixed(1);
            const cy = toY(v).toFixed(1);
            return `<circle cx="${cx}" cy="${cy}" r="4" fill="${strokeColor}" stroke="${isDark ? '#0c1d1a' : '#ffffff'}" stroke-width="2" />
                    <text x="${cx}" y="${h - 4}" text-anchor="middle" fill="${labelColor}" font-size="10">${hours[i]}</text>`;
          })
          .join('')}
      </svg>
    `;
  }

  // Dashboard Mini Embedded Spark Curve
  const mini = document.getElementById('dash-pond-mini-svg');
  if (mini) {
    const mw = 300, mh = 54, mPad = 6;
    const xStep = (mw - mPad * 2) / (values.length - 1);
    const toMY = (v) => mh - mPad - ((Math.max(2, Math.min(8, v)) - 2) / 6) * (mh - mPad * 2);
    const pts = values.map((v, i) => `${(mPad + i * xStep).toFixed(1)},${toMY(v).toFixed(1)}`);
    const linePath = 'M ' + pts.join(' L ');
    const areaPath = `${linePath} L ${(mPad + (values.length - 1) * xStep).toFixed(1)},${mh - mPad} L ${mPad},${mh - mPad} Z`;
    const thY = toMY(3.5).toFixed(1);
    mini.innerHTML = `<svg viewBox="0 0 ${mw} ${mh}" class="w-full h-full overflow-visible">
      <line x1="${mPad}" y1="${thY}" x2="${mw - mPad}" y2="${thY}" stroke="#ef4444" stroke-dasharray="3,3" stroke-width="1" />
      <path d="${areaPath}" fill="${fillColor}" />
      <path d="${linePath}" fill="none" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>`;
  }
}

// ======================== FARMER: MARKET & HAAT ========================
function renderMarketPrices() {
  const region = document.getElementById('market-region-select').value;
  const items = window.KM_MOCK_DATA.marketPrices[region];
  const isDark = document.documentElement.classList.contains('dark');
  const sparkStroke = isDark ? '#5eead4' : '#0b3d2e';

  const badgeColors = {
    emerald: 'text-paddy-900 dark:text-mint-300 bg-[#e9f7f0] dark:bg-mint-300/15',
    slate: 'text-stone-600 dark:text-slate-300 bg-peach-100 dark:bg-loam-800',
    amber: 'text-amber-900 dark:text-amber-300 bg-[#fff2e2] dark:bg-amber-950/60'
  };

  // Market Tab Cards
  const grid = document.getElementById('market-price-grid');
  if (grid) {
    grid.innerHTML = items
      .map((item) => {
        const min = Math.min(...item.points);
        const max = Math.max(...item.points) || min + 1;
        const range = max - min || 1;
        const sparkPts = item.points
          .map((p, idx) => `${(idx * 18).toFixed(0)},${(28 - ((p - min) / range) * 22).toFixed(1)}`)
          .join(' ');
        return `
          <div class="bg-white dark:bg-loam-900 p-4 rounded-2xl border border-peach-300 dark:border-loam-700 flex flex-col justify-between gap-2 shadow-sm">
            <div>
              <div class="text-[10px] text-stone-500 dark:text-slate-400 font-semibold">${item.sub[currentLang]}</div>
              <div class="text-sm font-black text-paddy-950 dark:text-white mt-0.5">${item.name[currentLang]}</div>
              <div class="text-xl font-black text-paddy-900 dark:text-mint-300 mt-1">${item.price[currentLang]} <span class="text-xs font-normal text-stone-500">${item.unit[currentLang]}</span></div>
            </div>
            <div class="flex items-center justify-between pt-1">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded ${badgeColors[item.color]}">${item.trend[currentLang]}</span>
              <svg width="110" height="32" viewBox="0 0 110 32" class="overflow-visible">
                <polyline fill="none" stroke="${sparkStroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${sparkPts}" />
              </svg>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // Dashboard Market 4-Column Row (3 commodities + 4th Govt Subsidized Fertilizer card)
  const dashGrid = document.getElementById('dash-market-grid');
  if (dashGrid) {
    const first3 = window.KM_MOCK_DATA.marketPrices.mymensingh.slice(0, 3);
    const cardTints = ['bg-[#f6faf7] dark:bg-loam-800 border-emerald-200/80', 'bg-peach-50 dark:bg-loam-800 border-peach-200', 'bg-[#f4f9fc] dark:bg-loam-800 border-sky-200/80'];
    const cardsHtml = first3
      .map((item, idx) => `<div class="p-3.5 rounded-xl border dark:border-loam-700 ${cardTints[idx]}">
        <div class="flex justify-between items-center text-[10px]">
          <span class="text-stone-500 dark:text-slate-400 font-semibold">${item.sub[currentLang]}</span>
          <span class="font-bold px-1.5 py-0.5 rounded ${badgeColors[item.color]}">${item.trend[currentLang]}</span>
        </div>
        <div class="text-sm font-black text-paddy-950 dark:text-white mt-1">${item.name[currentLang]}</div>
        <div class="text-lg font-black text-stone-900 dark:text-mint-300 mt-1">${item.price[currentLang]} <span class="text-[11px] font-normal text-stone-500">${item.unit[currentLang]}</span></div>
      </div>`)
      .join('');
    const subsidyCard = `<div class="p-3.5 rounded-xl border border-peach-300 dark:border-loam-700 bg-peach-50/90 dark:bg-loam-800">
      <div class="flex justify-between items-center text-[10px]">
        <span class="text-stone-500 dark:text-slate-400 font-semibold">${currentLang === 'bn' ? 'সরকারি ভর্তুকিযুক্ত সার' : 'Govt. Fixed Fertilizer'}</span>
        <span class="font-bold px-1.5 py-0.5 rounded bg-paddy-900 dark:bg-mint-300 text-white dark:text-mint-950">${currentLang === 'bn' ? 'নির্ধারিত' : 'Fixed'}</span>
      </div>
      <div class="text-sm font-black text-paddy-950 dark:text-white mt-1">${currentLang === 'bn' ? 'ইউরিয়া ও টিএসপি' : 'Urea & TSP'}</div>
      <div class="flex gap-4 mt-1 text-xs font-black text-stone-900 dark:text-mint-300">
        <span>${currentLang === 'bn' ? 'ইউরিয়া: ৳২৭/কেজি' : 'Urea: ৳27/kg'}</span>
        <span>${currentLang === 'bn' ? 'টিএসপি: ৳২৮/কেজি' : 'TSP: ৳28/kg'}</span>
      </div>
    </div>`;
    dashGrid.innerHTML = cardsHtml + subsidyCard;
  }
}

function renderMarketForecast() {
  const container = document.getElementById('market-14d-chart');
  const peakEl = document.getElementById('market-14d-peak');
  const winEl = document.getElementById('market-best-window');
  if (!container) return;

  const region = document.getElementById('market-region-select').value;
  const f = window.KM_MOCK_DATA.marketForecast14d[region] || window.KM_MOCK_DATA.marketForecast14d.mymensingh;
  if (peakEl) peakEl.textContent = f.projectedPeak[currentLang];
  if (winEl) winEl.innerHTML = `<span>✨ ${f.bestWindow[currentLang]}</span><span class="text-[10px] px-2 py-0.5 rounded bg-white/15">+৮%</span>`;

  const isDark = document.documentElement.classList.contains('dark');
  const strokeColor = isDark ? '#5eead4' : '#0b3d2e';
  const fillColor = isDark ? 'rgba(94,234,212,0.16)' : 'rgba(11,61,46,0.12)';
  const labelColor = isDark ? '#94a3b8' : '#57534e';

  const vals = f.points;
  const w = 640, h = 155, padX = 50, padY = 22;
  const min = Math.min(...vals) - 20;
  const max = Math.max(...vals) + 20;
  const xStep = (w - padX * 2) / (vals.length - 1);
  const toY = (v) => h - padY - ((v - min) / (max - min)) * (h - padY * 2);

  const pts = vals.map((v, i) => `${(padX + i * xStep).toFixed(1)},${toY(v).toFixed(1)}`);
  const linePath = 'M ' + pts.join(' L ');
  const areaPath = `${linePath} L ${(padX + (vals.length - 1) * xStep).toFixed(1)},${h - padY} L ${padX},${h - padY} Z`;

  container.innerHTML = `<svg viewBox="0 0 ${w} ${h}" class="w-full h-full overflow-visible">
    <path d="${areaPath}" fill="${fillColor}" />
    <path d="${linePath}" fill="none" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    ${vals
      .map((v, i) => {
        const cx = (padX + i * xStep).toFixed(1);
        const cy = toY(v).toFixed(1);
        return `<circle cx="${cx}" cy="${cy}" r="5" fill="${strokeColor}" stroke="${isDark ? '#0c1d1a' : '#ffffff'}" stroke-width="2" />
                <text x="${cx}" y="${h - 4}" text-anchor="middle" fill="${labelColor}" font-size="11" font-weight="600">${f.labels[currentLang][i]}</text>`;
      })
      .join('')}
  </svg>`;
}

function renderListings() {
  const container = document.getElementById('market-listings-container');
  const dict = window.KM_TRANSLATIONS[currentLang];
  container.innerHTML = listings
    .map(
      (l) => `
      <div class="p-3.5 rounded-xl border border-peach-300 dark:border-loam-700 bg-peach-50/60 dark:bg-loam-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded ${l.roleType === 'buyer' ? 'text-amber-900 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/60' : 'text-paddy-900 dark:text-mint-300 bg-[#e9f7f0] dark:bg-mint-300/15'}">${l.badge[currentLang]}</span>
          <div class="text-sm font-bold mt-1">${l.title[currentLang]}</div>
          <div class="text-xs text-stone-500 dark:text-slate-400">${l.seller[currentLang]} • <strong class="text-paddy-900 dark:text-mint-300">${l.price[currentLang]}</strong></div>
        </div>
        <button onclick="openContactModal(${l.id})" class="px-4 py-2 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 dark:bg-mint-300 dark:hover:bg-teal-200 text-white dark:text-mint-950 font-extrabold text-xs shrink-0 transition">${dict.marketCallBtn}</button>
      </div>`
    )
    .join('');
}

function handleNewListing(event) {
  event.preventDefault();
  const product = document.getElementById('listing-product').value;
  const qty = document.getElementById('listing-qty').value.trim();
  const price = document.getElementById('listing-price').value.trim();
  const location = document.getElementById('listing-location').value.trim();
  const dict = window.KM_TRANSLATIONS[currentLang];

  const newEntry = {
    id: Date.now(),
    roleType: "seller",
    badge: { bn: dict.marketVerifiedFarmer, en: dict.marketVerifiedFarmer },
    title: { bn: `${product} — ${qty}`, en: `${product} — ${qty}` },
    seller: { bn: location, en: location },
    price: { bn: price, en: price },
    phone: "+880 1712-345678",
    savings: { bn: "সরাসরি ক্রেতা সংযোগ (০% দালাল ফি)", en: "Direct Buyer Link (0% Middleman Fee)" },
    bidCount: 0
  };

  listings.unshift(newEntry);
  renderListings();
  event.target.reset();
  showToast(currentLang === 'bn' ? 'বিক্রয় তালিকা প্রকাশ হয়েছে (উদ্যোক্তা পোর্টালেও দৃশ্যমান)!' : 'Lot published (also visible in Agribusiness procurement)!');
}

function openContactModal(id) {
  const item = listings.find((l) => l.id === id);
  if (!item) return;
  document.getElementById('modal-badge').textContent = item.badge[currentLang];
  document.getElementById('modal-title').textContent = item.title[currentLang];
  document.getElementById('modal-seller').textContent = item.seller[currentLang];
  document.getElementById('modal-phone').textContent = `📞 ${item.phone}`;
  document.getElementById('modal-savings').textContent = item.savings[currentLang];
  document.getElementById('contact-modal').classList.remove('hidden');
}

function closeContactModal() {
  document.getElementById('contact-modal').classList.add('hidden');
}

// ======================== FARMER: KRISHIBOT ========================
function initChatHistory() {
  chatHistory = [
    {
      role: 'user',
      time: { bn: 'মোঃ রহিম উদ্দিন • দুপুর ২:১৫', en: 'Md. Rahim Uddin • 2:15 PM' },
      attachmentImg: 'assets/rice-blast.jpg',
      attachmentTitle: { bn: 'সংযুক্ত পাতার ছবি • বোরো ধান', en: 'Attached Leaf Photo • Boro Paddy' },
      text: {
        bn: 'আমার বোরো ধানের পাতায় বাদামী দাগ দেখা যাচ্ছে, আর আজ বিকেলে বৃষ্টির সম্ভাবনা আছে। এখন কি স্প্রে করব?',
        en: 'I see brown spots on my Boro rice leaves, and rain is forecast this afternoon. Should I spray now?'
      }
    },
    {
      role: 'bot',
      time: { bn: '🤖 কৃষিবট • তাৎক্ষণিক পরামর্শ', en: '🤖 KrishiBot • Instant Guidance' },
      html: {
        bn: '<strong>১. লক্ষণ:</strong> এটি ধানের পাতা ব্লাস্ট রোগের প্রাথমিক লক্ষণ।<br><strong>২. আবহাওয়া সতর্কতা:</strong> আজ বিকেলে ময়মনসিংহে বৃষ্টির সম্ভাবনা (৪০%), তাই এখনই স্প্রে করবেন না।<br><strong>৩. করণীয়:</strong> আগামীকাল সকালে রোদ উঠলে ট্রাইসাইক্লাজোল ৭৫ ডব্লিউপি (১ গ্রাম/লিটার) স্প্রে করুন।',
        en: '<strong>1. Identification:</strong> Early signs match Rice Leaf Blast.<br><strong>2. Weather Guard:</strong> Afternoon rain likely in Mymensingh (40%)—do NOT spray today.<br><strong>3. Action:</strong> Tomorrow morning in clear sun, spray Tricyclazole 75 WP (1g/L).'
      }
    }
  ];
}

function renderBotQuickChips() {
  const container = document.getElementById('bot-quick-chips');
  if (!container) return;
  container.innerHTML = window.KM_MOCK_DATA.botPresets
    .map(
      (p) => `<button onclick="sendBotPreset('${p.key}')" class="w-full text-left text-xs p-3 rounded-xl bg-peach-50 dark:bg-loam-800 hover:bg-peach-200 dark:hover:bg-loam-700 border border-peach-200 dark:border-loam-700 text-stone-800 dark:text-slate-200 font-semibold transition flex items-center justify-between gap-2">
        <span>${p.chip[currentLang]}</span><span class="text-stone-400">→</span>
      </button>`
    )
    .join('');
}

function renderBotChat() {
  const container = document.getElementById('bot-chat-log');
  if (!container) return;
  container.innerHTML = chatHistory
    .map((msg) => {
      if (msg.role === 'user') {
        const attach = msg.attachmentImg
          ? `<div class="flex items-center gap-2.5 p-2 rounded-xl bg-white/80 dark:bg-loam-900 border border-peach-200 dark:border-loam-700 mb-2">
              <img src="${msg.attachmentImg}" alt="Attached leaf" class="w-12 h-10 rounded-lg object-cover shrink-0">
              <span class="text-[11px] font-bold text-paddy-950 dark:text-mint-300">${msg.attachmentTitle[currentLang]}</span>
            </div>`
          : '';
        return `<div class="bg-peach-50 dark:bg-loam-800 p-3.5 rounded-xl border border-peach-300 dark:border-loam-700 text-xs">
          <div class="font-bold text-stone-500 dark:text-slate-400 mb-1.5">${msg.time[currentLang]}</div>
          ${attach}
          <div>${msg.text[currentLang]}</div>
        </div>`;
      }
      return `<div class="bg-[#eef8f3] dark:bg-loam-800/80 p-3.5 rounded-xl border border-emerald-200 dark:border-mint-300/30 text-xs space-y-1 leading-relaxed">
        <div class="font-bold text-paddy-950 dark:text-mint-300">${msg.time[currentLang]}</div>
        <div>${msg.html[currentLang]}</div>
      </div>`;
    })
    .join('');
  container.scrollTop = container.scrollHeight;
}

function sendBotPreset(key) {
  const preset = window.KM_MOCK_DATA.botPresets.find((p) => p.key === key);
  if (!preset) return;
  chatHistory.push({
    role: 'user',
    time: { bn: 'মোঃ রহিম উদ্দিন • এখন', en: 'Md. Rahim Uddin • Just now' },
    text: preset.chip
  });
  renderBotChat();

  setTimeout(() => {
    chatHistory.push({
      role: 'bot',
      time: { bn: '🤖 কৃষিবট • প্রোটোটাইপ উত্তর', en: '🤖 KrishiBot • Prototype Response' },
      html: preset.answer
    });
    renderBotChat();
  }, 400);
}

function handleBotSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('bot-input');
  const val = input.value.trim();
  if (!val) return;
  input.value = '';
  sendBotMessage(val);
}

function sendBotMessage(text) {
  chatHistory.push({
    role: 'user',
    time: { bn: 'মোঃ রহিম উদ্দিন • এখন', en: 'Md. Rahim Uddin • Just now' },
    text: { bn: text, en: text }
  });
  renderBotChat();

  setTimeout(() => {
    chatHistory.push({
      role: 'bot',
      time: { bn: '🤖 কৃষিবট • Round 1 প্রোটোটাইপ', en: '🤖 KrishiBot • Round 1 Prototype' },
      html: {
        bn: `<strong>নমুনা উত্তর:</strong> আপনার প্রশ্নটি ("${text}") গৃহীত হয়েছে। পূর্ণাঙ্গ সংস্করণে (Dec 11–20) এটি ময়মনসিংহের আবহাওয়া ও DAE গাইডলাইনসহ রিয়েল-টাইম পরামর্শ দেবে। জরুরি প্রয়োজনে ১৬১২৩ নম্বরে কল করুন।`,
        en: `<strong>Prototype Response:</strong> Received your query ("${text}"). In the Round 3 build (Dec 11–20), KrishiBot will combine live weather &amp; DAE advisories for your farm. For urgent cases, call 16123.`
      }
    });
    renderBotChat();
  }, 500);
}

function simulateVoiceInput() {
  const btn = document.getElementById('bot-voice-btn');
  const label = document.getElementById('bot-voice-label');
  const dict = window.KM_TRANSLATIONS[currentLang];

  btn.classList.add('animate-pulse', 'bg-rose-600');
  label.textContent = dict.botVoiceListening;

  setTimeout(() => {
    btn.classList.remove('animate-pulse', 'bg-rose-600');
    label.textContent = dict.botVoiceBtn;
    const sampleVoice = currentLang === 'bn'
      ? 'আজ সন্ধ্যায় বৃষ্টি হলে কি পুকুরের মাছকে খাবার দেবো?'
      : 'Should I feed pond fish if it rains tonight?';
    sendBotMessage(sampleVoice);
  }, 1000);
}

// ======================== PORTAL 2: AGRIBUSINESS ========================
function switchBizTab(tabId) {
  currentBizTab = tabId;
  document.querySelectorAll('.btab-content').forEach((el) => el.classList.add('hidden'));
  document.getElementById('biz-tab-' + tabId).classList.remove('hidden');

  document.querySelectorAll('.btab-btn').forEach((btn) => {
    btn.className = 'btab-btn px-3.5 py-2 rounded-xl text-stone-700 dark:text-slate-300 hover:bg-peach-100 dark:hover:bg-loam-800 flex items-center gap-1.5 whitespace-nowrap';
  });
  const active = document.getElementById('bizbtn-' + tabId);
  if (active) {
    active.className = 'btab-btn px-3.5 py-2 rounded-xl bg-paddy-900 dark:bg-mint-300 text-white dark:text-mint-950 shadow-sm flex items-center gap-1.5 whitespace-nowrap';
  }
  renderBizPortal();
}

function renderBizPortal() {
  const dict = window.KM_TRANSLATIONS[currentLang];
  const pendingContracts = supplyContracts.filter((c) => c.status === 'pending').length;
  const sellLots = listings.filter((l) => l.roleType === 'seller');

  const kpiContracts = document.getElementById('biz-kpi-contracts');
  const kpiLots = document.getElementById('biz-kpi-lots');
  if (kpiContracts) kpiContracts.textContent = pendingContracts;
  if (kpiLots) kpiLots.textContent = sellLots.length;

  const fleetGrid = document.getElementById('biz-fleet-grid');
  if (fleetGrid) {
    fleetGrid.innerHTML = hatcheryFleet
      .map((p) => {
        const badgeCls =
          p.status === 'critical'
            ? 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300'
            : p.status === 'warning'
            ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
            : 'bg-[#e9f7f0] dark:bg-mint-300/15 text-paddy-900 dark:text-mint-300';
        const doPct = Math.min(94, Math.max(8, ((p.do - 2) / 5.5) * 100));
        return `<div class="bg-white dark:bg-loam-900 p-4 rounded-2xl border border-peach-300 dark:border-loam-700 space-y-3 shadow-sm">
          <div class="flex justify-between items-start gap-2">
            <div class="text-sm font-black text-paddy-950 dark:text-white">${p.name[currentLang]}</div>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded uppercase ${badgeCls}">${p.status}</span>
          </div>
          <div class="relative h-2 rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-600">
            <span class="absolute -top-0.5 w-3 h-3 rounded-full bg-white border-2 border-stone-900" style="left:${doPct}%"></span>
          </div>
          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="p-2 rounded-lg bg-[#eef6fb] dark:bg-loam-800">DO: <strong>${p.do} mg/L</strong></div>
            <div class="p-2 rounded-lg bg-peach-50 dark:bg-loam-800">NH3: <strong>${p.nh3} ppm</strong></div>
            <div class="p-2 rounded-lg bg-[#e9f7f0] dark:bg-loam-800">pH: <strong>${p.ph}</strong></div>
            <div class="p-2 rounded-lg bg-stone-50 dark:bg-loam-800">FCR: <strong>${p.fcr}</strong></div>
          </div>
          <button onclick="toggleHatcheryAerator('${p.id}')" class="w-full py-2 rounded-xl text-xs font-extrabold transition ${
          p.aerator
            ? 'bg-terracotta-500 dark:bg-mint-300 text-white dark:text-mint-950'
            : 'bg-paddy-900 dark:bg-loam-800 text-white dark:text-mint-300 border border-transparent dark:border-mint-300/40'
        }">
            ${p.aerator ? (currentLang === 'bn' ? '⚡ এরেটর চালু আছে (বন্ধ করুন)' : '⚡ Aerator ON (Turn OFF)') : currentLang === 'bn' ? 'এরেটর রিলে চালু করুন' : 'Turn ON Aerator Relay'}
          </button>
        </div>`;
      })
      .join('');
  }

  const procList = document.getElementById('biz-procurement-list');
  if (procList) {
    procList.innerHTML = sellLots
      .map(
        (l) => `<div class="bg-white dark:bg-loam-900 p-4 rounded-2xl border border-peach-300 dark:border-loam-700 flex flex-col justify-between gap-3 shadow-sm">
          <div>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-[#e9f7f0] dark:bg-mint-300/15 text-paddy-900 dark:text-mint-300">${l.badge[currentLang]}</span>
            <div class="text-sm font-black mt-1.5">${l.title[currentLang]}</div>
            <div class="text-xs text-stone-500 dark:text-slate-400">${l.seller[currentLang]} • <strong class="text-paddy-900 dark:text-mint-300">${l.price[currentLang]}</strong></div>
          </div>
          <div class="flex items-center justify-between pt-2 border-t border-peach-200 dark:border-loam-700">
            <span class="text-[11px] font-bold text-stone-500">${currentLang === 'bn' ? `প্রস্তাব সংখ্যা: ${l.bidCount}` : `Active Bids: ${l.bidCount}`}</span>
            <button onclick="placeBulkBid(${l.id})" class="px-3.5 py-1.5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 dark:bg-mint-300 dark:hover:bg-teal-200 text-white dark:text-mint-950 text-xs font-extrabold">${dict.bizBidBtn}</button>
          </div>
        </div>`
      )
      .join('');
  }

  const contractList = document.getElementById('biz-contracts-list');
  if (contractList) {
    contractList.innerHTML = supplyContracts
      .map(
        (c) => `<div class="bg-white dark:bg-loam-900 p-4 rounded-2xl border border-peach-300 dark:border-loam-700 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div>
            <div class="text-sm font-black">${c.partner[currentLang]}</div>
            <div class="text-xs text-stone-600 dark:text-slate-300 mt-0.5">${c.items[currentLang]}</div>
            <div class="text-[11px] font-bold text-paddy-900 dark:text-mint-300 mt-1">${c.total} • ${c.margin[currentLang]}</div>
          </div>
          <button onclick="confirmSupplyPickup(${c.id})" ${c.status === 'confirmed' ? 'disabled' : ''} class="px-4 py-2 rounded-xl text-xs font-extrabold transition ${
          c.status === 'confirmed'
            ? 'bg-[#e9f7f0] dark:bg-mint-300/15 text-paddy-900 dark:text-mint-300 cursor-default'
            : 'bg-paddy-900 hover:bg-paddy-800 dark:bg-mint-300 text-white dark:text-mint-950'
        }">
            ${c.status === 'confirmed' ? (currentLang === 'bn' ? '✓ পিকআপ নিশ্চিত' : '✓ Pickup Confirmed') : dict.bizDispatchBtn}
          </button>
        </div>`
      )
      .join('');
  }
}

function toggleHatcheryAerator(id) {
  const pond = hatcheryFleet.find((p) => p.id === id);
  if (!pond) return;
  pond.aerator = !pond.aerator;
  if (pond.aerator && pond.do < 4.5) {
    pond.do = +(pond.do + 1.2).toFixed(1);
    pond.status = pond.do >= 4.0 ? 'warning' : 'critical';
  }
  renderBizPortal();
  showToast(
    pond.aerator
      ? currentLang === 'bn' ? `${pond.name.bn}: এরেটর রিলে চালু হয়েছে` : `${pond.name.en}: Aerator Relay ON`
      : currentLang === 'bn' ? `${pond.name.bn}: এরেটর বন্ধ করা হয়েছে` : `${pond.name.en}: Aerator Relay OFF`
  );
}

function placeBulkBid(id) {
  const lot = listings.find((l) => l.id === id);
  if (!lot) return;
  lot.bidCount += 1;
  renderBizPortal();
  showToast(currentLang === 'bn' ? 'কৃষকের কাছে পাইকারি ক্রয় প্রস্তাব পাঠানো হয়েছে!' : 'Purchase offer sent to farmer!');
}

function confirmSupplyPickup(id) {
  const c = supplyContracts.find((item) => item.id === id);
  if (!c) return;
  c.status = 'confirmed';
  renderBizPortal();
  showToast(currentLang === 'bn' ? 'ফসল ও হ্যাচারি পিকআপ চুক্তি নিশ্চিত হয়েছে' : 'Harvest supply pickup confirmed');
}

// ======================== PORTAL 3: LOCAL AGRI OFFICER ========================
function switchOfficerTab(tabId) {
  currentOfficerTab = tabId;
  document.querySelectorAll('.otab-content').forEach((el) => el.classList.add('hidden'));
  document.getElementById('off-tab-' + tabId).classList.remove('hidden');

  document.querySelectorAll('.otab-btn').forEach((btn) => {
    btn.className = 'otab-btn px-3.5 py-2 rounded-xl text-stone-700 dark:text-slate-300 hover:bg-peach-100 dark:hover:bg-loam-800 flex items-center gap-1.5 whitespace-nowrap';
  });
  const active = document.getElementById('offbtn-' + tabId);
  if (active) {
    active.className = 'otab-btn px-3.5 py-2 rounded-xl bg-paddy-900 dark:bg-mint-300 text-white dark:text-mint-950 shadow-sm flex items-center gap-1.5 whitespace-nowrap';
  }
  renderOfficerPortal();
}

function renderOfficerPortal() {
  const approvedCount = officerFarmers.filter((f) => f.status === 'approved').length;
  const kpiApp = document.getElementById('off-kpi-approved');
  if (kpiApp) kpiApp.textContent = approvedCount;

  const unionGrid = document.getElementById('off-union-grid');
  if (unionGrid) {
    unionGrid.innerHTML = window.KM_MOCK_DATA.officerUnions
      .map((u) => {
        const cls =
          u.risk === 'high'
            ? 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/40'
            : u.risk === 'medium'
            ? 'border-amber-300 dark:border-amber-700/60 bg-peach-50 dark:bg-loam-800'
            : 'border-emerald-200 dark:border-mint-300/35 bg-[#e9f7f0] dark:bg-loam-800/60';
        return `<button onclick="filterUnionFarmers('${u.name[currentLang]}')" class="text-left p-4 rounded-xl border transition hover:scale-[1.01] ${cls}">
          <div class="flex justify-between items-center">
            <strong class="text-sm text-paddy-950 dark:text-white">${u.name[currentLang]}</strong>
            <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-black/10 dark:bg-black/30">${u.risk}</span>
          </div>
          <div class="text-xs text-stone-600 dark:text-slate-300 mt-2">
            ${currentLang === 'bn' ? `কৃষক: ${u.farmers} • ব্লাস্ট কেস: ${u.blastCases} • পুকুর ঝুঁকি: ${u.pondAlerts}` : `Farmers: ${u.farmers} • Blast: ${u.blastCases} • Pond Alerts: ${u.pondAlerts}`}
          </div>
        </button>`;
      })
      .join('');
  }

  renderOfficerFarmers();
}

function filterUnionFarmers(unionName) {
  switchOfficerTab('farmers');
  document.getElementById('off-search').value = unionName;
  renderOfficerFarmers();
}

function renderOfficerFarmers() {
  const listEl = document.getElementById('off-farmers-list');
  if (!listEl) return;
  const q = (document.getElementById('off-search').value || '').trim().toLowerCase();
  const dict = window.KM_TRANSLATIONS[currentLang];

  const filtered = officerFarmers.filter((f) => {
    if (!q) return true;
    return (
      f.name.bn.toLowerCase().includes(q) ||
      f.name.en.toLowerCase().includes(q) ||
      f.union.bn.toLowerCase().includes(q) ||
      f.union.en.toLowerCase().includes(q) ||
      f.crop.bn.toLowerCase().includes(q) ||
      f.crop.en.toLowerCase().includes(q)
    );
  });

  listEl.innerHTML = filtered
    .map((f) => {
      const statusBadge =
        f.status === 'approved'
          ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-[#e9f7f0] dark:bg-mint-300/15 text-paddy-900 dark:text-mint-300">${currentLang === 'bn' ? '✓ অনুমোদিত' : '✓ Approved'}</span>`
          : `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300">${currentLang === 'bn' ? '● পর্যালোচনা বাকি' : '● Needs Review'}</span>`;

      return `<div class="bg-white dark:bg-loam-900 p-4 rounded-2xl border border-peach-300 dark:border-loam-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
        <div class="space-y-1">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-[10px] font-mono font-bold text-stone-500 dark:text-slate-400">${f.id}</span>
            <strong class="text-sm text-paddy-950 dark:text-white">${f.name[currentLang]}</strong>
            ${statusBadge}
          </div>
          <div class="text-xs text-stone-500 dark:text-slate-400">${f.union[currentLang]} • ${f.area[currentLang]} • ${f.crop[currentLang]}</div>
          <div class="text-xs font-semibold text-rose-700 dark:text-mint-300">${f.issue[currentLang]}</div>
        </div>
        <button onclick="openOfficerCaseModal('${f.id}')" class="px-4 py-2 rounded-xl bg-paddy-900 hover:bg-paddy-800 dark:bg-mint-300 dark:hover:bg-teal-200 text-white dark:text-mint-950 text-xs font-extrabold shrink-0 transition">${dict.offInspectBtn}</button>
      </div>`;
    })
    .join('');
}

function openOfficerCaseModal(id) {
  const f = officerFarmers.find((item) => item.id === id);
  if (!f) return;
  activeInspectFarmerId = id;
  document.getElementById('off-modal-id').textContent = f.id;
  document.getElementById('off-modal-name').textContent = f.name[currentLang];
  document.getElementById('off-modal-meta').textContent = `${f.union[currentLang]} • ${f.area[currentLang]} • ${f.crop[currentLang]}`;
  document.getElementById('off-modal-issue').textContent = f.issue[currentLang];
  document.getElementById('off-modal-ph').textContent = `Soil pH: ${f.soilPh}`;
  document.getElementById('off-modal-note').textContent = f.note[currentLang];
  document.getElementById('officer-modal').classList.remove('hidden');
}

function closeOfficerModal() {
  document.getElementById('officer-modal').classList.add('hidden');
}

function approveCurrentOfficerCase() {
  const f = officerFarmers.find((item) => item.id === activeInspectFarmerId);
  if (!f) return;
  f.status = 'approved';
  closeOfficerModal();
  renderOfficerPortal();
  showToast(currentLang === 'bn' ? `${f.name.bn}-এর পরামর্শ অনুমোদিত হয়েছে` : `Advisory approved for ${f.name.en}`);
}

function handleOfficerBroadcast(event) {
  event.preventDefault();
  const msg = document.getElementById('off-broadcast-input').value.trim();
  if (!msg) return;
  customBroadcastText = msg;
  document.getElementById('global-advisory-text').textContent = msg;
  showToast(currentLang === 'bn' ? 'সকল কৃষকের ব্যানারে সতর্কবার্তা প্রকাশিত হয়েছে!' : 'Alert broadcast live to top banner!');
}

// ======================== JUDGE SPEC MODAL & TOAST ========================
function openJudgeModal() {
  document.getElementById('judge-modal').classList.remove('hidden');
}

function closeJudgeModal() {
  document.getElementById('judge-modal').classList.add('hidden');
}

function showToast(msg) {
  const box = document.getElementById('toast-box');
  document.getElementById('toast-msg').textContent = msg;
  box.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => box.classList.add('hidden'), 3000);
}
