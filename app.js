/* ==========================================
   PRAYER TIMES TUNISIA — Application Logic
   ==========================================
   Uses local astronomical calculation with
   Tunisian Ministry of Religious Affairs parameters.
   ========================================== */

// ==========================================
// LOCALIZATION (App UI Language)
// ==========================================
const TRANSLATIONS = {
    en: {
        nav_prayer_times: "Prayer Times",
        nav_quran: "The Holy Quran",
        nav_bookmarks: "Bookmarks",
        nav_settings: "Settings",
        settings_translation: "Translation",
        settings_translation_desc: "Show or hide verse translations",
        settings_app_language: "App Language",
        settings_app_language_desc: "Change the entire app interface language",
        settings_reciter: "Reciter (Voice)",
        settings_reciter_desc: "Choose your favorite voice for recitation",
        settings_trans_lang: "Translation Language",
        settings_trans_lang_desc: "Choose your preferred verse translation",
        settings_offline: "Offline Quran",
        settings_offline_desc: "Download full Quran text for search and offline use",
        settings_sync_btn: "Sync Entire Quran (2MB)",
        reader_index: "Index",
        reader_page: "Page",
        reader_prev: "Prev",
        reader_next: "Next",
        popup_play: "Play Verse",
        popup_copy: "Copy Ayah",
        settings_font_size: "Arabic Font Size",
        settings_font_size_desc: "Adjust the size of the Quranic text",
        settings_layout: "Reading Layout",
        settings_layout_desc: "Choose how verses are displayed",
        layout_separated: "Separated",
        layout_continuous: "Continuous",
        settings_offline_resources: "Offline Resources",
        settings_offline_resources_desc: "Download the Quran & audio to use forever without internet",
        pack_text_title: "Quran Text Pack",
        pack_text_desc: "All 604 pages · Arabic + Translations · ~4 MB",
        pack_audio_title: "Audio Pack",
        pack_audio_desc: "All 114 Surahs · Selected reciter · ~500 MB",
        dl_button: "Download",
        clear_all_btn: "Clear All"
    },
    ar: {
        nav_prayer_times: "أوقات الصلاة",
        nav_quran: "القرآن الكريم",
        nav_bookmarks: "المفضلات",
        nav_settings: "الإعدادات",
        settings_translation: "الترجمة",
        settings_translation_desc: "إظهار أو إخفاء ترجمة الآيات",
        settings_app_language: "لغة التطبيق",
        settings_app_language_desc: "تغيير لغة واجهة التطبيق بالكامل",
        settings_reciter: "القاريء (الصوت)",
        settings_reciter_desc: "اختر صوتك المفضل للتلاوة",
        settings_trans_lang: "لغة الترجمة",
        settings_trans_lang_desc: "اختر لغة ترجمة الآيات المفضلة",
        settings_offline: "القرآن بدون إنترنت",
        settings_offline_desc: "تحميل نص القرآن بالكامل للبحث والاستخدام بدون إنترنت",
        settings_sync_btn: "تحميل القرآن كاملاً (2 ميجا)",
        reader_index: "الفهرس",
        reader_page: "صفحة",
        reader_prev: "السابق",
        reader_next: "التالي",
        popup_play: "تشغيل الآية",
        popup_copy: "نسخ الآية",
        settings_font_size: "حجم الخط العربي",
        settings_font_size_desc: "تعديل حجم نص القرآن الكريم",
        settings_layout: "طريقة القراءة",
        settings_layout_desc: "اختر كيفية عرض الآيات",
        layout_separated: "منفصلة",
        layout_continuous: "متصلة",
        settings_offline_resources: "الموارد بدون إنترنت",
        settings_offline_resources_desc: "حمل القرآن والصوت للاستخدام الدائم بدون إنترنت",
        pack_text_title: "حزمة نص القرآن",
        pack_text_desc: "كل الـ 604 صفحة · عربي + ترجمات · ~4 ميجا",
        pack_audio_title: "حزمة الصوت",
        pack_audio_desc: "كل الـ 114 سورة · القارئ المختار · ~500 ميجا",
        dl_button: "تحميل",
        clear_all_btn: "مسح الكل"
    },
    fr: {
        nav_prayer_times: "Heures de Prière",
        nav_quran: "Le Saint Coran",
        nav_bookmarks: "Favoris",
        nav_settings: "Paramètres",
        settings_translation: "Traduction",
        settings_translation_desc: "Afficher ou masquer les traductions",
        settings_app_language: "Langue de l'App",
        settings_app_language_desc: "Changer la langue de l'interface",
        settings_reciter: "Récitateur (Voix)",
        settings_reciter_desc: "Choisissez votre voix préférée",
        settings_trans_lang: "Langue de Traduction",
        settings_trans_lang_desc: "Choisissez votre traduction préférée",
        settings_offline: "Coran Hors-ligne",
        settings_offline_desc: "Télécharger le texte pour recherche et usage hors-ligne",
        settings_sync_btn: "Synchroniser le Coran (2Mo)",
        reader_index: "Index",
        reader_page: "Page",
        reader_prev: "Préc",
        reader_next: "Suiv",
        popup_play: "Jouer le verset",
        popup_copy: "Copier le verset",
        settings_font_size: "Taille de la police arabe",
        settings_font_size_desc: "Ajuster la taille du texte coranique",
        settings_layout: "Mode de Lecture",
        settings_layout_desc: "Choisissez l'affichage des versets",
        layout_separated: "Séparée",
        layout_continuous: "Continue",
        settings_offline_resources: "Ressources Hors-Ligne",
        settings_offline_resources_desc: "Téléchargez le Coran et l'audio pour une utilisation sans internet",
        pack_text_title: "Pack Texte du Coran",
        pack_text_desc: "Les 604 pages · Arabe + Traductions · ~4 Mo",
        pack_audio_title: "Pack Audio",
        pack_audio_desc: "Les 114 Sourates · Récitateur sélectionné · ~500 Mo",
        dl_button: "Télécharger",
        clear_all_btn: "Tout Effacer"
    }
};

// ==========================================
// OFFLINE STORAGE (IndexedDB)
// ==========================================
class QuranOffline {
    constructor() {
        this.dbName = 'QuranDB';
        this.dbVersion = 1;
        this.db = null;
    }

    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.dbVersion);
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains('verses')) {
                    const store = db.createObjectStore('verses', { keyPath: 'id' });
                    store.createIndex('surah', 'surah', { unique: false });
                    store.createIndex('page', 'page', { unique: false });
                    store.createIndex('text', 'text', { unique: false });
                }
            };
            request.onsuccess = (e) => {
                this.db = e.target.result;
                resolve();
            };
            request.onerror = (e) => reject(e);
        });
    }

    async saveVerses(verses) {
        const tx = this.db.transaction('verses', 'readwrite');
        const store = tx.objectStore('verses');
        verses.forEach(v => store.put(v));
        return new Promise(resolve => tx.oncomplete = resolve);
    }

    async getPage(page) {
        const tx = this.db.transaction('verses', 'readonly');
        const store = tx.objectStore('verses');
        const index = store.index('page');
        const request = index.getAll(IDBKeyRange.only(page));
        return new Promise(resolve => request.onsuccess = () => resolve(request.result));
    }

    async search(query) {
        const tx = this.db.transaction('verses', 'readonly');
        const store = tx.objectStore('verses');
        const request = store.getAll();
        return new Promise(resolve => {
            request.onsuccess = () => {
                const results = request.result.filter(v => 
                    v.text.includes(query) || 
                    (v.surahName && v.surahName.includes(query))
                );
                resolve(results);
            };
        });
    }
}

const offlineDB = new QuranOffline();

// ==========================================
// DATA: All 24 Tunisian Governorates
// ==========================================
const GOVERNORATES = [
    { id: 'tunis',       nameEn: 'Tunis',        nameAr: 'تونس',         lat: 36.8065, lng: 10.1815 },
    { id: 'ariana',      nameEn: 'Ariana',        nameAr: 'أريانة',       lat: 36.8663, lng: 10.1646 },
    { id: 'ben_arous',   nameEn: 'Ben Arous',     nameAr: 'بن عروس',      lat: 36.7532, lng: 10.2189 },
    { id: 'manouba',     nameEn: 'Manouba',       nameAr: 'منوبة',        lat: 36.8101, lng: 10.0863 },
    { id: 'nabeul',      nameEn: 'Nabeul',        nameAr: 'نابل',         lat: 36.4513, lng: 10.7357 },
    { id: 'zaghouan',    nameEn: 'Zaghouan',      nameAr: 'زغوان',        lat: 36.4029, lng: 10.1429 },
    { id: 'bizerte',     nameEn: 'Bizerte',       nameAr: 'بنزرت',        lat: 37.2744, lng: 9.8739  },
    { id: 'beja',        nameEn: 'Béja',          nameAr: 'باجة',         lat: 36.7256, lng: 9.1817  },
    { id: 'jendouba',    nameEn: 'Jendouba',      nameAr: 'جندوبة',       lat: 36.5011, lng: 8.7802  },
    { id: 'kef',         nameEn: 'Le Kef',        nameAr: 'الكاف',        lat: 36.1749, lng: 8.7098  },
    { id: 'siliana',     nameEn: 'Siliana',       nameAr: 'سليانة',       lat: 36.0849, lng: 9.3708  },
    { id: 'sousse',      nameEn: 'Sousse',        nameAr: 'سوسة',         lat: 35.8254, lng: 10.6369 },
    { id: 'monastir',    nameEn: 'Monastir',      nameAr: 'المنستير',     lat: 35.7643, lng: 10.8113 },
    { id: 'mahdia',      nameEn: 'Mahdia',        nameAr: 'المهدية',      lat: 35.5047, lng: 11.0622 },
    { id: 'sfax',        nameEn: 'Sfax',          nameAr: 'صفاقس',        lat: 34.7406, lng: 10.7603 },
    { id: 'kairouan',    nameEn: 'Kairouan',      nameAr: 'القيروان',     lat: 35.6781, lng: 10.0963 },
    { id: 'kasserine',   nameEn: 'Kasserine',     nameAr: 'القصرين',      lat: 35.1676, lng: 8.8365  },
    { id: 'sidi_bouzid', nameEn: 'Sidi Bouzid',   nameAr: 'سيدي بوزيد',   lat: 35.0382, lng: 9.4849  },
    { id: 'gabes',       nameEn: 'Gabès',         nameAr: 'قابس',         lat: 33.8815, lng: 10.0982 },
    { id: 'medenine',    nameEn: 'Médenine',      nameAr: 'مدنين',        lat: 33.3549, lng: 10.5055 },
    { id: 'tataouine',   nameEn: 'Tataouine',     nameAr: 'تطاوين',       lat: 32.9297, lng: 10.4518 },
    { id: 'gafsa',       nameEn: 'Gafsa',         nameAr: 'قفصة',         lat: 34.4250, lng: 8.7842  },
    { id: 'tozeur',      nameEn: 'Tozeur',        nameAr: 'توزر',         lat: 33.9197, lng: 8.1336  },
    { id: 'kebili',      nameEn: 'Kébili',        nameAr: 'قبلي',         lat: 33.7050, lng: 8.9650  },
];

