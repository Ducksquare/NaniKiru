/**
 * 「今天穿什麼」日系穿搭決策官網 - 全站共用原生腳本 (script.js)
 * 架構原則：100% 純原生 Vanilla JavaScript，零外部框架依賴
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. 全站預設資料庫 (18 件手繪單品、7 大日系風格、髮型建議矩陣)
     ========================================================================== */
  const WARDROBE_CATALOG = [
    // 上衣 (5 件)
    {
      id: 'top-ribbon-blouse',
      name: '蝴蝶結雪紡襯衫',
      category: 'top',
      styles: ['ojousama', 'date', 'jirai'],
      temps: ['comfy', 'cool', 'cold', 'ignore'],
      image: 'img/item-top-ribbon-blouse.png',
      alt: '手繪日系米白色蝴蝶結雪紡襯衫插畫'
    },
    {
      id: 'top-knit-sweater',
      name: '素色圓領針織衫',
      category: 'top',
      styles: ['minimalist', 'date', 'ojousama'],
      temps: ['cool', 'cold', 'ignore'],
      image: 'img/item-top-knit-sweater.png',
      alt: '手繪日系燕麥色圓領素色針織毛衣插畫'
    },
    {
      id: 'top-cropped-tee',
      name: '短版修身短袖 T',
      category: 'top',
      styles: ['gyaru', 'sporty', 'minimalist'],
      temps: ['hot', 'comfy', 'ignore'],
      image: 'img/item-top-cropped-tee.png',
      alt: '手繪日系澀谷風短版修身羅紋短袖上衣插畫'
    },
    {
      id: 'top-vintage-sweatshirt',
      name: '復古印花大學 T',
      category: 'top',
      styles: ['vintage', 'sporty'],
      temps: ['comfy', 'cool', 'cold', 'ignore'],
      image: 'img/item-top-vintage-sweatshirt.png',
      alt: '手繪日系美式復古印花寬鬆大學T插畫'
    },
    {
      id: 'top-lace-blouse',
      name: '蕾絲領結襯衫',
      category: 'top',
      styles: ['jirai', 'ojousama', 'date'],
      temps: ['hot', 'comfy', 'cool', 'ignore'],
      image: 'img/item-top-lace-blouse.png',
      alt: '手繪日系甜酷風黑色蕾絲領結襯衫插畫'
    },

    // 下身／連身 (5 件)
    {
      id: 'btm-pleated-mini',
      name: '格紋百褶短裙',
      category: 'bottom',
      styles: ['ojousama', 'gyaru', 'jirai'],
      temps: ['hot', 'comfy', 'cool', 'ignore'],
      image: 'img/item-btm-pleated-mini.png',
      alt: '手繪日系學院風高腰百褶短裙插畫'
    },
    {
      id: 'btm-wide-trousers',
      name: '寬鬆直筒長褲',
      category: 'bottom',
      styles: ['minimalist', 'vintage', 'sporty'],
      temps: ['hot', 'comfy', 'cool', 'cold', 'ignore'],
      image: 'img/item-btm-wide-trousers.png',
      alt: '手繪日系卡其色寬鬆直筒休閒長褲插畫'
    },
    {
      id: 'btm-suspender-skirt',
      name: '高腰吊帶百褶短裙',
      category: 'bottom',
      styles: ['jirai', 'ojousama', 'gyaru'],
      temps: ['hot', 'comfy', 'cool', 'ignore'],
      image: 'img/item-btm-suspender-skirt.png',
      alt: '手繪日系高腰雙排扣吊帶百褶短裙插畫'
    },
    {
      id: 'btm-cargo-joggers',
      name: '工裝縮口長褲',
      category: 'bottom',
      styles: ['sporty', 'vintage', 'gyaru'],
      temps: ['hot', 'comfy', 'cool', 'cold', 'ignore'],
      image: 'img/item-btm-cargo-joggers.png',
      alt: '手繪日系街頭感多口袋工裝縮口褲插畫'
    },
    {
      id: 'btm-floral-mermaid',
      name: '碎花魚尾長裙',
      category: 'bottom',
      styles: ['date', 'ojousama', 'minimalist'],
      temps: ['hot', 'comfy', 'cool', 'cold', 'ignore'],
      image: 'img/item-btm-floral-mermaid.png',
      alt: '手繪日系法式浪漫碎花魚尾長裙插畫'
    },

    // 外套 (4 件)
    {
      id: 'out-tweed-jacket',
      name: '小香風粗花呢外套',
      category: 'outer',
      styles: ['ojousama', 'date', 'jirai'],
      temps: ['cool', 'cold', 'ignore'],
      image: 'img/item-out-tweed-jacket.png',
      alt: '手繪日系千金風滾邊小香風粗花呢短外套插畫'
    },
    {
      id: 'out-trench-coat',
      name: '經典長版風衣',
      category: 'outer',
      styles: ['minimalist', 'vintage', 'ojousama'],
      temps: ['cool', 'cold', 'ignore'],
      image: 'img/item-out-trench-coat.png',
      alt: '手繪日系簡約風雙排扣卡其長版風衣外套插畫'
    },
    {
      id: 'out-zip-hoodie',
      name: '寬鬆拉鍊連帽外套',
      category: 'outer',
      styles: ['sporty', 'gyaru', 'vintage'],
      temps: ['comfy', 'cool', 'cold', 'ignore'],
      image: 'img/item-out-zip-hoodie.png',
      alt: '手繪日系灰色寬鬆拉鍊連帽休閒外套插畫'
    },
    {
      id: 'out-knit-cardigan',
      name: '軟糯針織開襟衫',
      category: 'outer',
      styles: ['date', 'minimalist', 'ojousama', 'jirai'],
      temps: ['comfy', 'cool', 'cold', 'ignore'],
      image: 'img/item-out-knit-cardigan.png',
      alt: '手繪日系溫柔奶油色軟糯針織開襟衫插畫'
    },

    // 鞋包配件 (4 件)
    {
      id: 'acc-platform-maryjane',
      name: '厚底瑪莉珍鞋',
      category: 'accessory',
      styles: ['ojousama', 'jirai', 'date'],
      temps: ['hot', 'comfy', 'cool', 'cold', 'ignore'],
      image: 'img/item-acc-platform-maryjane.png',
      alt: '手繪日系亮面厚底瑪莉珍皮鞋插畫'
    },
    {
      id: 'acc-canvas-tote',
      name: '大容量帆布托特包',
      category: 'accessory',
      styles: ['minimalist', 'sporty', 'vintage'],
      temps: ['hot', 'comfy', 'cool', 'cold', 'ignore'],
      image: 'img/item-acc-canvas-tote.png',
      alt: '手繪日系文青風大容量帆布托特包插畫'
    },
    {
      id: 'acc-platform-boots',
      name: '厚底綁帶短靴',
      category: 'accessory',
      styles: ['gyaru', 'jirai', 'sporty'],
      temps: ['comfy', 'cool', 'cold', 'ignore'],
      image: 'img/item-acc-platform-boots.png',
      alt: '手繪日系個性厚底綁帶短靴插畫'
    },
    {
      id: 'acc-beret-bag',
      name: '貝蕾帽與小肩包',
      category: 'accessory',
      styles: ['date', 'vintage', 'ojousama', 'minimalist'],
      temps: ['comfy', 'cool', 'cold', 'ignore'],
      image: 'img/item-acc-beret-bag.png',
      alt: '手繪日系羊毛貝蕾帽與精緻小肩背包組合插畫'
    }
  ];

  const STYLE_GUIDES = {
    ojousama: {
      name: '日系千金風 Ojou-sama',
      tip: '將雪紡襯衫下擺紮進高腰百褶短裙中，搭配中筒白襪與厚底瑪莉珍鞋，能立刻拉長腿部比例並展現名媛氣質！'
    },
    minimalist: {
      name: '日系簡約 Minimalist',
      tip: '全身維持在 3 種以內的大地或奶油色系，透過針織與風衣的材質對比營造日雜鬆弛高級感。'
    },
    gyaru: {
      name: '澀谷辣妹 Shibuya Gyaru',
      tip: '運用「上短下辣」黃金比例法則，露出腰線搭配厚底短靴，視覺腿長瞬間再加 5 公分！'
    },
    vintage: {
      name: '日系古著 Furugi',
      tip: '寬鬆衛衣內搭一件微露領口的小白 T，再戴上貝蕾帽就能穿出下北澤文青的層次街頭味。'
    },
    jirai: {
      name: '地雷系 Jirai Kei',
      tip: '黑粉撞色是靈魂關鍵！搭配雙馬尾或緞帶髮飾與厚底瑪莉珍鞋，甜美與個性反差感一次到位。'
    },
    sporty: {
      name: '日系休閒運動 Casual Sporty',
      tip: '寬鬆連帽上衣配工裝縮口褲，把褲管微微抽皺露出腳踝或襪子邊緣，俐落又有 City Girl 率性感。'
    },
    date: {
      name: '日系約會穿搭 Date Look',
      tip: '軟糯針織開襟衫微露鎖骨線條，搭配搖曳的魚尾長裙與小巧肩背包，溫柔好感度直接拉滿。'
    }
  };

  const TEMP_LABELS = {
    hot: '☀️ 炎熱（高於 28°C）',
    comfy: '🌤️ 舒適（20–27°C）',
    cool: '🍃 微涼（15–19°C）',
    cold: '❄️ 寒冷（低於 15°C）',
    ignore: '✨ 不怕冷不怕熱，好看就好'
  };

  /* ==========================================================================
     2. localStorage 跨頁狀態管理中心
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
        selectedWardrobeIds: Array.isArray(parsed.selectedWardrobeIds)
          ? parsed.selectedWardrobeIds
          : [],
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

  function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  /* ==========================================================================
     3. 全站導覽列漢堡選單開合與跨頁 .active 自動偵測
     ========================================================================== */
  function initNavigation() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const primaryNav = document.getElementById('primary-nav');
    const navLinks = document.querySelectorAll('.nav-link');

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

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (event) => {
      const isClickInside =
        primaryNav.contains(event.target) || hamburgerBtn.contains(event.target);
      if (!isClickInside && primaryNav.classList.contains('is-open')) {
        closeMobileMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        closeMobileMenu();
      }
    });
  }

  /* ==========================================================================
     4. 首頁 (index.html) 互動控制器
     ========================================================================== */
  function initHomePageInteractions() {
    const heroRandomBtn = document.getElementById('hero-random-btn');
    const shuffleBtn = document.getElementById('shuffle-inspiration-btn');
    const applySampleBtn = document.getElementById('apply-inspiration-btn');

    if (!heroRandomBtn && !shuffleBtn && !applySampleBtn) return;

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

    let currentSampleIndex = 0;

    if (heroRandomBtn) {
      heroRandomBtn.addEventListener('click', (event) => {
        event.preventDefault();
        saveUserState({ autoTriggerRandom: true });
        window.location.href = 'contact.html';
      });
    }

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
     5. 衣櫃頁 (team.html) 互動控制器：髮型單選、分類篩選、單品勾選與統計列
     ========================================================================== */
  function initWardrobePageInteractions() {
    const wardrobeGrid = document.getElementById('wardrobe-grid');
    if (!wardrobeGrid) return;

    const hairOptionBtns = document.querySelectorAll('.hair-option-btn');
    const hairSaveStatus = document.getElementById('hair-save-status');
    const categoryTabBtns = document.querySelectorAll('.category-tab-btn');
    const itemCards = document.querySelectorAll('.wardrobe-item-card');
    const countDisplay = document.getElementById('selected-wardrobe-count');
    const clearBtn = document.getElementById('clear-wardrobe-btn');

    let userState = getUserState();

    // 同步髮型按鈕 UI
    function renderHairProfileUI() {
      hairOptionBtns.forEach((btn) => {
        const type = btn.getAttribute('data-hair-type');
        const value = btn.getAttribute('data-value');
        const isSelected = userState.hairProfile[type] === value;

        btn.setAttribute('aria-pressed', String(isSelected));
        btn.classList.toggle('btn-primary', isSelected);
        btn.classList.toggle('btn-outline', !isSelected);
      });
    }

    // 同步單品卡片勾選狀態與底部計數
    function renderWardrobeSelectionUI() {
      const selectedSet = new Set(userState.selectedWardrobeIds);

      itemCards.forEach((card) => {
        const itemId = card.getAttribute('data-item-id');
        const badge = card.querySelector('.wardrobe-check-badge');
        const isChecked = selectedSet.has(itemId);

        card.classList.toggle('is-selected', isChecked);
        card.setAttribute('aria-checked', String(isChecked));

        if (badge) {
          badge.textContent = isChecked ? '✓ 已在衣櫃中' : '＋ 點擊加入衣櫃';
        }
      });

      if (countDisplay) {
        countDisplay.textContent = String(userState.selectedWardrobeIds.length);
      }
    }

    // 切換單一單品勾選
    function toggleWardrobeItem(card) {
      const itemId = card.getAttribute('data-item-id');
      if (!itemId) return;

      const selectedSet = new Set(userState.selectedWardrobeIds);
      if (selectedSet.has(itemId)) {
        selectedSet.delete(itemId);
      } else {
        selectedSet.add(itemId);
      }

      userState = saveUserState({
        selectedWardrobeIds: Array.from(selectedSet)
      });
      renderWardrobeSelectionUI();
    }

    // 1. 髮長 & 髮色點擊事件
    hairOptionBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-hair-type');
        const value = btn.getAttribute('data-value');
        if (!type || !value) return;

        userState = saveUserState({
          hairProfile: {
            ...userState.hairProfile,
            [type]: value
          }
        });
        renderHairProfileUI();

        if (hairSaveStatus) {
          hairSaveStatus.textContent = `✓ 已更新：${userState.hairProfile.length} × ${userState.hairProfile.color}`;
        }
      });
    });

    // 2. 5 大分類頁籤篩選事件
    categoryTabBtns.forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const targetCategory = tabBtn.getAttribute('data-category');

        categoryTabBtns.forEach((btn) => {
          const active = btn === tabBtn;
          btn.classList.toggle('active', active);
          btn.classList.toggle('btn-primary', active);
          btn.classList.toggle('btn-outline', !active);
          btn.setAttribute('aria-selected', String(active));
        });

        itemCards.forEach((card) => {
          const itemCategory = card.getAttribute('data-category');
          const shouldShow = targetCategory === 'all' || itemCategory === targetCategory;
          card.hidden = !shouldShow;
        });
      });
    });

    // 3. 單品卡片點擊與鍵盤無障礙切換
    itemCards.forEach((card) => {
      card.addEventListener('click', () => {
        toggleWardrobeItem(card);
      });

      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleWardrobeItem(card);
        }
      });
    });

    // 4. 清空重選按鈕
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        userState = saveUserState({ selectedWardrobeIds: [] });
        renderWardrobeSelectionUI();
      });
    }

    // 初始化頁面既有儲存狀態
    renderHairProfileUI();
    renderWardrobeSelectionUI();
  }

  /* ==========================================================================
     6. 風格圖鑑頁 (services.html) 互動控制器
     ========================================================================== */
  function initServicesPageInteractions() {
    const styleBtns = document.querySelectorAll('.select-style-btn');
    if (!styleBtns.length) return;

    styleBtns.forEach((btn) => {
      btn.addEventListener('click', (event) => {
        event.preventDefault();
        const styleId = btn.getAttribute('data-style-id') || 'ojousama';
        saveUserState({
          selectedStyle: styleId,
          autoTriggerRandom: false
        });
        window.location.href = 'contact.html';
      });
    });
  }

  /* ==========================================================================
     7. 智慧穿搭生成器頁 (contact.html) 互動控制器與配對演算法
     ========================================================================== */
  function initGeneratorPageInteractions() {
    const generateBtn = document.getElementById('generate-outfit-btn');
    if (!generateBtn) return;

    const fullRandomBtn = document.getElementById('full-random-outfit-btn');
    const rerollBtn = document.getElementById('reroll-outfit-btn');
    const tempBtns = document.querySelectorAll('.temp-option-btn');
    const styleBtns = document.querySelectorAll('.style-option-btn');
    const hairIntentBtns = document.querySelectorAll('.hair-intent-btn');
    const wardrobeStatusTag = document.getElementById('generator-wardrobe-status');

    let userState = getUserState();
    let currentTemp = 'comfy';
    let currentStyle = userState.selectedStyle || 'ojousama';
    let currentHairIntent = 'tie';

    if (wardrobeStatusTag) {
      wardrobeStatusTag.textContent = `衣櫃已選 ${userState.selectedWardrobeIds.length} 件`;
    }

    function syncRadioButtons(buttons, dataAttr, activeVal) {
      buttons.forEach((btn) => {
        const isMatch = btn.getAttribute(dataAttr) === activeVal;
        btn.setAttribute('aria-pressed', String(isMatch));
        btn.classList.toggle('btn-primary', isMatch);
        btn.classList.toggle('btn-outline', !isMatch);
      });
    }

    function buildHairAdvice(length, color, intent) {
      let resolvedIntent = intent;
      if (intent === 'random') {
        resolvedIntent = pickRandom(['tie', 'down']);
      }

      if (resolvedIntent === 'self') {
        return '今日髮型由你自由發揮 ✨';
      }

      if (resolvedIntent === 'tie') {
        if (length === '短髮') {
          return `短髮 × ${color}：推薦綁起俏皮的「半丸子頭」或用日系彩色一字夾固定瀏海側邊，清爽又有精神！`;
        }
        if (length === '中長髮') {
          return `中長髮 × ${color}：推薦「低丸子頭搭配大腸圈」或「公主半紮髮＋絲絨蝴蝶結髮夾」，營造日系慵懶空氣感！`;
        }
        return `長髮 × ${color}：推薦「高馬尾搭配緞帶髮圈」或「雙股編髮低馬尾」，能平衡上衣層次並修飾臉型輪廓！`;
      }

      // resolvedIntent === 'down'
      if (length === '短髮') {
        return `短髮 × ${color}：建議用電棒夾出「髮尾微外翹」或「日系內彎鮑伯頭」，擦一點髮油呈現濕潤透明感！`;
      }
      if (length === '中長髮') {
        return `中長髮 × ${color}：推薦自然披肩搭配「八字瀏海微捲」，耳側別上珍珠小髮夾就能溫柔又上鏡！`;
      }
      return `長髮 × ${color}：建議打造「日系蓬鬆大波浪捲髮」，讓長髮自然垂落肩前，氛圍感滿分！`;
    }

    function selectPartItem(category, styleId, tempId, userOwnedSet) {
      const ownedItems = WARDROBE_CATALOG.filter(
        (item) => item.category === category && userOwnedSet.has(item.id)
      );
      const allCategoryItems = WARDROBE_CATALOG.filter(
        (item) => item.category === category
      );

      // 1. 優先從用戶衣櫃找同時符合風格與氣溫的單品
      const ownedExact = ownedItems.filter(
        (item) => item.styles.includes(styleId) && item.temps.includes(tempId)
      );
      if (ownedExact.length > 0) {
        return { item: pickRandom(ownedExact), isFromWardrobe: true };
      }

      // 2. 其次從用戶衣櫃找符合氣溫的百搭單品
      const ownedTempMatch = ownedItems.filter((item) => item.temps.includes(tempId));
      if (ownedTempMatch.length > 0) {
        return { item: pickRandom(ownedTempMatch), isFromWardrobe: true };
      }

      // 3. 缺件時從全站單品庫自動補齊符合風格與氣溫的單品
      const catalogExact = allCategoryItems.filter(
        (item) => item.styles.includes(styleId) && item.temps.includes(tempId)
      );
      if (catalogExact.length > 0) {
        return { item: pickRandom(catalogExact), isFromWardrobe: false };
      }

      // 4. 最後保底回傳符合風格或同分類單品
      const catalogStyle = allCategoryItems.filter((item) => item.styles.includes(styleId));
      return {
        item: pickRandom(catalogStyle.length > 0 ? catalogStyle : allCategoryItems),
        isFromWardrobe: false
      };
    }

    function renderOutfitResult() {
      userState = getUserState();
      const userOwnedSet = new Set(userState.selectedWardrobeIds);
      const styleKeys = Object.keys(STYLE_GUIDES);
      const effectiveStyle =
        currentStyle === 'random' ? pickRandom(styleKeys) : currentStyle;
      const guide = STYLE_GUIDES[effectiveStyle] || STYLE_GUIDES.ojousama;

      const topPick = selectPartItem('top', effectiveStyle, currentTemp, userOwnedSet);
      const btmPick = selectPartItem('bottom', effectiveStyle, currentTemp, userOwnedSet);
      const accPick = selectPartItem('accessory', effectiveStyle, currentTemp, userOwnedSet);

      // 外套邏輯：微涼/寒冷必搭；舒適/好看就好依風格決定；炎熱不搭外套
      const needOuter =
        currentTemp === 'cool' ||
        currentTemp === 'cold' ||
        (currentTemp !== 'hot' && ['ojousama', 'minimalist', 'date'].includes(effectiveStyle));
      const outPick = needOuter
        ? selectPartItem('outer', effectiveStyle, currentTemp, userOwnedSet)
        : null;

      // 更新徽章
      const styleBadge = document.getElementById('result-style-badge');
      const tempBadge = document.getElementById('result-temp-badge');
      if (styleBadge) styleBadge.textContent = guide.name;
      if (tempBadge) tempBadge.textContent = TEMP_LABELS[currentTemp] || TEMP_LABELS.comfy;

      // 更新單品格位
      function updateSlot(prefix, pickObj) {
        const imgEl = document.getElementById(`result-${prefix}-img`);
        const nameEl = document.getElementById(`result-${prefix}-name`);
        const srcEl = document.getElementById(`result-${prefix}-source`);
        if (imgEl) {
          imgEl.src = pickObj.item.image;
          imgEl.alt = pickObj.item.alt;
        }
        if (nameEl) nameEl.textContent = pickObj.item.name;
        if (srcEl) {
          srcEl.textContent = pickObj.isFromWardrobe ? '✓ 你的衣櫃單品' : '✨ 全站推薦補齊';
          srcEl.style.backgroundColor = pickObj.isFromWardrobe ? '#E3F6F7' : '#FFF0F3';
        }
      }

      updateSlot('top', topPick);
      updateSlot('btm', btmPick);
      updateSlot('acc', accPick);

      const outerSlot = document.getElementById('result-slot-outer');
      if (outerSlot) {
        if (outPick) {
          outerSlot.hidden = false;
          updateSlot('out', outPick);
        } else {
          outerSlot.hidden = true;
        }
      }

      // 更新缺件補齊提示橫幅
      const fallbackNotice = document.getElementById('result-fallback-notice');
      if (fallbackNotice) {
        const missingParts = [];
        if (!topPick.isFromWardrobe) missingParts.push('上衣');
        if (!btmPick.isFromWardrobe) missingParts.push('下身');
        if (outPick && !outPick.isFromWardrobe) missingParts.push('外套');
        if (!accPick.isFromWardrobe) missingParts.push('鞋包配件');

        if (userOwnedSet.size === 0) {
          fallbackNotice.textContent =
            '💡 提示：你尚未在「你衣櫃有什麼」勾選單品，系統已自動為你搭配全站百搭推薦款！';
        } else if (missingParts.length > 0) {
          fallbackNotice.textContent = `💡 提示：你的衣櫃目前缺少符合條件的「${missingParts.join('、')}」，已自動為你補齊全站百搭推薦款！`;
        } else {
          fallbackNotice.textContent =
            '🎉 太棒了！本次搭配 100% 全部使用你個人衣櫃裡的現有單品完成！';
        }
      }

      // 更新髮型建議與穿搭小提醒
      const hairTagEl = document.getElementById('result-hair-profile-tag');
      const hairAdviceEl = document.getElementById('result-hair-advice');
      const tipEl = document.getElementById('result-styling-tip');

      const { length, color } = userState.hairProfile;
      if (hairTagEl) hairTagEl.textContent = `${length} × ${color}`;
      if (hairAdviceEl) {
        hairAdviceEl.textContent = buildHairAdvice(length, color, currentHairIntent);
      }
      if (tipEl) tipEl.textContent = guide.tip;
    }

    function triggerFullRandom() {
      currentTemp = pickRandom(['hot', 'comfy', 'cool', 'cold', 'ignore']);
      currentStyle = pickRandom(Object.keys(STYLE_GUIDES));
      currentHairIntent = pickRandom(['tie', 'down', 'self']);

      syncRadioButtons(tempBtns, 'data-temp', currentTemp);
      syncRadioButtons(styleBtns, 'data-style', currentStyle);
      syncRadioButtons(hairIntentBtns, 'data-intent', currentHairIntent);
      saveUserState({ selectedStyle: currentStyle, autoTriggerRandom: false });
      renderOutfitResult();
    }

    tempBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentTemp = btn.getAttribute('data-temp') || 'comfy';
        syncRadioButtons(tempBtns, 'data-temp', currentTemp);
      });
    });

    styleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentStyle = btn.getAttribute('data-style') || 'ojousama';
        syncRadioButtons(styleBtns, 'data-style', currentStyle);
        saveUserState({ selectedStyle: currentStyle });
      });
    });

    hairIntentBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentHairIntent = btn.getAttribute('data-intent') || 'tie';
        syncRadioButtons(hairIntentBtns, 'data-intent', currentHairIntent);
      });
    });

    generateBtn.addEventListener('click', renderOutfitResult);
    if (rerollBtn) rerollBtn.addEventListener('click', renderOutfitResult);
    if (fullRandomBtn) fullRandomBtn.addEventListener('click', triggerFullRandom);

    // 頁面載入時同步帶入風格或首頁懶人隨機旗標
    syncRadioButtons(tempBtns, 'data-temp', currentTemp);
    syncRadioButtons(styleBtns, 'data-style', currentStyle);
    syncRadioButtons(hairIntentBtns, 'data-intent', currentHairIntent);

    if (userState.autoTriggerRandom) {
      triggerFullRandom();
    } else {
      renderOutfitResult();
    }
  }

  /* ==========================================================================
     8. 全站初始化入口
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHomePageInteractions();
    initWardrobePageInteractions();
    initServicesPageInteractions();
    initGeneratorPageInteractions();
  });
})();