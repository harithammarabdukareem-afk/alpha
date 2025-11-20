// script.js - ملف JavaScript الرئيسي لـ ALPHA BOT

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// وظيفة تهيئة التطبيق
function initializeApp() {
    // تهيئة نظام اللغة أولاً
    initializeLanguageSystem();
    
    // تهيئة شعار ALPHA BOT
    initializeLogo();
    
    // تهيئة زر الإيداع
    if (document.getElementById('depositBtn')) {
        initializeDepositButton();
    }
    
    // تهيئة الأرباح اللحظية المتحركة
    if (document.getElementById('profitsScroll')) {
        initializeLiveProfits();
    }
    
    // تهيئة العدّاد التنازلي في صفحة الداشبورد
    if (document.getElementById('countdown')) {
        initializeCountdown();
    }
    
    // تهيئة تحديد الخطط
    if (document.querySelector('.plans-grid')) {
        initializePlanSelection();
    }
    
    // تهيئة محرك البوت في صفحة البوت
    if (document.getElementById('startBot')) {
        initializeBotEngine();
    }
    
    // تهيئة تحديد الاستراتيجية
    if (document.querySelector('.strategies-grid')) {
        initializeStrategySelection();
    }
    
    // تهيئة تحديد مستوى المخاطرة
    if (document.querySelector('.risk-levels')) {
        initializeRiskSelection();
    }
    
    // تهيئة رادار السوق الحي
    if (document.getElementById('marketTrend')) {
        initializeMarketRadar();
    }
    
    // تهيئة صفحة الإيداع
    if (document.getElementById('depositAddress')) {
        initializeDepositPage();
    }
    
    // تحميل البيانات المحفوظة
    loadSavedData();
}

// نظام اللغة
let currentLang = 'ar';
let translations = {};

// تهيئة نظام اللغة
async function initializeLanguageSystem() {
    // تحميل اللغة المفضلة من localStorage
    const savedLang = localStorage.getItem('lang') || 'ar';
    await loadLanguage(savedLang);
    
    // إضافة مستمعات الأحداث لأزرار تبديل اللغة (فقط في الصفحة الرئيسية)
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const lang = this.getAttribute('data-lang');
                switchLanguage(lang);
            });
        });
    } else {
        // إخفاء أزرار اللغة في الصفحات الأخرى
        document.querySelectorAll('.language-switcher').forEach(switcher => {
            switcher.style.display = 'none';
        });
    }
    
    // تحديث واجهة أزرار اللغة
    updateLanguageButtons();
}

// تحميل ملف اللغة
async function loadLanguage(lang) {
    try {
        // إذا لم يكن هناك ملفات لغة، استخدم الترجمات المضمنة
        if (!translations[lang]) {
            translations[lang] = getBuiltInTranslations(lang);
        }
        
        currentLang = lang;
        localStorage.setItem('lang', lang);
        
        // تطبيق الترجمات
        applyTranslations();
        
        // تحديث اتجاه الصفحة
        updatePageDirection();
        
        // تحديث واجهة أزرار اللغة
        updateLanguageButtons();
    } catch (error) {
        console.error('Error loading language:', error);
    }
}