// Prayer names and icons
const PRAYERS = [
    { key: 'fajr',    nameEn: 'Fajr',    nameAr: 'الفجر',   icon: '🌙', dataKey: 'fajr' },
    { key: 'sunrise', nameEn: 'Sunrise',  nameAr: 'الشروق',  icon: '🌅', dataKey: 'sunrise' },
    { key: 'dhuhr',   nameEn: 'Dhuhr',    nameAr: 'الظهر',   icon: '☀️', dataKey: 'dhuhr' },
    { key: 'asr',     nameEn: 'Asr',      nameAr: 'العصر',   icon: '🌤️', dataKey: 'asr' },
    { key: 'maghrib', nameEn: 'Maghrib',  nameAr: 'المغرب',  icon: '🌇', dataKey: 'maghrib' },
    { key: 'isha',    nameEn: 'Isha',     nameAr: 'العشاء',  icon: '🌃', dataKey: 'isha' },
];


// ==========================================
// QURAN MANAGEMENT
// ==========================================
class QuranManager {
    constructor() {
        this.surahs = [];
        this.currentSurahId = null;
        this.currentPage = parseInt(localStorage.getItem('last_read_page') || '1');
        this.audio = document.getElementById('quran-audio');
        this.isPlaying = false;
        this.activeVerseId = null;
        
        // Tracking for infinite scroll
        this.firstLoadedPage = null;
        this.lastLoadedPage = null;
        this.lastAddedSurahNum = null;
        this.isNextPageLoading = false;
        this.loadedPages = new Set();
        
        // Load persistable state
        this.bookmarks = JSON.parse(localStorage.getItem('quran_bookmarks') || '[]');
        this.settings = JSON.parse(localStorage.getItem('quran_settings') || JSON.stringify({
            showTranslation: true,
            language: 'en',
            appLanguage: 'en',
            reciter: 'minshawi',
            fontSize: 28,
            layout: 'separated'
        }));

        // Active verse tracking (surah + verse needed for Al-Hidan CDN)
        this.activeVerseSurah = null;
        this.activeVerseNum = null;
        this._currentObjectUrl = null;  // for revoking blob URLs
        this._currentSurahAudioUrl = null; // for the cache-surah button

        // Swipe tracking
        this.swipeStartX = null;
        this.swipeThreshold = 70;

        // Jump stability flag
        this._isJumping = false;
    }

    async init() {
        // Re-acquire audio element to ensure it's in DOM
        this.audio = document.getElementById('quran-audio');
        
        await offlineDB.init();
        this.setupEventListeners();
        this.setupSettingsListeners();
        // this.setupSwipeNavigation(); // Disabled per user request
        this.setupPopupListeners();
        this.updateAppLanguage();
        await this.loadSurahList();
    }

