/**
 * 「今天穿什麼」日系穿搭決策官網 - 全站共用原生腳本 (script.js)
 * 架構原則：100% 純原生 Vanilla JavaScript，零外部框架依賴
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. 全站狀態儲存鍵名與預設結構 (預留跨頁 localStorage 狀態管理中心)
     ========================================================================== */
  const STORAGE_KEY = 'wtw_jp_user_state';

  const DEFAULT_USER_STATE = {
    selectedWardrobeIds: [],
    hairProfile: {
      length: '中長髮',
      color: '深黑棕'
    },
    selectedStyle: 'ojousama',
    autoTriggerRandom: false
  };

  function getUserState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_USER_STATE };
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_USER_STATE,
        ...parsed,
        hairProfile: {
          ...DEFAULT_USER_STATE.hairProfile,
          ...(parsed.hairProfile || {})
        }
      };
    } catch (error) {
      console.warn('讀取 localStorage 狀態失敗，已重置為預設值:', error);
      return { ...DEFAULT_USER_STATE };
    }
  }

  function saveUserState(partialState) {
    try {
      const current = getUserState();
      const nextState = {
        ...current,
        ...partialState
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
      return nextState;
    } catch (error) {
      console.warn('寫入 localStorage 狀態失敗:', error);
      return getUserState();
    }
  }

  /* ==========================================================================
     2. 手機版頂部導覽列漢堡選單開合與跨頁 .active 自動偵測
     ========================================================================== */
  function initNavigation() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const primaryNav = document.getElementById('primary-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    // 自動比對當前檔名並標記 .active
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach((link) => {
      const linkHref = link.getAttribute('href');
      if (linkHref === currentPath) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });

    if (!hamburgerBtn || !primaryNav) return;

    function closeMobileMenu() {
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      primaryNav.classList.remove('is-open');
    }

    function toggleMobileMenu() {
      const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      hamburgerBtn.setAttribute('aria-expanded', String(!isExpanded));
      primaryNav.classList.toggle('is-open', !isExpanded);
    }

    hamburgerBtn.addEventListener('click', toggleMobileMenu);

    // 點擊導覽連結後自動收合手機選單
    navLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    // 點擊頁面其他空白處自動收合選單
    document.addEventListener('click', (event) => {
      const isClickInside =
        primaryNav.contains(event.target) || hamburgerBtn.contains(event.target);
      if (!isClickInside && primaryNav.classList.contains('is-open')) {
        closeMobileMenu();
      }
    });

    // 視窗寬度拉大超過 768px 時自動重置選單狀態
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        closeMobileMenu();
      }
    });
  }

  /* ==========================================================================
     3. 首頁微互動預留與基礎抽卡預覽邏輯
     ========================================================================== */
  const HOME_SAMPLE_OUTFITS = [
    {
      styleId: 'ojousama',
      styleName: '日系千金風 Ojou-sama',
      tempTag: '舒適 20–27°C',
      top: {
        name: '蝴蝶結雪紡襯衫',
        image: 'img/item-top-ribbon-blouse.png',
        alt: '手繪日系米白色蝴蝶結雪紡襯衫插畫'
      },
      bottom: {
        name: '格紋百褶短裙',
        image: 'img/item-btm-pleated-mini.png',
        alt: '手繪日系學院風高腰百褶短裙插畫'
      },
      accessory: {
        name: '厚底瑪莉珍鞋',
        image: 'img/item-acc-platform-maryjane.png',
        alt: '手繪日系亮面厚底瑪莉珍皮鞋插畫'
      }
    },
    {
      styleId: 'vintage',
      styleName: '日系古著 Furugi',
      tempTag: '微涼 15–19°C',
      top: {
        name: '復古印花大學 T',
        image: 'img/item-top-vintage-sweatshirt.png',
        alt: '手繪日系美式復古印花寬鬆大學T插畫'
      },
      bottom: {
        name: '寬鬆直筒長褲',
        image: 'img/item-btm-wide-trousers.png',
        alt: '手繪日系卡其色寬鬆直筒休閒長褲插畫'
      },
      accessory: {
        name: '帆布托特包',
        image: 'img/item-acc-canvas-tote.png',
        alt: '手繪日系文青風大容量帆布托特包插畫'
      }
    },
    {
      styleId: 'jirai',
      styleName: '地雷系 Jirai Kei',
      tempTag: '舒適 20–27°C',
      top: {
        name: '蕾絲領結襯衫',
        image: 'img/item-top-lace-blouse.png',
        alt: '手繪日系甜酷風黑色蕾絲領結襯衫插畫'
      },
      bottom: {
        name: '高腰吊帶百褶短裙',
        image: 'img/item-btm-suspender-skirt.png',
        alt: '手繪日系高腰雙排扣吊帶百褶短裙插畫'
      },
      accessory: {
        name: '厚底短靴',
        image: 'img/item-acc-platform-boots.png',
        alt: '手繪日系個性厚底綁帶短靴插畫'
      }
    },
    {
      styleId: 'date',
      styleName: '日系約會穿搭 Date Look',
      tempTag: '微涼 15–19°C',
      top: {
        name: '軟糯針織開襟衫',
        image: 'img/item-out-knit-cardigan.png',
        alt: '手繪日系溫柔奶油色軟糯針織開襟衫插畫'
      },
      bottom: {
        name: '碎花魚尾長裙',
        image: 'img/item-btm-floral-mermaid.png',
        alt: '手繪日系法式浪漫碎花魚尾長裙插畫'
      },
      accessory: {
        name: '貝蕾帽與小肩包',
        image: 'img/item-acc-beret-bag.png',
        alt: '手繪日系羊毛貝蕾帽與精緻小肩背包組合插畫'
      }
    }
  ];

  function initHomePageInteractions() {
    const heroRandomBtn = document.getElementById('hero-random-btn');
    const shuffleBtn = document.getElementById('shuffle-inspiration-btn');
    const applySampleBtn = document.getElementById('apply-inspiration-btn');

    let currentSampleIndex = 0;

    // 首頁「懶人一鍵隨機穿」按鈕：設定旗標後跳轉至 contact.html
    if (heroRandomBtn) {
      heroRandomBtn.addEventListener('click', (event) => {
        event.preventDefault();
        saveUserState({ autoTriggerRandom: true });
        window.location.href = 'contact.html';
      });
    }

    // 首頁「今日靈感抽卡機」渲染更新
    function renderInspirationCard(index) {
      const sample = HOME_SAMPLE_OUTFITS[index];
      if (!sample) return;

      const styleBadge = document.getElementById('insp-style-badge');
      const tempBadge = document.getElementById('insp-temp-badge');
      const topImg = document.getElementById('insp-top-img');
      const topName = document.getElementById('insp-top-name');
      const btmImg = document.getElementById('insp-btm-img');
      const btmName = document.getElementById('insp-btm-name');
      const accImg = document.getElementById('insp-acc-img');
      const accName = document.getElementById('insp-acc-name');

      if (styleBadge) styleBadge.textContent = sample.styleName;
      if (tempBadge) tempBadge.textContent = sample.tempTag;

      if (topImg) {
        topImg.src = sample.top.image;
        topImg.alt = sample.top.alt;
      }
      if (topName) topName.textContent = sample.top.name;

      if (btmImg) {
        btmImg.src = sample.bottom.image;
        btmImg.alt = sample.bottom.alt;
      }
      if (btmName) btmName.textContent = sample.bottom.name;

      if (accImg) {
        accImg.src = sample.accessory.image;
        accImg.alt = sample.accessory.alt;
      }
      if (accName) accName.textContent = sample.accessory.name;
    }

    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', () => {
        currentSampleIndex = (currentSampleIndex + 1) % HOME_SAMPLE_OUTFITS.length;
        renderInspirationCard(currentSampleIndex);
      });
    }

    if (applySampleBtn) {
      applySampleBtn.addEventListener('click', (event) => {
        event.preventDefault();
        const chosenStyle = HOME_SAMPLE_OUTFITS[currentSampleIndex].styleId;
        saveUserState({
          selectedStyle: chosenStyle,
          autoTriggerRandom: false
        });
        window.location.href = 'contact.html';
      });
    }
  }

  /* ==========================================================================
     4. 全站初始化入口
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHomePageInteractions();
  });
})();