// الحصول على الترجمات المضمنة
function getBuiltInTranslations(lang) {
    const translations = {
        ar: {
            // شريط التنقل
            nav_home: "الرئيسية",
            nav_bot: "محرك البوت", 
            nav_history: "سجل التداول",
            
            // الصفحة الرئيسية
            wallet_balance: "رصيد المحفظة",
            withdraw: "سحب",
            deposit: "إيداع",
            live_profit: "الأرباح اللحظية",
            bot_signals: "توصيات البوت",
            trading_plans: "خطط التداول",
            days_24_offer: "عرض الإيداع الأول – Bonus 15 يوم",
            best_offer: "الأفضل",
            first_deposit_bonus: "Bonus 20% للإيداع فوق 500 USDT",
            select_plan: "اختيار الخطة",
            plan_3d: "3 أيام",
            plan_7d: "7 أيام",
            plan_30d: "30 يوم",
            plan_60d: "60 يوم",
            daily_3d: "1.8% يومياً",
            daily_7d: "1.5% يومياً",
            daily_30d: "1.2% يومياً",
            daily_60d: "1.0% يومياً",
            first_deposit_ended: "انتهى عرض الإيداع الأول.",
            special_offer: "عرض خاص محدود!",
            offer_description: "خصم 20% على جميع الخطط لمدة محدودة:",
            offer_ended: "انتهى العرض — سيتم إطلاق عرض جديد قريباً",
            plan_selected: "تم اختيار الخطة بنجاح!",
            
            // صفحة الإيداع
            deposit_usdt: "إيداع USDT عبر شبكة TRON (TRC20)",
            deposit_description: "أرسل USDT فقط إلى العنوان التالي عبر شبكة TRC20",
            deposit_address: "عنوان الإيداع",
            copy_address: "نسخ العنوان",
            deposit_notes: "ملاحظات هامة:",
            min_deposit: "أقل مبلغ للإيداع: 100 USDT",
            deposit_time: "سيتم إضافة الرصيد خلال 3-5 دقائق",
            network_warning: "لا تقم بالإيداع من شبكة غير TRC20",
            usdt_only: "تأكد من إرسال USDT فقط",
            deposit_warning: "لن يتم قبول أي إيداع أقل من 100 USDT",
            confirm_deposit: "تم الإيداع",
            
            // صفحة البوت
            bot_engine: "محرك البوت الذكي",
            bot_description: "استخدم الذكاء الاصطناعي المتقدم لتحقيق أرباح مستمرة في الأسواق المالية",
            market_radar: "رادار السوق AI",
            market_trend: "مؤشر اتجاه السوق",
            confidence_rate: "نسبة الثقة",
            volume_movement: "حركة الفوليوم",
            active_coins: "العملات النشطة",
            strategy_options: "خيارات الاستراتيجية",
            grid_strategy: "تداول الشبكة - مناسب للأسواق الجانبية",
            dca_strategy: "متوسط التكلفة بالدولار - تقليل المخاطر",
            scalping_strategy: "تداول سريع - أرباح صغيرة متكررة",
            smart_ai_strategy: "الذكاء الاصطناعي - أفضل أداء",
            risk_level: "مستوى المخاطرة",
            low_risk: "منخفض",
            low_risk_desc: "مخاطرة منخفضة - أرباح متوسطة",
            medium_risk: "متوسط",
            medium_risk_desc: "توازن بين المخاطرة والعائد",
            high_risk: "عالي",
            high_risk_desc: "مخاطرة عالية - أرباح محتملة كبيرة",
            start_bot: "تشغيل البوت الآن 🚀",
            bot_stopped: "البوت متوقف حالياً",
            
            // صفحة السجل
            trade_history: "سجل التداول",
            no_trades: "لا توجد عمليات تداول حتى الآن.",
            
            // عام
            copied: "تم النسخ!"
        },
        en: {
            // شريط التنقل
            nav_home: "Home",
            nav_bot: "Bot Engine",
            nav_history: "Trade History",
            
            // الصفحة الرئيسية
            wallet_balance: "Wallet Balance",
            withdraw: "Withdraw",
            deposit: "Deposit",
            live_profit: "Live Profit",
            bot_signals: "Bot Signals",
            trading_plans: "Trading Plans",
            days_24_offer: "First Deposit Offer – Bonus 15 Days",
            best_offer: "Best",
            first_deposit_bonus: "Bonus 20% for deposit above 500 USDT",
            select_plan: "Select Plan",
            plan_3d: "3 Days",
            plan_7d: "7 Days",
            plan_30d: "30 Days",
            plan_60d: "60 Days",
            daily_3d: "1.8% Daily",
            daily_7d: "1.5% Daily",
            daily_30d: "1.2% Daily",
            daily_60d: "1.0% Daily",
            first_deposit_ended: "First deposit offer has ended.",
            special_offer: "Limited Special Offer!",
            offer_description: "20% discount on all plans for a limited time:",
            offer_ended: "Offer ended — new offer coming soon",
            plan_selected: "Plan selected successfully!",
            
            // صفحة الإيداع
            deposit_usdt: "Deposit USDT via TRON Network (TRC20)",
            deposit_description: "Send only USDT to the following address via TRC20 network",
            deposit_address: "Deposit Address",
            copy_address: "Copy Address",
            deposit_notes: "Important Notes:",
            min_deposit: "Minimum deposit: 100 USDT",
            deposit_time: "Balance will be added within 3-5 minutes",
            network_warning: "Do not deposit from a network other than TRC20",
            usdt_only: "Make sure to send only USDT",
            deposit_warning: "No deposit under 100 USDT will be accepted",
            confirm_deposit: "I have deposited",
            
            // صفحة البوت
            bot_engine: "Smart Bot Engine",
            bot_description: "Use advanced AI to achieve consistent profits in financial markets",
            market_radar: "AI Market Radar",
            market_trend: "Market Trend",
            confidence_rate: "Confidence Rate",
            volume_movement: "Volume Movement",
            active_coins: "Active Coins",
            strategy_options: "Strategy Options",
            grid_strategy: "Grid Trading - Suitable for sideways markets",
            dca_strategy: "Dollar Cost Averaging - Risk reduction",
            scalping_strategy: "Fast Trading - Frequent small profits",
            smart_ai_strategy: "Artificial Intelligence - Best performance",
            risk_level: "Risk Level",
            low_risk: "Low",
            low_risk_desc: "Low risk - Medium profits",
            medium_risk: "Medium",
            medium_risk_desc: "Balance between risk and return",
            high_risk: "High",
            high_risk_desc: "High risk - Potential large profits",
            start_bot: "Start Bot Now 🚀",
            bot_stopped: "Bot is currently stopped",
            
            // صفحة السجل
            trade_history: "Trade History",
            no_trades: "No trades yet.",
            
            // عام
            copied: "Copied!"
        }
    };
    
    return translations[lang] || translations['ar'];
}