    setupEventListeners() {
        // Search
        const searchInput = document.getElementById('surah-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filterSurahs(e.target.value);
            });
        }

        // Back button (Index)
        const backBtnMini = document.getElementById('back-to-index-mini');
        if (backBtnMini) {
            backBtnMini.addEventListener('click', (e) => {
                e.stopPropagation();
                this.stopAudio();
                switchView('quran');
            });
        }

        // Bookmark toggle in reader
        const bookmarkBtn = document.getElementById('reader-bookmark-btn');
        if (bookmarkBtn) {
            bookmarkBtn.addEventListener('click', () => {
                this.toggleBookmark(`page_${this.currentPage}`);
            });
        }



        // Header audio play/pause
        const playBtn = document.getElementById('audio-play-pause');
        if (playBtn) {
            playBtn.addEventListener('click', () => {
                this.toggleAudio();
            });
        }

        if (this.audio) {
            this.audio.addEventListener('timeupdate', () => {
                if (!this.audio.duration) return;
                const progress = (this.audio.currentTime / this.audio.duration) * 100;
                
                const progressFill = document.getElementById('audio-progress-fill');
                if (progressFill) progressFill.style.width = `${progress}%`;
                
                const circFill = document.getElementById('audio-circular-fill');
                if (circFill) {
                    const circumference = 2 * Math.PI * 26;
                    const offset = circumference - (progress / 100) * circumference;
                    circFill.style.strokeDashoffset = offset;
                }
            });

            this.audio.addEventListener('ended', () => {
                this.isPlaying = false;
                this._playingVerse = false;
                this.updateAudioUI();
                document.querySelectorAll('.verse-item.active-verse').forEach(el => el.classList.remove('active-verse'));
            });
        }

        // Audio progress bar click
        const progBg = document.querySelector('.audio-progress-bg');
        if (progBg) {
            progBg.addEventListener('click', (e) => {
                const rect = progBg.getBoundingClientRect();
                const pos = (e.clientX - rect.left) / rect.width;
                if (this.audio.duration) {
                    this.audio.currentTime = pos * this.audio.duration;
                }
            });
        }

        // Bottom Page Navigation
        const prevBtn = document.getElementById('reader-prev-btn');
        const nextBtn = document.getElementById('reader-next-btn');
        if (prevBtn) prevBtn.addEventListener('click', () => this.navigateToPrevPage());
        if (nextBtn) nextBtn.addEventListener('click', () => this.navigateToNextPage());
    }


    setupPopupListeners() {
        const overlay = document.getElementById('verse-popup-overlay');
        const close = document.getElementById('popup-close');
        
        if (overlay) {
            overlay.onclick = (e) => {
                if (e.target === overlay) {
                    overlay.style.setProperty('display', 'none', 'important');
                }
            };
        }

        const playBtn = document.getElementById('popup-play');
        const copyBtn = document.getElementById('popup-copy');

        if (playBtn) {
            playBtn.onclick = (e) => {
                e.stopPropagation();
                if (this.activeVerseId) {
                    this.setupAudio(this.activeVerseId, this.activeVerseSurah, this.activeVerseNum);
                    if (overlay) overlay.style.setProperty('display', 'none', 'important');
                }
            };
        }

        if (copyBtn) {
            copyBtn.onclick = (e) => {
                e.stopPropagation();
                if (this.activeVerseId) {
                    const verseEl = document.querySelector(`.verse-item[data-id="${this.activeVerseId}"] .verse-arabic`);
                    if (verseEl) {
                        navigator.clipboard.writeText(verseEl.innerText);
                        alert("Verse copied!");
                        if (overlay) overlay.style.setProperty('display', 'none', 'important');
                    }
                }
            };
        }
    }

    showVersePopup(ayahNumber, surahNum, verseNum) {
        this.activeVerseId = ayahNumber;
        this.activeVerseSurah = surahNum || null;
        this.activeVerseNum = verseNum || null;
        const overlay = document.getElementById('verse-popup-overlay');
        if (overlay) {
            overlay.style.display = 'flex';
        } else {
            console.error('verse-popup-overlay not found in DOM');
        }
    }

    async playSpecificVerse(id) {
        this.setupAudio(id);
    }

    updateAppLanguage() {
        const lang = this.settings.appLanguage || 'en';
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        
        const langData = TRANSLATIONS[lang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (langData[key]) {
                el.textContent = langData[key];
            }
        });
        
        // Update header subtitle and title mapping
        switchView(document.querySelector('.nav-item.active').dataset.view);
    }

    async syncQuran() {
        const btn = document.getElementById('sync-quran-btn');
        if (btn.classList.contains('syncing')) return;
        
        btn.classList.add('syncing');
        btn.textContent = this.settings.appLanguage === 'ar' ? 'جاري التحميل...' : 'Syncing...';

        try {
            // Fetch Arabic text
            const response = await fetch('https://api.alquran.cloud/v1/quran/quran-uthmani');
            const data = await response.json();
            
            const versesToSave = [];
            data.data.surahs.forEach(surah => {
                surah.ayahs.forEach(ayah => {
                    versesToSave.push({
                        id: `${surah.number}:${ayah.numberInSurah}`,
                        globalId: ayah.number,
                        surah: surah.number,
                        surahName: surah.name,
                        surahEnglish: surah.englishName,
                        revelationType: surah.revelationType,
                        page: ayah.page,
                        text: ayah.text,
                        numberInSurah: ayah.numberInSurah,
                        juz: ayah.juz,
                        hizb: ayah.hizbQuarter
                    });
                });
            });

            await offlineDB.saveVerses(versesToSave);
            btn.textContent = this.settings.appLanguage === 'ar' ? 'تمت المزامنة بنجاح ✓' : 'Sync Complete ✓';
            localStorage.setItem('quran_is_synced', 'true');
        } catch (e) {
            console.error('Sync failed', e);
            btn.textContent = 'Failed. Try again.';
        } finally {
            btn.classList.remove('syncing');
        }
    }

    setupSettingsListeners() {
        const toggle = document.getElementById('settings-translation-toggle');
        const langRadios = document.querySelectorAll('input[name="lang"]');
        const appLangSelect = document.getElementById('settings-app-lang');
        const reciterSelect = document.getElementById('settings-reciter');
        const fontSizeInput = document.getElementById('settings-font-size');
        const layoutBtns = document.querySelectorAll('.layout-btn');

        if (toggle) {
            toggle.checked = this.settings.showTranslation;
            toggle.addEventListener('change', (e) => {
                this.settings.showTranslation = e.target.checked;
                this.saveSettings();
            });
        }

        if (appLangSelect) {
            appLangSelect.value = this.settings.appLanguage;
            appLangSelect.addEventListener('change', (e) => {
                this.settings.appLanguage = e.target.value;
                this.saveSettings();
                this.updateAppLanguage();
            });
        }

        if (reciterSelect) {
            reciterSelect.value = this.settings.reciter;
            reciterSelect.addEventListener('change', (e) => {
                this.settings.reciter = e.target.value;
                this.saveSettings();
                this._updateAudioPackDesc();
            });
        }

        if (fontSizeInput) {
            fontSizeInput.value = this.settings.fontSize || 28;
            document.getElementById('font-size-value').textContent = `${fontSizeInput.value}px`;
            fontSizeInput.addEventListener('input', (e) => {
                const val = e.target.value;
                document.getElementById('font-size-value').textContent = `${val}px`;
                this.settings.fontSize = parseInt(val);
                this.saveSettings();
            });
        }

        layoutBtns.forEach(btn => {
            if (btn.dataset.layout === this.settings.layout) btn.classList.add('active');
            else btn.classList.remove('active');
            btn.addEventListener('click', () => {
                layoutBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.settings.layout = btn.dataset.layout;
                this.saveSettings();
            });
        });

        langRadios.forEach(radio => {
            radio.checked = radio.value === this.settings.language;
            radio.addEventListener('change', (e) => {
                this.settings.language = e.target.value;
                this.saveSettings();
            });
        });

        // ── Offline Resource Pack buttons ──
        const dlTextBtn  = document.getElementById('dl-text-btn');
        const dlAudioBtn = document.getElementById('dl-audio-btn');
        const clearBtn   = document.getElementById('clear-cache-btn');

        if (dlTextBtn)  dlTextBtn.addEventListener('click',  () => this.downloadFullQuranText());
        if (dlAudioBtn) dlAudioBtn.addEventListener('click', () => this.downloadAudioPack());
        if (clearBtn)   clearBtn.addEventListener('click',   () => this.clearOfflineData());

        // Init descriptions & status
        this._updateAudioPackDesc();
        this.getStorageUsage();
        this._checkDownloadStatus();
    }

    _updateAudioPackDesc() {
        const desc = document.getElementById('audio-pack-desc');
        if (!desc) return;
        const names = { minshawi: 'Al-Minshawi', maher: 'Maher Al-Muaiqly', luhaidan: 'Muhammad Al-Luhaidan' };
        const reciter = names[this.settings.reciter] || 'Reciter';
        desc.textContent = `All 114 Surahs · ${reciter} · ~400-600 MB`;
    }

    _checkDownloadStatus() {
        // Text pack status
        const textDone = localStorage.getItem('quran_text_complete') === 'true';
        const textLbl = document.getElementById('dl-text-label');
        const textBtn = document.getElementById('dl-text-btn');
        if (textDone && textLbl) {
            textLbl.textContent = 'Downloaded ✓';
            if (textBtn) textBtn.classList.add('dl-btn-done');
        }
        // Audio pack status
        const audioDone = localStorage.getItem(`quran_audio_complete_${this.settings.reciter}`) === 'true';
        const audioLbl = document.getElementById('dl-audio-label');
        const audioBtn = document.getElementById('dl-audio-btn');
        if (audioDone && audioLbl) {
            audioLbl.textContent = 'Downloaded ✓';
            if (audioBtn) audioBtn.classList.add('dl-btn-done');
        }
    }

    // ── Download all 604 Quran pages (Arabic + EN + FR) into IndexedDB ──
    async downloadFullQuranText() {
        const btn   = document.getElementById('dl-text-btn');
        const lbl   = document.getElementById('dl-text-label');
        const wrap  = document.getElementById('text-progress-wrap');
        const fill  = document.getElementById('text-progress-fill');
        const label = document.getElementById('text-progress-label');

        if (btn && btn.dataset.busy === 'true') return;
        if (btn) btn.dataset.busy = 'true';
        if (lbl) lbl.textContent = 'Downloading…';
        if (wrap) wrap.style.display = 'block';

        if (fill) fill.style.width = '10%';
        if (label) label.textContent = 'Fetching Arabic text (1/3)...';

        try {
            // Fetch entire editions at once — avoids all rate limit issues!
            const arRes = await fetch('https://api.alquran.cloud/v1/quran/quran-uthmani');
            if (!arRes.ok) throw new Error('Arabic text failed');
            const arData = await arRes.json();
            
            if (fill) fill.style.width = '40%';
            if (label) label.textContent = 'Fetching English text (2/3)...';
            
            const enRes = await fetch('https://api.alquran.cloud/v1/quran/en.pickthall');
            const enData = enRes.ok ? await enRes.json() : null;

            if (fill) fill.style.width = '70%';
            if (label) label.textContent = 'Fetching French text (3/3)...';
            
            const frRes = await fetch('https://api.alquran.cloud/v1/quran/fr.hamidullah');
            const frData = frRes.ok ? await frRes.json() : null;

            if (fill) fill.style.width = '90%';
            if (label) label.textContent = 'Saving to offline database...';

            // We will save in batches of 500 verses so we don't block the UI thread too much
            let versesToSave = [];
            const arSurahs = arData.data.surahs;
            let totalSaved = 0;

            for (let sIndex = 0; sIndex < arSurahs.length; sIndex++) {
                const arSurah = arSurahs[sIndex];
                const enSurah = enData?.data?.surahs[sIndex];
                const frSurah = frData?.data?.surahs[sIndex];

                for (let i = 0; i < arSurah.ayahs.length; i++) {
                    const ayah = arSurah.ayahs[i];
                    versesToSave.push({
                        id: `${arSurah.number}:${ayah.numberInSurah}`,
                        globalId: ayah.number,
                        surah: arSurah.number,
                        surahName: arSurah.name,
                        surahEnglish: arSurah.englishName,
                        revelationType: arSurah.revelationType,
                        page: ayah.page,
                        text: ayah.text,
                        numberInSurah: ayah.numberInSurah,
                        juz: ayah.juz,
                        hizb: ayah.hizbQuarter,
                        textEn: enSurah?.ayahs[i]?.text || '',
                        textFr: frSurah?.ayahs[i]?.text || ''
                    });

                    // Flush batch
                    if (versesToSave.length >= 500) {
                        await offlineDB.saveVerses(versesToSave);
                        totalSaved += versesToSave.length;
                        versesToSave = [];
                    }
                }
            }
            
            // Flush remaining
            if (versesToSave.length > 0) {
                await offlineDB.saveVerses(versesToSave);
                totalSaved += versesToSave.length;
            }

            if (fill) fill.style.width = '100%';
            if (lbl) lbl.textContent = 'Downloaded ✓';
            if (btn) btn.classList.add('dl-btn-done');
            localStorage.setItem('quran_text_complete', 'true');
            localStorage.setItem('quran_is_synced', 'true');
            if (label) label.textContent = `All 604 pages (${totalSaved} verses) saved ✓`;

        } catch (e) {
            console.error('[Offline] Bulk download failed:', e);
            if (lbl) lbl.textContent = 'Retry (Network error)';
            if (label) label.textContent = 'Failed to fetch full editions from API';
        }

        if (btn) btn.dataset.busy = 'false';
        this.getStorageUsage();
    }


    // ── Download all 114 surahs audio for selected reciter into Cache API ──
    async downloadAudioPack() {
        if (!('caches' in window)) {
            alert('Cache API not supported on this browser. Try Chrome or Edge.');
            return;
        }

        const btn   = document.getElementById('dl-audio-btn');
        const lbl   = document.getElementById('dl-audio-label');
        const wrap  = document.getElementById('audio-progress-wrap');
        const fill  = document.getElementById('audio-progress-fill');
        const label = document.getElementById('audio-progress-label');

        if (btn && btn.dataset.busy === 'true') return;
        if (btn) btn.dataset.busy = 'true';
        if (lbl) lbl.textContent = 'Downloading…';
        if (wrap) wrap.style.display = 'block';

        const TOTAL = 114;
        let completed = 0;
        let skipped   = 0;
        let errors    = 0;

        const cache = await caches.open('quran-audio-v1');

        const surahNames = [
            'Al-Fatiha','Al-Baqarah','Al-Imran','An-Nisa','Al-Maidah','Al-Anam','Al-Araf','Al-Anfal','At-Tawbah','Yunus',
            'Hud','Yusuf','Ar-Ra\'d','Ibrahim','Al-Hijr','An-Nahl','Al-Isra','Al-Kahf','Maryam','Ta-Ha',
            'Al-Anbiya','Al-Hajj','Al-Mu\'minun','An-Nur','Al-Furqan','Ash-Shu\'ara','An-Naml','Al-Qasas','Al-Ankabut','Ar-Rum',
            'Luqman','As-Sajdah','Al-Ahzab','Saba','Fatir','Ya-Sin','As-Saffat','Sad','Az-Zumar','Ghafir',
            'Fussilat','Ash-Shura','Az-Zukhruf','Ad-Dukhan','Al-Jathiyah','Al-Ahqaf','Muhammad','Al-Fath','Al-Hujurat','Qaf',
            'Adh-Dhariyat','At-Tur','An-Najm','Al-Qamar','Ar-Rahman','Al-Waqiah','Al-Hadid','Al-Mujadilah','Al-Hashr','Al-Mumtahanah',
            'As-Saf','Al-Jumuah','Al-Munafiqun','At-Taghabun','At-Talaq','At-Tahrim','Al-Mulk','Al-Qalam','Al-Haqqah','Al-Ma\'arij',
            'Nuh','Al-Jinn','Al-Muzzammil','Al-Muddaththir','Al-Qiyamah','Al-Insan','Al-Mursalat','An-Naba','An-Nazi\'at','Abasa',
            'At-Takwir','Al-Infitar','Al-Mutaffifin','Al-Inshiqaq','Al-Buruj','At-Tariq','Al-A\'la','Al-Ghashiyah','Al-Fajr','Al-Balad',
            'Ash-Shams','Al-Layl','Ad-Duha','Ash-Sharh','At-Tin','Al-Alaq','Al-Qadr','Al-Bayyinah','Az-Zalzalah','Al-Adiyat',
            'Al-Qariah','At-Takathur','Al-Asr','Al-Humazah','Al-Fil','Quraysh','Al-Ma\'un','Al-Kawthar','Al-Kafirun','An-Nasr',
            'Al-Masad','Al-Ikhlas','Al-Falaq','An-Nas'
        ];

        for (let surahNum = 1; surahNum <= TOTAL; surahNum++) {
            const url = this._getSurahUrl(surahNum);
            const name = surahNames[surahNum - 1] || `Surah ${surahNum}`;

            if (label) label.textContent = `${surahNum} / ${TOTAL} — ${name}`;

            try {
                // Skip if already cached
                const existing = await cache.match(url);
                if (existing) {
                    skipped++;
                    completed++;
                    const pct = Math.round((completed / TOTAL) * 100);
                    if (fill) fill.style.width = `${pct}%`;
                    continue;
                }

                const resp = await fetch(url, { mode: 'cors' });
                if (resp.ok) {
                    await cache.put(url, resp);
                } else {
                    errors++;
                }
            } catch (e) {
                errors++;
                console.warn(`[Audio] Failed surah ${surahNum}:`, e);
            }

            completed++;
            const pct = Math.round((completed / TOTAL) * 100);
            if (fill) fill.style.width = `${pct}%`;
        }

        if (btn) btn.dataset.busy = 'false';
        if (errors === 0) {
            if (lbl) lbl.textContent = 'Downloaded ✓';
            if (btn) btn.classList.add('dl-btn-done');
            localStorage.setItem(`quran_audio_complete_${this.settings.reciter}`, 'true');
            if (label) label.textContent = `All ${TOTAL} surahs saved ✓ (${skipped} already cached)`;
        } else {
            if (lbl) lbl.textContent = `Retry (${errors} failed)`;
            if (label) label.textContent = `${TOTAL - errors} / ${TOTAL} surahs saved`;
        }
        this.getStorageUsage();
    }

    // ── Show storage usage in the chips ──
    async getStorageUsage() {
        // Text: count IndexedDB records
        const chipText  = document.getElementById('chip-text');
        const chipAudio = document.getElementById('chip-audio');

        try {
            if (offlineDB.db) {
                const tx = offlineDB.db.transaction('verses', 'readonly');
                const store = tx.objectStore('verses');
                const countReq = store.count();
                countReq.onsuccess = () => {
                    const count = countReq.result;
                    if (chipText) {
                        if (count === 0) chipText.textContent = '📖 Not downloaded';
                        else chipText.textContent = `📖 ${count.toLocaleString()} verses`;
                    }
                };
            } else {
                if (chipText) chipText.textContent = '📖 Not downloaded';
            }
        } catch (e) {
            if (chipText) chipText.textContent = '📖 Not downloaded';
        }

        // Audio: count cached audio files
        try {
            if ('caches' in window) {
                const cache = await caches.open('quran-audio-v1');
                const keys = await cache.keys();
                const audioCount = keys.filter(r => r.url.includes('.mp3')).length;
                if (chipAudio) {
                    if (audioCount === 0) chipAudio.textContent = '🔊 Not downloaded';
                    else chipAudio.textContent = `🔊 ${audioCount} surahs`;
                }
            } else {
                if (chipAudio) chipAudio.textContent = '🔊 Not supported';
            }
        } catch (e) {
            if (chipAudio) chipAudio.textContent = '🔊 Not downloaded';
        }
    }

    // ── Clear all offline data ──
    async clearOfflineData() {
        if (!confirm('Delete ALL offline data?\n\nThis will remove all downloaded Quran text and audio. You will need internet to use the app.')) return;

        // Clear IndexedDB
        try {
            if (offlineDB.db) {
                const tx = offlineDB.db.transaction('verses', 'readwrite');
                tx.objectStore('verses').clear();
            }
        } catch (e) { console.warn('[Clear] IndexedDB clear failed:', e); }

        // Clear audio cache
        try {
            if ('caches' in window) {
                await caches.delete('quran-audio-v1');
            }
        } catch (e) { console.warn('[Clear] Cache clear failed:', e); }

        // Reset localStorage flags
        localStorage.removeItem('quran_text_complete');
        localStorage.removeItem('quran_is_synced');
        ['minshawi', 'maher', 'luhaidan'].forEach(r => {
            localStorage.removeItem(`quran_audio_complete_${r}`);
        });

        // Reset UI
        const textLbl  = document.getElementById('dl-text-label');
        const audioLbl = document.getElementById('dl-audio-label');
        const textBtn  = document.getElementById('dl-text-btn');
        const audioBtn = document.getElementById('dl-audio-btn');
        if (textLbl)  textLbl.textContent  = 'Download';
        if (audioLbl) audioLbl.textContent = 'Download';
        if (textBtn)  { textBtn.classList.remove('dl-btn-done'); textBtn.dataset.busy = 'false'; }
        if (audioBtn) { audioBtn.classList.remove('dl-btn-done'); audioBtn.dataset.busy = 'false'; }
        const textWrap  = document.getElementById('text-progress-wrap');
        const audioWrap = document.getElementById('audio-progress-wrap');
        if (textWrap)  textWrap.style.display  = 'none';
        if (audioWrap) audioWrap.style.display = 'none';

        this.getStorageUsage();
        alert('All offline data cleared.');
    }


    setupSwipeNavigation() {
        const reader = document.getElementById('reader-view');
        if (!reader) return;

        reader.addEventListener('touchstart', (e) => {
            this.swipeStartX = e.touches[0].clientX;
        }, { passive: true });

        reader.addEventListener('touchend', (e) => {
            if (!this.swipeStartX) return;

            const endX = e.changedTouches[0].clientX;
            const diffX = this.swipeStartX - endX;

            if (Math.abs(diffX) > this.swipeThreshold) {
                if (diffX > 0) {
                    // Swiped Left (RTL context) -> Next Page (if LTR app)
                    // The user said: "if he slide frrom left to right it go to the previous page 
                    // if he glkiss from right to left it goes to the next page"
                    // diffX > 0 means endX < startX -> swiped Right to Left -> NEXT
                    this.navigateToNextPage();
                } else {
                    // Swiped Left to Right -> PREV
                    this.navigateToPrevPage();
                }
            }
            this.swipeStartX = null;
        });
    }

    saveSettings() {
        localStorage.setItem('quran_settings', JSON.stringify(this.settings));
        
        // Apply immediate changes to reader if visible
        const container = document.getElementById('verses-container');
        if (container) {
            // Apply layout
            container.classList.toggle('layout-continuous', this.settings.layout === 'continuous');
            
            // Apply font size
            const arabicTexts = document.querySelectorAll('.verse-arabic');
            arabicTexts.forEach(el => el.style.fontSize = `${this.settings.fontSize}px`);
            
            // Apply translation visibility
            const translations = document.querySelectorAll('.verse-translation');
            translations.forEach(el => el.style.display = this.settings.showTranslation ? 'flex' : 'none');
        }
    }

    saveBookmarks() {
        localStorage.setItem('quran_bookmarks', JSON.stringify(this.bookmarks));
    }

    toggleBookmark(id) {
        const index = this.bookmarks.indexOf(id);
        if (index === -1) {
            this.bookmarks.push(id);
        } else {
            this.bookmarks.splice(index, 1);
        }
        this.saveBookmarks();
        this.updateBookmarkUI();
        if (document.getElementById('bookmarks-view').style.display !== 'none') {
            this.loadBookmarks(); // Refresh list if visible
        }
    }

    updateBookmarkUI() {
        const btn = document.getElementById('reader-bookmark-btn');
        if (btn) {
            btn.classList.toggle('active', this.bookmarks.includes(`page_${this.currentPage}`));
        }
    }

    navigateToNextPage() {
        if (this.currentPage < 604) {
            this.loadPage(this.currentPage + 1);
        }
    }

    navigateToPrevPage() {
        if (this.currentPage > 1) {
            this.loadPage(this.currentPage - 1);
        }
    }

    loadBookmarks() {
        const list = document.getElementById('bookmark-list');
        if (!list) return;
        
        if (this.bookmarks.length === 0) {
            list.innerHTML = '<div class="loading-surahs">No bookmarks yet. Save your favorite pages!</div>';
            return;
        }

        list.innerHTML = '';
        this.bookmarks.forEach(id => {
            if (id.startsWith('page_')) {
                const pageNum = parseInt(id.replace('page_', ''));
                const item = document.createElement('div');
                item.className = 'bookmark-item';
                item.innerHTML = `
                    <div class="surah-number">${pageNum}</div>
                    <div class="surah-info">
                        <span class="surah-name-en">Page ${pageNum}</span>
                        <span class="surah-meta">Mushaf Layout</span>
                    </div>
                `;
                item.addEventListener('click', () => this.loadPage(pageNum));
                list.appendChild(item);
            }
        });
    }

    async loadSurahList() {
        const grid = document.getElementById('surah-grid');
        
        try {
            // Check cache
            const cached = localStorage.getItem('quran_surah_list');
            if (cached) {
                this.surahs = JSON.parse(cached);
            } else {
                const response = await fetch('https://api.alquran.cloud/v1/surah');
                const data = await response.json();
                this.surahs = data.data;
                localStorage.setItem('quran_surah_list', JSON.stringify(this.surahs));
            }
            this.renderSurahList(this.surahs);
            this.checkResumeState();
        } catch (error) {
            console.error('Error loading surahs:', error);
            if (grid) grid.innerHTML = '<div class="error">Failed to load Surahs. Please check your connection.</div>';
        }
    }

    checkResumeState() {
        const lastPage = localStorage.getItem('last_read_page');
        const container = document.getElementById('resume-container');
        const nameEl = document.getElementById('resume-surah-name');
        
        if (lastPage && container && nameEl) {
            nameEl.textContent = `Page ${lastPage} — Last Position`;
            container.style.display = 'block';
            document.getElementById('resume-btn').onclick = () => this.loadPage(parseInt(lastPage));
        }
    }

    renderSurahList(surahs, matchedVerses = []) {
        const grid = document.getElementById('surah-grid');
        if (!grid) return;
        grid.innerHTML = '';

        // Render Surah Matches
        surahs.forEach(surah => {
            const card = document.createElement('div');
            card.className = 'surah-card';
            card.innerHTML = `
                <button class="surah-list-play-btn" title="Play ${surah.englishName}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                </button>
                <div class="surah-number">${surah.number}</div>
                <div class="surah-info">
                    <span class="surah-name-en">${surah.englishName}</span>
                    <span class="surah-meta">${surah.revelationType} • ${surah.numberOfAyahs} Verses</span>
                </div>
                <div class="surah-name-ar">${surah.name}</div>
            `;

            // Standard Madinah Mushaf (604 pages) Surah start pages:
            const surahPages = [
                1, 2, 50, 77, 106, 128, 151, 177, 187, 208,
                221, 235, 249, 255, 262, 267, 282, 293, 305, 312,
                322, 332, 342, 350, 359, 367, 377, 385, 396, 404,
                411, 415, 418, 428, 434, 440, 446, 453, 458, 467,
                477, 483, 489, 496, 499, 502, 507, 511, 515, 518,
                520, 523, 526, 528, 531, 534, 537, 542, 545, 549,
                551, 553, 554, 556, 558, 560, 562, 564, 566, 568,
                570, 572, 574, 575, 577, 578, 580, 582, 583, 585,
                586, 587, 587, 589, 590, 591, 591, 592, 593, 594,
                595, 595, 596, 596, 597, 597, 598, 598, 599, 599,
                600, 600, 601, 601, 601, 602, 602, 602, 603, 603,
                603, 604, 604, 604
            ];

            // Card click (not on play btn) -> open reader
            card.addEventListener('click', async (e) => {
                if (e.target.closest('.surah-list-play-btn')) return;
                const startPage = surahPages[surah.number - 1];
                await this.loadPage(startPage, surah.number);
            });
            
            // Play btn -> open reader AND auto-play
            card.querySelector('.surah-list-play-btn').addEventListener('click', async (e) => {
                e.stopPropagation();
                const startPage = surahPages[surah.number - 1];
                await this.loadPage(startPage, surah.number);
                
                setTimeout(async () => {
                    const url = this._getSurahUrl(surah.number);
                    this._currentSurahAudioUrl = url;
                    this._currentSurahId = surah.number;
                    this._playingVerse = false;
                    const audioCont = document.getElementById('audio-player-container');
                    if (audioCont) audioCont.style.display = 'block';
                    await this.loadAudioSrc(url);
                    this.audio.play()
                        .then(() => { this.isPlaying = true; this.updateAudioUI(); })
                        .catch(console.error);

                    }, 600);
            });
            grid.appendChild(card);
        });

        // Render Verse Matches
        matchedVerses.forEach(v => {
            const card = document.createElement('div');
            card.className = 'surah-card verse-match';
            card.innerHTML = `
                <div class="surah-number">${v.surah}:${v.numberInSurah}</div>
                <div class="surah-info">
                    <span class="surah-name-en">${v.surahEnglish}</span>
                    <div class="search-result-verse">${v.text}</div>
                </div>
                <div class="surah-name-ar">${v.surahName}</div>
            `;
            card.addEventListener('click', () => this.loadPage(v.page));
            grid.appendChild(card);
        });
    }


    async filterSurahs(query) {
        if (!query || query.length < 2) {
            this.renderSurahList(this.surahs);
            return;
        }

        const q = query.toLowerCase();
        
        // Filter Surah Names
        const filteredSurahs = this.surahs.filter(s => 
            s.englishName.toLowerCase().includes(q) || 
            s.name.includes(q) || 
            s.number.toString() === q
        );

        // Search Verses (if synced)
        let matchedVerses = [];
        if (localStorage.getItem('quran_is_synced') === 'true') {
            matchedVerses = await offlineDB.search(query);
            // Sort by Quranic order
            matchedVerses.sort((a, b) => {
                const [sA, vA] = a.id.split(':').map(Number);
                const [sB, vB] = b.id.split(':').map(Number);
                return sA !== sB ? sA - sB : vA - vB;
            });
            // Limit results for performance
            matchedVerses = matchedVerses.slice(0, 50);
        }

        this.renderSurahList(filteredSurahs, matchedVerses);
    }

    initInfiniteScroll() {
        // Disabled — now using page-by-page navigation with arrow buttons
    }

    _updateVisibleSurah() {
        // No-op in page mode
    }

    repositionSentinel() {
        // No-op
    }

    updatePageNavUI() {
        const display = document.getElementById('reader-page-display');
        const prevBtn = document.getElementById('reader-prev-btn');
        const nextBtn = document.getElementById('reader-next-btn');
        if (display) display.textContent = `Page ${this.currentPage} / 604`;
        if (prevBtn) prevBtn.disabled = this.currentPage <= 1;
        if (nextBtn) nextBtn.disabled = this.currentPage >= 604;
    }

    async loadPage(pageNumber, targetSurahId = null) {
        switchView('reader');

        const container = document.getElementById('verses-container');
        if (!container) return;

        // Show loading state
        container.innerHTML = '<div class="loading-surahs">Loading...</div>';
        container.scrollTop = 0;

        this.stopAudio();
        const audioCont = document.getElementById('audio-player-container');
        if (audioCont) audioCont.style.display = 'none';

        this.currentPage = pageNumber;
        localStorage.setItem('last_read_page', pageNumber);
        this.updatePageNavUI();

        try {
            let ayahs = [];
            let trAyahs = [];

            // 1. Try offline DB first
            const offlineVerses = await offlineDB.getPage(pageNumber);
            if (offlineVerses && offlineVerses.length > 0) {
                ayahs = offlineVerses.map(v => ({
                    number: v.globalId || parseInt(v.id.split(':')[1]),
                    text: v.text,
                    numberInSurah: v.numberInSurah,
                    surah: {
                        number: v.surah,
                        name: v.surahName,
                        englishName: v.surahEnglish,
                        revelationType: v.revelationType || ''
                    },
                    page: v.page,
                    juz: v.juz,
                    hizbQuarter: v.hizb
                })).sort((a, b) => a.number - b.number);
                
                // Get translation directly from the downloaded DB!
                const isFr = this.settings.language === 'fr';
                trAyahs = offlineVerses.map(v => ({
                    text: isFr ? (v.textFr || '') : (v.textEn || '')
                }));
            } else {
                // 2. Fetch from API
                const langCode = this.settings.language === 'fr' ? 'fr.hamidullah' : 'en.pickthall';
                const [arRes, trRes] = await Promise.all([
                    fetch(`https://api.alquran.cloud/v1/page/${pageNumber}/quran-uthmani`),
                    fetch(`https://api.alquran.cloud/v1/page/${pageNumber}/${langCode}`)
                ]);
                const arData = await arRes.json();
                const trData = await trRes.json();
                ayahs = arData.data.ayahs;
                trAyahs = trData.data.ayahs;
            }

            // Render page
            container.innerHTML = '';
            const pageFragment = document.createDocumentFragment();
            let lastSurahNum = null;

            ayahs.forEach((ayah, index) => {
                // Surah header whenever surah changes
                if (ayah.surah.number !== lastSurahNum) {
                    lastSurahNum = ayah.surah.number;
                    const header = document.createElement('div');
                    header.className = 'surah-page-header-webtoon';
                    header.dataset.surah = ayah.surah.number;
                    const surahNum = ayah.surah.number;
                    header.innerHTML = `
                        <div class="surah-header-inner">
                            <button class="surah-play-btn" title="Play ${ayah.surah.englishName}">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                                </svg>
                            </button>
                            <h2>${ayah.surah.name}</h2>
                        </div>
                        <div class="surah-page-meta">${ayah.surah.englishName} • ${ayah.surah.revelationType}</div>
                    `;
                    // Wire surah play button
                    header.querySelector('.surah-play-btn').addEventListener('click', (e) => {
                        e.stopPropagation();
                        const url = this._getSurahUrl(surahNum);
                        this._currentSurahAudioUrl = url;
                        this._currentSurahId = surahNum;
                        this._playingVerse = false;
                        const reciterEl = document.getElementById('audio-reciter-name');
                        if (reciterEl) {
                            const names = { minshawi: 'Al-Minshawi', maher: 'Maher Al-Muaiqly', luhaidan: 'Muhammad Al-Luhaidan' };
                            reciterEl.textContent = names[this.settings.reciter] || 'Reciter';
                        }
                        const ac = document.getElementById('audio-player-container');
                        if (ac) ac.style.display = 'block';
                        this.loadAudioSrc(url).then(() => {
                            this.audio.play()
                                .then(() => { this.isPlaying = true; this.updateAudioUI(); })
                                .catch(err => console.error('Play failed:', err));
                        });
                    });
                    pageFragment.appendChild(header);

                    // Bismillah (not for Al-Fatiha or At-Tawbah)
                    if (ayah.numberInSurah === 1 && surahNum !== 1 && surahNum !== 9) {
                        const bism = document.createElement('div');
                        bism.className = 'bismillah-page-webtoon';
                        bism.textContent = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
                        pageFragment.appendChild(bism);
                    }
                }

                // Strip leading bismillah from verse text
                let text = ayah.text;
                if (ayah.numberInSurah === 1 && ayah.surah.number !== 1) {
                    const bism = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
                    if (text.startsWith(bism)) text = text.substring(bism.length).trim();
                }

                const isContinuous = this.settings.layout === 'continuous';
                const verseDiv = document.createElement(isContinuous ? 'span' : 'div');
                verseDiv.className = 'verse-item';
                verseDiv.dataset.id    = ayah.number;
                verseDiv.dataset.surah = ayah.surah.number;
                verseDiv.dataset.verse = ayah.numberInSurah;

                if (isContinuous) {
                    verseDiv.innerHTML = `
                        <span class="verse-arabic" style="font-size:${this.settings.fontSize}px">
                            <span class="verse-text-ar">${text}</span>
                            <span class="verse-number-badge">${ayah.numberInSurah}</span>
                        </span>
                    `;
                } else {
                    verseDiv.innerHTML = `
                        <div class="verse-arabic" style="font-size:${this.settings.fontSize}px">
                            <span class="verse-text-ar">${text}</span>
                            <span class="verse-number-badge">${ayah.numberInSurah}</span>
                        </div>
                        <div class="verse-translation" style="display:${this.settings.showTranslation ? 'flex' : 'none'}">
                            <p><span class="trans-lang">${this.settings.language.toUpperCase()}:</span> ${trAyahs[index]?.text || '...'}</p>
                        </div>
                    `;
                }

                verseDiv.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.showVersePopup(ayah.number, ayah.surah.number, ayah.numberInSurah);
                });
                pageFragment.appendChild(verseDiv);
            });

            // Page marker at bottom
            const marker = document.createElement('div');
            marker.className = 'page-marker';
            marker.innerHTML = `<span>Page ${pageNumber}</span>`;
            pageFragment.appendChild(marker);

            container.appendChild(pageFragment);
            container.classList.toggle('layout-continuous', this.settings.layout === 'continuous');
            container.scrollTop = 0;

            // Update header info
            const firstAyah = ayahs[0];
            const juzInfo = document.getElementById('page-juz-info');
            const hizbInfo = document.getElementById('page-hizb-info');
            if (juzInfo) juzInfo.textContent = `Juz ${firstAyah.juz}`;
            if (hizbInfo) hizbInfo.textContent = `Hizb ${firstAyah.hizbQuarter}`;
            const surahNameDisplay = document.getElementById('reader-surah-name');
            if (surahNameDisplay) surahNameDisplay.textContent = firstAyah.surah.name;

            this.updateBookmarkUI();
            this.setupAudioPage(ayahs);

            // Scroll to target surah header if specified
            if (targetSurahId) {
                const targetHeader = container.querySelector(`.surah-page-header-webtoon[data-surah="${targetSurahId}"]`);
                if (targetHeader) {
                    targetHeader.scrollIntoView({ behavior: 'auto', block: 'start' });
                    // Prime audio for this surah
                    const url = this._getSurahUrl(targetSurahId);
                    this._currentSurahAudioUrl = url;
                    this._currentSurahId = targetSurahId;
                }
            }

        } catch (error) {
            console.error('Error loading page:', error);
            container.innerHTML = '<div class="loading-surahs" style="color:#ef4444">Failed to load. Please check your connection.</div>';
        }
    }


    // =========================================================
    // RECITER CDN MAP
    // =========================================================
    // Per-verse CDN (uses global ayah ID 1-6236)
    _getVerseUrl(ayahId, surahNum, verseNum) {
        const reciter = this.settings.reciter || 'minshawi';
        // Luhaidan verse recordings are rare on CDNs, fallback to Minshawi (very reliable)
        const map = { minshawi: 'ar.minshawi', maher: 'ar.mahermuaiqly', luhaidan: 'ar.minshawi' };
        return `https://cdn.islamic.network/quran/audio/128/${map[reciter] || 'ar.minshawi'}/${ayahId}.mp3`;
    }

    // Full surah CDN
    _getSurahUrl(surahId) {
        const reciter = this.settings.reciter || 'minshawi';
        const padded = String(surahId).padStart(3, '0');
        const surahMap = {
            // mp3quran.net is very reliable for full surahs
            minshawi: `https://server10.mp3quran.net/minsh/${padded}.mp3`,
            maher:    `https://server12.mp3quran.net/maher/${padded}.mp3`,
            luhaidan: `https://server8.mp3quran.net/lhdan/${padded}.mp3`
        };
        return surahMap[reciter] || surahMap.minshawi;
    }

    async setupAudioPage(ayahs) {
        const surahId = ayahs[0].surah.number;
        const url = this._getSurahUrl(surahId);
        this._currentSurahAudioUrl = url;
        this._currentSurahId = surahId;

        if (this.audio) {
            // Reset to full surah upon page load if not playing specific verse
            if (!this._playingVerse) {
                this.audio.src = url;
            }
            const audioCont = document.getElementById('audio-player-container');
            if (audioCont) audioCont.style.display = 'block';

            // Refresh UI info
            const titleEl = document.getElementById('audio-surah-title');
            if (titleEl) titleEl.textContent = ayahs[0].surah.englishName;

            const reciterEl = document.getElementById('audio-reciter-name');
            if (reciterEl) {
                const names = { minshawi: 'Al-Minshawi', maher: 'Maher Al-Muaiqly', luhaidan: 'Muhammad Al-Luhaidan' };
                reciterEl.textContent = names[this.settings.reciter] || 'Reciter';
            }
        }

        // Update cache button state
        this._updateCacheBtnState(url);
    }

    async setupAudio(ayahId, surahNum, verseNum) {
        if (!this.audio) this.audio = document.getElementById('quran-audio');
        if (!this.audio) return;

        // Highlighting
        document.querySelectorAll('.verse-item.active-verse').forEach(el => el.classList.remove('active-verse'));
        const verseEl = document.querySelector(`.verse-item[data-id="${ayahId}"]`);
        if (verseEl) verseEl.classList.add('active-verse');

        this._playingVerse = true;
        const url = this._getVerseUrl(ayahId, surahNum, verseNum);
        
        // Update reciter name in player (mention fallback for Luhaidan)
        const reciterEl = document.getElementById('audio-reciter-name');
        if (reciterEl) {
            if (this.settings.reciter === 'luhaidan') {
                reciterEl.textContent = 'Al-Minshawi (Fallback for Verse)';
            } else {
                const names = { minshawi: 'Al-Minshawi', maher: 'Maher Al-Muaiqly' };
                reciterEl.textContent = names[this.settings.reciter] || 'Reciter';
            }
        }

        const audioCont = document.getElementById('audio-player-container');
        if (audioCont) audioCont.style.display = 'block';

        // Fix: Use a more robust way to play
        this.audio.pause();
        await this.loadAudioSrc(url);
        
        this.audio.play()
            .then(() => { 
                this.isPlaying = true; 
                this.updateAudioUI(); 
            })
            .catch(err => {
                console.error('Audio play failed:', err);
                this.audio.src = url;
                this.audio.play().catch(e => console.error('Final attempt failed:', e));
            });
    }

    // =========================================================
    // CACHE API — load audio with offline-first strategy
    // =========================================================
    async loadAudioSrc(url) {
        if (!this.audio) return;

        if ('caches' in window) {
            try {
                const cache = await caches.open('quran-audio-v1');
                const cached = await cache.match(url);
                if (cached) {
                    console.log('[Audio] ✅ From local cache:', url);
                    const blob = await cached.blob();
                    if (this._currentObjectUrl) URL.revokeObjectURL(this._currentObjectUrl);
                    this._currentObjectUrl = URL.createObjectURL(blob);
                    this.audio.src = this._currentObjectUrl;
                    this.audio.load();
                    return;
                }
            } catch (e) { /* fall through */ }
        }

        // Not cached — stream directly and cache in background
        this.audio.src = url;
        this.audio.load();
        this._cacheAudioInBackground(url);
    }

    _cacheAudioInBackground(url) {
        if (!('caches' in window)) return;
        caches.open('quran-audio-v1').then(cache =>
            cache.match(url).then(existing => {
                if (!existing) {
                    fetch(url, { mode: 'cors' })
                        .then(resp => {
                            if (resp.ok) {
                                cache.put(url, resp);
                                console.log('[Audio] 💾 Cached for offline:', url);
                            }
                        })
                        .catch(() => {
                            console.log('[Audio] Streaming only (CORS blocked):', url);
                        });
                }
            })
        ).catch(() => {});
    }

    async toggleAudio() {
        if (!this.audio) this.audio = document.getElementById('quran-audio');
        if (!this.audio) return;

        // Force reload surah if we are NOT in verse mode but the player is pointing to something else
        if (!this._playingVerse && this.audio.src !== this._currentSurahAudioUrl && this._currentSurahAudioUrl) {
            await this.loadAudioSrc(this._currentSurahAudioUrl);
        }

        // If no source is loaded, try to load the current surah
        if (!this.audio.src || this.audio.src === window.location.href) {
            if (this._currentSurahAudioUrl) {
                await this.loadAudioSrc(this._currentSurahAudioUrl);
                this._playingVerse = false;
            } else {
                return;
            }
        }
        
        // Refresh label if not in verse mode
        if (!this._playingVerse) {
            const reciterEl = document.getElementById('audio-reciter-name');
            if (reciterEl) {
                const names = { minshawi: 'Al-Minshawi', maher: 'Maher Al-Muaiqly', luhaidan: 'Muhammad Al-Luhaidan' };
                reciterEl.textContent = names[this.settings.reciter] || 'Reciter';
            }
        }
        
        try {
            if (this.audio.paused || this.audio.ended) {
                if (this.audio.currentTime === this.audio.duration) this.audio.currentTime = 0;
                await this.audio.play();
                this.isPlaying = true;
            } else {
                this.audio.pause();
                this.isPlaying = false;
            }
            this.updateAudioUI();
        } catch (error) {
            console.error('Playback failed:', error);
            this.isPlaying = false;
            this.updateAudioUI();
        }
    }

    stopAudio() {
        if (!this.audio) return;
        this.audio.pause();
        this.audio.currentTime = 0;
        this.isPlaying = false;
        this._playingVerse = false; // Reset to surah mode
        
        // Refresh label
        const reciterEl = document.getElementById('audio-reciter-name');
        if (reciterEl) {
            const names = { minshawi: 'Al-Minshawi', maher: 'Maher Al-Muaiqly', luhaidan: 'Muhammad Al-Luhaidan' };
            reciterEl.textContent = names[this.settings.reciter] || 'Reciter';
        }

        this.updateAudioUI();
        // Remove highlighting
        document.querySelectorAll('.verse-item.active-verse').forEach(el => el.classList.remove('active-verse'));
    }

    updateAudioUI() {
        const audioCont = document.getElementById('audio-player-container');
        if (!audioCont) return;
        
        const playIcon = audioCont.querySelector('.play-icon');
        const pauseIcon = audioCont.querySelector('.pause-icon');
        if (!playIcon || !pauseIcon) return;
        
        if (this.isPlaying) {
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
            audioCont.classList.add('playing');
        } else {
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
            audioCont.classList.remove('playing');
        }
    }
}

const quranManager = new QuranManager();

// ==========================================
// NAVIGATION & UI
// ==========================================
function switchView(viewId) {
    const views = ['home', 'quran', 'reader', 'bookmarks', 'settings'];
    const el = document.getElementById(`${viewId}-view`);
    
    views.forEach(v => {
        const otherEl = document.getElementById(`${v}-view`);
        if (otherEl) otherEl.style.display = 'none';
        
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.view === viewId);
        });
    });

    if (el) {
        if (viewId === 'reader') {
            el.style.setProperty('display', 'flex', 'important');
        } else {
            el.style.display = 'block';
        }
    }

    // Widen the app-container for Quran/Reader views so content centers on desktop
    const appContainer = document.querySelector('.app-container');
    if (appContainer) {
        if (viewId === 'quran' || viewId === 'reader') {
            appContainer.classList.add('quran-wide');
        } else {
            appContainer.classList.remove('quran-wide');
        }
    }

    if (viewId === 'bookmarks') {
        quranManager.loadBookmarks();
    }

    const subtitle = document.querySelector('.app-subtitle');
    const title = document.querySelector('.app-title');
    const lang = quranManager.settings.appLanguage || 'en';
    
    const titles = {
        en: { home: "Prayer Times", quran: "The Holy Quran", bookmarks: "My Bookmarks", settings: "App Settings" },
        ar: { home: "أوقات الصلاة", quran: "القرآن الكريم", bookmarks: "المفضلات", settings: "الإعدادات" },
        fr: { home: "Horaires de Prière", quran: "Le Saint Coran", bookmarks: "Mes Favoris", settings: "Paramètres" }
    };

    const subs = {
        en: { home: "Prayer Times — Tunisia", quran: "The Holy Quran — القرآن الكريم", bookmarks: "My Bookmarks — محفوظاتي", settings: "App Settings — الإعدادات" },
        ar: { home: "أوقات الصلاة — تونس", quran: "القرآن الكريم", bookmarks: "محفوظاتي", settings: "الإعدادات" },
        fr: { home: "Heures de Prière — Tunisie", quran: "Le Saint Coran", bookmarks: "Mes Favoris", settings: "Paramètres" }
    };

    if (titles[lang][viewId]) {
        title.textContent = titles[lang][viewId];
        subtitle.textContent = subs[lang][viewId];
    }
}