// تطبيق الترجمات
function applyTranslations() {
    document.querySelectorAll('[data-lang-key]').forEach(element => {
        const key = element.getAttribute('data-lang-key');
        if (translations[currentLang] && translations[currentLang][key]) {
            element.textContent = translations[currentLang][key];
        }
    });
}

// تبديل اللغة
async function switchLanguage(lang) {
    if (lang !== currentLang) {
        await loadLanguage(lang);
    }
}

// تحديث اتجاه الصفحة
function updatePageDirection() {
    document.body.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', currentLang);
}

// تحديث واجهة أزرار اللغة
function updateLanguageButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        const lang = btn.getAttribute('data-lang');
        if (lang === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// تهيئة شعار ALPHA BOT
function initializeLogo() {
    console.log('شعار ALPHA BOT جاهز');
}

// تهيئة زر الإيداع
function initializeDepositButton() {
    const depositBtn = document.getElementById('depositBtn');
    
    depositBtn.addEventListener('click', function() {
        window.location.href = "deposit.html";
    });
}

// تهيئة الأرباح اللحظية المتحركة
function initializeLiveProfits() {
    const profitsScroll = document.getElementById('profitsScroll');
    const totalProfitElement = document.getElementById('totalProfit');
    
    // بيانات الأرباح العشوائية
    const liveProfits = [
        "+$12.32", "+$8.44", "+$15.90", "+$6.12",
        "+$9.77", "+$13.05", "+$7.88", "+$11.22"
    ];
    
    let totalProfit = 0;
    let profitItems = [];
    
    // تهيئة القائمة الأولية
    function initializeProfitList() {
        profitsScroll.innerHTML = '';
        profitItems = [];
        
        // إضافة 4 عناصر أولية
        for (let i = 0; i < 4; i++) {
            addProfitItem();
        }
    }
    
    // إضافة عنصر ربح جديد
    function addProfitItem() {
        const randomProfit = liveProfits[Math.floor(Math.random() * liveProfits.length)];
        const profitValue = parseFloat(randomProfit.replace('+$', ''));
        
        // تحديث إجمالي الأرباح
        totalProfit += profitValue;
        totalProfitElement.textContent = `+$${totalProfit.toFixed(2)}`;
        
        // إنشاء عنصر الربح الجديد
        const profitItem = document.createElement('div');
        profitItem.className = 'profit-item';
        profitItem.textContent = randomProfit;
        
        // إضافة العنصر للقائمة
        profitsScroll.appendChild(profitItem);
        profitItems.push(profitItem);
        
        // إضافة تأثير ظهور
        profitItem.style.animation = 'fadeInUp 0.5s ease';
        
        // إذا تجاوزت القائمة 5 عناصر، احذف الأقدم
        if (profitItems.length > 5) {
            const oldestItem = profitItems.shift();
            oldestItem.style.animation = 'fadeInUp 0.5s ease reverse';
            setTimeout(() => {
                if (oldestItem.parentNode) {
                    oldestItem.parentNode.removeChild(oldestItem);
                }
            }, 500);
        }
    }
    
    // بدء التحديث التلقائي
    initializeProfitList();
    setInterval(addProfitItem, 4000); // تحديث كل 4 ثوانٍ
}

// تهيئة العدّاد التنازلي لمدة 15 يوم
function initializeCountdown() {
    const countdownElement = document.getElementById('countdown');
    const offerExpiredElement = document.getElementById('offerExpired');
    const firstDepositPlan = document.getElementById('firstDepositPlan');
    const offerExpiredMessage = document.getElementById('offerExpiredMessage');
    
    // تحقق مما إذا كان هناك وقت بداية محفوظ
    let startTime = localStorage.getItem('countdownStartTime');
    
    // إذا لم يكن هناك وقت بداية، قم بتعيينه الآن
    if (!startTime) {
        startTime = new Date().getTime();
        localStorage.setItem('countdownStartTime', startTime);
    } else {
        startTime = parseInt(startTime);
    }
    
    // مدة العدّاد: 15 يوم (بالمللي ثانية)
    const countdownDuration = 15 * 24 * 60 * 60 * 1000;
    const endTime = startTime + countdownDuration;
    
    function updateCountdown() {
        const now = new Date().getTime();
        const timeLeft = endTime - now;
        
        if (timeLeft <= 0) {
            // انتهى العدّاد
            countdownElement.style.display = 'none';
            offerExpiredElement.style.display = 'block';
            
            // إخفاء خطة الإيداع الأول
            if (firstDepositPlan) {
                firstDepositPlan.style.display = 'none';
            }
            if (offerExpiredMessage) {
                offerExpiredMessage.style.display = 'block';
            }
            
            clearInterval(countdownInterval);
            return;
        }
        
        // حساب الأيام، الساعات، الدقائق، الثواني المتبقية
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        // عرض العدّاد بصيغة DD:HH:MM:SS
        countdownElement.textContent = 
            `${days.toString().padStart(2, '0')}:${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    // تحديث العدّاد كل ثانية
    const countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown(); // التشغيل الأولي
}

// تهيئة تحديد الخطط
function initializePlanSelection() {
    const planItems = document.querySelectorAll('.plan-item');
    const selectPlanButtons = document.querySelectorAll('.select-plan');
    
    // تحميل الخطة المختارة من localStorage
    const selectedPlan = localStorage.getItem('selectedPlan');
    if (selectedPlan) {
        const planToSelect = document.querySelector(`[data-plan="${selectedPlan}"]`);
        if (planToSelect) {
            planToSelect.classList.add('active-plan');
        }
    }
    
    // إضافة مستمعات الأحداث للخطط
    planItems.forEach(item => {
        item.addEventListener('click', function() {
            // إزالة النشط من جميع الخطط
            planItems.forEach(plan => plan.classList.remove('active-plan'));
            
            // إضافة النشط للخطة المحددة
            this.classList.add('active-plan');
            
            // حفظ الخطة المختارة في localStorage
            const planId = this.getAttribute('data-plan');
            localStorage.setItem('selectedPlan', planId);
        });
    });
    
    // إضافة مستمعات الأحداث لأزرار اختيار الخطة
    selectPlanButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // منع انتشار الحدث للعنصر الأب
            
            const planItem = this.closest('.plan-item');
            
            // إزالة النشط من جميع الخطط
            planItems.forEach(plan => plan.classList.remove('active-plan'));
            
            // إضافة النشط للخطة المحددة
            planItem.classList.add('active-plan');
            
            // حفظ الخطة المختارة في localStorage
            const planId = planItem.getAttribute('data-plan');
            localStorage.setItem('selectedPlan', planId);
            
            // عرض رسالة تأكيد
            alert(translations[currentLang]['plan_selected'] || `تم اختيار الخطة بنجاح!`);
        });
    });
}

// تهيئة محرك البوت
function initializeBotEngine() {
    const startButton = document.getElementById('startBot');
    
    // إضافة مستمع حدث للزر
    startButton.addEventListener('click', function() {
        // الانتقال إلى صفحة الإيداع
        window.location.href = "deposit.html";
    });
}

// تهيئة تحديد الاستراتيجية
function initializeStrategySelection() {
    const strategyItems = document.querySelectorAll('.strategy-item');
    
    // تحميل الاستراتيجية المختارة من localStorage
    const selectedStrategy = localStorage.getItem('selectedStrategy');
    if (selectedStrategy) {
        const strategyToSelect = document.querySelector(`[data-strategy="${selectedStrategy}"]`);
        if (strategyToSelect) {
            strategyToSelect.classList.add('active-strategy');
        }
    }
    
    // إضافة مستمعات الأحداث للاستراتيجيات
    strategyItems.forEach(item => {
        item.addEventListener('click', function() {
            // إزالة النشط من جميع الاستراتيجيات
            strategyItems.forEach(strategy => strategy.classList.remove('active-strategy'));
            
            // إضافة النشط للاستراتيجية المحددة
            this.classList.add('active-strategy');
            
            // حفظ الاستراتيجية المختارة في localStorage
            const strategyId = this.getAttribute('data-strategy');
            localStorage.setItem('selectedStrategy', strategyId);
        });
    });
}

// تهيئة تحديد مستوى المخاطرة
function initializeRiskSelection() {
    const riskItems = document.querySelectorAll('.risk-item');
    
    // تحميل مستوى المخاطرة المختار من localStorage
    const selectedRisk = localStorage.getItem('riskLevel') || 'medium';
    
    // تعيين الخيار المناسب كنشط
    riskItems.forEach(item => {
        if (item.getAttribute('data-risk') === selectedRisk) {
            item.classList.add('active-risk');
        }
    });
    
    // إضافة مستمعات الأحداث لمستويات المخاطرة
    riskItems.forEach(item => {
        item.addEventListener('click', function() {
            // إزالة النشط من جميع العناصر
            riskItems.forEach(i => i.classList.remove('active-risk'));
            
            // إضافة النشط للعنصر المحدد
            this.classList.add('active-risk');
            
            // حفظ مستوى المخاطرة المختار
            const riskLevel = this.getAttribute('data-risk');
            localStorage.setItem('riskLevel', riskLevel);
        });
    });
}

// تهيئة رادار السوق الحي
function initializeMarketRadar() {
    const marketTrend = document.getElementById('marketTrend');
    const confidenceRate = document.getElementById('confidenceRate');
    const volumeMovement = document.getElementById('volumeMovement');
    const activeCoins = document.getElementById('activeCoins');
    
    function updateMarketRadar() {
        // تحديث مؤشر اتجاه السوق (بين +1% و +8%) - إيجابي دائماً
        const trendValue = (Math.random() * 7 + 1).toFixed(1);
        marketTrend.textContent = `+${trendValue}%`;
        marketTrend.className = `stat-value positive`;
        
        // تحديث نسبة الثقة (بين 88% و 98%) - عالية دائماً
        const confidenceValue = Math.floor(Math.random() * 10 + 88);
        confidenceRate.textContent = `${confidenceValue}%`;
        
        // تحديث حركة الفوليوم (بين +5% و +20%) - إيجابي دائماً
        const volumeValue = (Math.random() * 15 + 5).toFixed(1);
        volumeMovement.textContent = `+${volumeValue}%`;
        volumeMovement.className = `stat-value positive`;
        
        // تحديث العملات النشطة (بين 25 و 40) - نشطة دائماً
        const coinsValue = Math.floor(Math.random() * 15 + 25);
        activeCoins.textContent = coinsValue;
    }
    
    // تحديث رادار السوق كل 5 دقائق (300000 مللي ثانية)
    updateMarketRadar();
    setInterval(updateMarketRadar, 300000);
}

// تهيئة صفحة الإيداع
function initializeDepositPage() {
    const depositAddress = document.getElementById('depositAddress');
    const copyButton = document.getElementById('copyAddress');
    const confirmButton = document.getElementById('confirmDeposit');
    
    // نسخ عنوان الإيداع
    copyButton.addEventListener('click', function() {
        const address = depositAddress.textContent;
        navigator.clipboard.writeText(address).then(() => {
            // تغيير نص الزر مؤقتاً للإشارة إلى النسخ
            const originalText = copyButton.textContent;
            copyButton.textContent = translations[currentLang]['copied'] || 'تم النسخ!';
            
            setTimeout(() => {
                copyButton.textContent = originalText;
            }, 2000);
        }).catch(() => {
            // طريقة بديلة للنسخ
            const textArea = document.createElement('textarea');
            textArea.value = address;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            copyButton.textContent = translations[currentLang]['copied'] || 'تم النسخ!';
            setTimeout(() => {
                copyButton.textContent = originalText;
            }, 2000);
        });
    });
    
    // تأكيد الإيداع والعودة للصفحة الرئيسية
    confirmButton.addEventListener('click', function() {
        // هنا يمكن إضافة منطق تأكيد الإيداع في تطبيق حقيقي
        
        // الانتقال إلى الصفحة الرئيسية
        window.location.href = "index.html";
    });
}

// تحميل البيانات المحفوظة
function loadSavedData() {
    // يمكن إضافة المزيد من البيانات المحفوظة هنا
    console.log('تم تحميل البيانات المحفوظة');
}

// إضافة تأثيرات تفاعلية للأزرار
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});