function initNavigation() {
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-sidebar');
    const closeFixedBtn = document.getElementById('sidebar-close-fixed');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');

    if (!menuBtn || !sidebar || !overlay) return;

    const toggleSidebar = () => {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    };

    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSidebar();
    });
    if (closeBtn) closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSidebar();
    });
    if (closeFixedBtn) closeFixedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSidebar();
    });
    overlay.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSidebar();
    });

    // Nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const view = item.dataset.view;
            
            // Special case: "The Holy Quran" opens the Surah List (Index)
            if (view === 'quran') {
                switchView('quran');
                toggleSidebar();
                return;
            }
            
            switchView(view);
            toggleSidebar();
        });
    });
}

// ==========================================
// TUNISIAN CALCULATION PARAMETERS
// ==========================================
// Official parameters matching Adan Tunisie / Ministry of Religious Affairs
prayTimes.setMethod('MWL');
prayTimes.adjust({
    fajr: 18,
    isha: 18,
    asr: 'Standard',
});
// Official National Safety Margins (applied mathematically year-round to the solar curve)

prayTimes.tune({
    imsak: -1,
    fajr: -1,
    sunrise: -1,
    dhuhr: 7,
    asr: 0,
    maghrib: 1,
    isha: 1
});

// ==========================================
// ASTRONOMICAL PRAYER TIME CALCULATOR WRAPPER
// ==========================================
class PrayerTimeCalculator {
    constructor() {}

    /**
     * Calculate prayer times for a given date and location using PrayTimes.js
     */
    calculate(date, latitude, longitude, timezone) {
        // Get times in Float format (decimals) explicitly disabling DST (Tunisia has no DST)
        const timesObj = prayTimes.getTimes(date, [latitude, longitude], timezone, 0, 'Float');

        return {
            fajr: this.formatTimeObj(timesObj.fajr),
            sunrise: this.formatTimeObj(timesObj.sunrise),
            dhuhr: this.formatTimeObj(timesObj.dhuhr),
            asr: this.formatTimeObj(timesObj.asr),
            maghrib: this.formatTimeObj(timesObj.maghrib),
            isha: this.formatTimeObj(timesObj.isha),
        };
    }

    /**
     * Formats decimal float hours to the application's required object structure
     */
    formatTimeObj(hoursDecimal) {
        // Handle invalid time
        if (isNaN(hoursDecimal)) {
            return { hours: 0, minutes: 0, decimal: 0, formatted: "--:--" };
        }

        // Add 0.5 minutes to round properly, just like PrayTimes internal formatting
        const roundedTime = hoursDecimal + (0.5 / 60);

        // Normalize
        let hours = roundedTime % 24;
        if (hours < 0) hours += 24;

        const h = Math.floor(hours);
        const m = Math.floor((hours - h) * 60);

        let finalH = h;
        let finalM = m;
        if (finalM >= 60) {
            finalH += 1;
            finalM -= 60;
        }
        if (finalH >= 24) finalH -= 24;

        return {
            hours: finalH,
            minutes: finalM,
            decimal: hoursDecimal, // original decimal without rounding for precise countdown
            formatted: `${String(finalH).padStart(2, '0')}:${String(finalM).padStart(2, '0')}`
        };
    }
}

// ==========================================
// HIJRI DATE CALCULATION (Umm al-Qura approximation)
// ==========================================
function getHijriDate(date) {
    // Use the Intl API for Hijri calendar if available
    try {
        const formatter = new Intl.DateTimeFormat('ar-TN-u-ca-islamic', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
        return formatter.format(date);
    } catch (e) {
        // Fallback: simple approximation
        const epoch = new Date(622, 6, 16).getTime();
        const diff = date.getTime() - epoch;
        const hijriYear = Math.floor(diff / (365.25 * 24 * 3600 * 1000) * (33 / 32));
        return `${hijriYear} هـ`;
    }
}

// ==========================================
// STATE
// ==========================================
let currentGovernorate = null;
let prayerTimesData = null;
let clockInterval = null;
let currentNextPrayerKey = null;
const calculator = new PrayerTimeCalculator();

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    populateCitySelect();
    renderCitiesGrid();
    setupEventListeners();
    updateDates();
    startClock();
    
    // Quran & Nav
    initNavigation();
    quranManager.init();

    // Add SVG gradient for progress ring
    addSVGGradient();

    // Try to restore last selected city
    const saved = localStorage.getItem('selectedGovernorate');
    if (saved) {
        const gov = GOVERNORATES.find(g => g.id === saved);
        if (gov) {
            selectGovernorate(gov);
            document.getElementById('city-select').value = gov.id;
        }
    }
});

// ==========================================
// UI SETUP
// ==========================================
function populateCitySelect() {
    const select = document.getElementById('city-select');
    GOVERNORATES.forEach(gov => {
        const option = document.createElement('option');
        option.value = gov.id;
        option.textContent = `${gov.nameEn} — ${gov.nameAr}`;
        select.appendChild(option);
    });
}

function renderCitiesGrid() {
    const grid = document.getElementById('cities-grid');
    grid.innerHTML = '';
    GOVERNORATES.forEach(gov => {
        const card = document.createElement('div');
        card.className = 'city-card';
        card.dataset.id = gov.id;
        card.innerHTML = `
            <div class="city-card-name">${gov.nameEn}</div>
            <div class="city-card-name-ar">${gov.nameAr}</div>
        `;
        card.addEventListener('click', () => {
            selectGovernorate(gov);
            document.getElementById('city-select').value = gov.id;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        grid.appendChild(card);
    });

    document.getElementById('all-cities-section').style.display = 'block';
}

function setupEventListeners() {
    document.getElementById('city-select').addEventListener('change', (e) => {
        const gov = GOVERNORATES.find(g => g.id === e.target.value);
        if (gov) selectGovernorate(gov);
    });

    document.getElementById('locate-btn').addEventListener('click', detectLocation);
}

// ==========================================
// LOCATION DETECTION
// ==========================================
function detectLocation() {
    const btn = document.getElementById('locate-btn');
    btn.classList.add('loading');
    btn.querySelector('span').textContent = 'Detecting...';

    if (!navigator.geolocation) {
        btn.classList.remove('loading');
        btn.querySelector('span').textContent = 'Not Supported';
        setTimeout(() => { btn.querySelector('span').textContent = 'Detect Location'; }, 2000);
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            const closest = findClosestGovernorate(latitude, longitude);
            selectGovernorate(closest);
            document.getElementById('city-select').value = closest.id;
            btn.classList.remove('loading');
            btn.querySelector('span').textContent = 'Detect Location';
        },
        (error) => {
            console.error('Geolocation error:', error);
            btn.classList.remove('loading');
            btn.querySelector('span').textContent = 'Location Denied';
            setTimeout(() => { btn.querySelector('span').textContent = 'Detect Location'; }, 2000);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
}

function findClosestGovernorate(lat, lng) {
    let closest = GOVERNORATES[0];
    let minDist = Infinity;

    GOVERNORATES.forEach(gov => {
        const dist = haversineDistance(lat, lng, gov.lat, gov.lng);
        if (dist < minDist) {
            minDist = dist;
            closest = gov;
        }
    });

    return closest;
}

function haversineDistance(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 +
              Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
              Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toRad(deg) { return deg * Math.PI / 180; }

// ==========================================
// GOVERNORATE SELECTION & LOCAL CALCULATION
// ==========================================
function selectGovernorate(gov) {
    currentGovernorate = gov;
    localStorage.setItem('selectedGovernorate', gov.id);

    // Update UI label
    const label = document.getElementById('selected-city-label');
    label.textContent = `${gov.nameEn} — ${gov.nameAr}`;
    label.classList.add('active');

    // Highlight city card
    document.querySelectorAll('.city-card').forEach(card => {
        card.classList.toggle('selected', card.dataset.id === gov.id);
    });

    // Calculate prayer times locally
    calculateAndRender(gov);
}

function calculateAndRender(gov) {
    const today = new Date();

    // Tunisia is UTC+1 (CET). During daylight saving it can be UTC+1 still (Tunisia stopped DST).
    // We use the browser's timezone offset to be safe.
    const timezoneOffset = -today.getTimezoneOffset() / 60;

    const times = calculator.calculate(today, gov.lat, gov.lng, timezoneOffset);

    prayerTimesData = times;

    renderPrayerTimes(times);
    document.getElementById('prayer-times-section').style.display = 'block';
    document.getElementById('current-time-section').style.display = 'block';
    updateNextPrayer();
}

// ==========================================
// RENDERING
// ==========================================
function renderPrayerTimes(times) {
    const grid = document.getElementById('prayer-times-grid');
    grid.innerHTML = '';

    PRAYERS.forEach(prayer => {
        const timeData = times[prayer.key];
        const formatted = formatTime12(timeData.hours, timeData.minutes);

        const card = document.createElement('div');
        card.className = 'prayer-card';
        card.dataset.prayer = prayer.dataKey;
        card.innerHTML = `
            <div class="prayer-card-header">
                <div class="prayer-card-left">
                    <div class="prayer-card-icon">${prayer.icon}</div>
                    <div class="prayer-card-name">
                        <span class="prayer-name-en">${prayer.nameEn}</span>
                        <span class="prayer-name-ar">${prayer.nameAr}</span>
                    </div>
                </div>
                <div class="prayer-card-indicator"></div>
            </div>
            <div class="prayer-card-time">
                ${formatted.time}<span class="prayer-card-period">${formatted.period}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function formatTime12(h, m) {
    const period = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 || 12;
    return {
        time: `${hour12}:${String(m).padStart(2, '0')}`,
        period: period
    };
}

// ==========================================
// CLOCK & COUNTDOWN
// ==========================================
function startClock() {
    updateClock();
    clockInterval = setInterval(() => {
        updateClock();
        if (prayerTimesData) updateNextPrayer();
    }, 1000);
}

function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const el = document.getElementById('current-time');
    if (el) {
        const newTime = `${h}:${m}`;
        if (el.textContent !== newTime) {
            el.textContent = newTime;
        }
    }
}

function updateNextPrayer() {
    if (!prayerTimesData) return;

    const now = new Date();
    const nowDecimal = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;

    // Build prayer times list with their decimal values
    const prayerOrder = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
    const prayerTimes = prayerOrder.map(key => ({
        key,
        decimal: prayerTimesData[key].decimal,
        hours: prayerTimesData[key].hours,
        minutes: prayerTimesData[key].minutes
    }));

    let nextPrayer = null;
    let currentPrayer = null;

    for (let i = 0; i < prayerTimes.length; i++) {
        if (nowDecimal < prayerTimes[i].decimal) {
            nextPrayer = prayerTimes[i];
            currentPrayer = i > 0 ? prayerTimes[i - 1] : prayerTimes[prayerTimes.length - 1];
            break;
        }
    }

    // If no next prayer found today, next is tomorrow's Fajr
    if (!nextPrayer) {
        nextPrayer = { ...prayerTimes[0], decimal: prayerTimes[0].decimal + 24 };
        currentPrayer = prayerTimes[prayerTimes.length - 1];
    }

    // Update next prayer name
    const prayerInfo = PRAYERS.find(p => p.key === nextPrayer.key);
    const nameEl = document.getElementById('next-prayer-name');
    const countdownEl = document.getElementById('next-prayer-countdown');

    // ONLY UPDATE ON PRAYER CHANGE
    if (currentNextPrayerKey !== nextPrayer.key) {
        currentNextPrayerKey = nextPrayer.key;
        
        if (prayerInfo && nameEl) {
            nameEl.textContent = `${prayerInfo.nameEn} — ${prayerInfo.nameAr}`;
        }

        // Highlight active prayer card
        const allCards = document.querySelectorAll('.prayer-card');
        if (allCards.length > 0) {
            allCards.forEach(card => card.classList.remove('active'));
            const activeCard = document.querySelector(`.prayer-card[data-prayer="${nextPrayer.key}"]`);
            if (activeCard) activeCard.classList.add('active');
        }
    }

    // Calculate countdown
    let diffHours = nextPrayer.decimal - nowDecimal;
    if (diffHours < 0) diffHours += 24;

    const totalSeconds = Math.floor(diffHours * 3600);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    if (countdownEl) {
        const newCountdown = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        // Only update textContent if it actually changed to save DOM operations
        if (countdownEl.textContent !== newCountdown) {
            countdownEl.textContent = newCountdown;
        }
    }

    // Update progress ring
    let currentDecimal = currentPrayer ? currentPrayer.decimal : 0;
    if (currentDecimal > nowDecimal) currentDecimal -= 24;
    const totalDuration = nextPrayer.decimal - currentDecimal;
    const elapsed = nowDecimal - currentDecimal;
    const progress = Math.min(Math.max(elapsed / totalDuration, 0), 1);

    const circle = document.getElementById('progress-ring-fill');
    if (circle) {
        const circumference = 2 * Math.PI * 90;
        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = circumference * (1 - progress);
    }
}

// ==========================================
// DATE DISPLAY
// ==========================================
function updateDates() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('gregorian-date').textContent = now.toLocaleDateString('en-US', options);

    // Hijri date
    const hijri = getHijriDate(now);
    document.getElementById('hijri-date').textContent = hijri;
}

// ==========================================
// SVG GRADIENT FOR PROGRESS RING
// ==========================================
function addSVGGradient() {
    const svg = document.querySelector('.progress-ring');
    if (svg) {
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        gradient.setAttribute('id', 'goldGradient');
        gradient.setAttribute('x1', '0%');
        gradient.setAttribute('y1', '0%');
        gradient.setAttribute('x2', '100%');
        gradient.setAttribute('y2', '100%');

        const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop1.setAttribute('offset', '0%');
        stop1.setAttribute('stop-color', '#f0d078');

        const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop2.setAttribute('offset', '50%');
        stop2.setAttribute('stop-color', '#d4a341');

        const stop3 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop3.setAttribute('offset', '100%');
        stop3.setAttribute('stop-color', '#a67c2e');

        gradient.appendChild(stop1);
        gradient.appendChild(stop2);
        gradient.appendChild(stop3);
        defs.appendChild(gradient);
        svg.insertBefore(defs, svg.firstChild);
    }
}
