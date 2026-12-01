(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // Regional Language Pack (Hindi, Telugu, Bengali, Punjabi)
  // ---------------------------------------------------------------------------
  const LANG_PACK = {
    hi: {
      label: "हिंदी",
      tag: "हिंदी मोड · Voice First",
      shoutPrefix: "ताज़े",
      shoutSuffix: "ले लो",
      currencyWord: "रुपये",
      perUnit: { kg: "किलो", doz: "दर्जन" },
      items: { apples: "सेब", bananas: "केले", tomatoes: "टमाटर", potatoes: "आलू" },
      saleInterrupt: "भैया, Mr. A ने 2 किलो सेब लिए — ₹80।",
      saleConfirm: (name, qty, unit, total) =>
        `दर्ज हो गया! ${name} (${qty} ${unit}) — ₹${total}। क्या फिर से पुकार शुरू करूँ?`,
      priceInterrupt: "सेब का दाम बढ़ाकर ₹50 किलो कर दो।",
      priceConfirm: (price) => `ठीक है! सेब अब ₹${price} किलो हैं। ताज़े सेब ₹${price} किलो!`,
      soldOutMsg: "सेब आज के लिए खत्म हो गए हैं! सेब की पुकार बंद — बाकी सामान बोल रहा हूँ।",
      eodVoice: (total, topName) =>
        `आज की कुल बिक्री ₹${total} रही। गोविंदपुरी में आज सबसे ज़्यादा मांग ${topName} की रही।`,
      vendorReply: (price) => `₹${price} किलो है, ये लीजिए 2 किलो — ₹${price * 2} हुए!`
    },
    te: {
      label: "తెలుగు",
      tag: "తెలుగు మోడ్ · Voice First",
      shoutPrefix: "తాజా",
      shoutSuffix: "తీసుకోండి",
      currencyWord: "రూపాయలు",
      perUnit: { kg: "కిలో", doz: "డజను" },
      items: { apples: "యాపిల్స్", bananas: "అరటిపండ్లు", tomatoes: "టమాటాలు", potatoes: "బంగాళదుంపలు" },
      saleInterrupt: "అన్నా, Mr. A 2 కిలోల యాపిల్స్ తీసుకున్నారు — ₹80.",
      saleConfirm: (name, qty, unit, total) =>
        `నమోదు అయింది! ${name} (${qty} ${unit}) — ₹${total}. మళ్ళీ పిలవడం మొదలుపెట్టమంటారా?`,
      priceInterrupt: "యాపిల్స్ ధర కిలో ₹50 కి పెంచు.",
      priceConfirm: (price) => `సరే! యాపిల్స్ ఇప్పుడు కిలో ₹${price}. తాజా యాపిల్స్ ₹${price}!`,
      soldOutMsg: "యాపిల్స్ ఈరోజుకు అయిపోయాయి! యాపిల్స్ పిలుపు ఆపాను — మిగతావి పిలుస్తున్నాను.",
      eodVoice: (total, topName) =>
        `ఈరోజు మొత్తం అమ్మకం ₹${total}. గోవింద్‌పురిలో ఎక్కువ డిమాండ్ ${topName} కి ఉంది.`,
      vendorReply: (price) => `కిలో ₹${price}, ఇదిగోండి 2 కిలోలు — మొత్తం ₹${price * 2}!`
    },
    bn: {
      label: "বাংলা",
      tag: "বাংলা মোড · Voice First",
      shoutPrefix: "তাজা",
      shoutSuffix: "নিয়ে যান",
      currencyWord: "টাকা",
      perUnit: { kg: "কেজি", doz: "ডজন" },
      items: { apples: "আপেল", bananas: "কলা", tomatoes: "টমেটো", potatoes: "আলু" },
      saleInterrupt: "দাদা, Mr. A ২ কেজি আপেল নিয়েছেন — ₹৮০।",
      saleConfirm: (name, qty, unit, total) =>
        `লিখে নিয়েছি! ${name} (${qty} ${unit}) — ₹${total}। আবার হাঁক দেওয়া শুরু করব?`,
      priceInterrupt: "আপেলের দাম বাড়িয়ে ₹৫০ কেজি করে দাও।",
      priceConfirm: (price) => `ঠিক আছে! আপেল এখন ₹${price} কেজি। তাজা আপেল ₹${price} কেজি!`,
      soldOutMsg: "আজকের মতো আপেল শেষ! আপেলের হাঁক বন্ধ — বাকি জিনিস হাঁকছি।",
      eodVoice: (total, topName) =>
        `আজ মোট বিক্রি ₹${total} হয়েছে। গোবিন্দপুরীতে সবচেয়ে বেশি চাহিদা ছিল ${topName}-এর।`,
      vendorReply: (price) => `₹${price} কেজি, এই নিন ২ কেজি — ₹${price * 2} হলো!`
    },
    pa: {
      label: "ਪੰਜਾਬੀ",
      tag: "ਪੰਜਾਬੀ ਮੋਡ · Voice First",
      shoutPrefix: "ਤਾਜ਼ੇ",
      shoutSuffix: "ਲੈ ਲਓ",
      currencyWord: "ਰੁਪਏ",
      perUnit: { kg: "ਕਿਲੋ", doz: "ਦਰਜਨ" },
      items: { apples: "ਸੇਬ", bananas: "ਕੇਲੇ", tomatoes: "ਟਮਾਟਰ", potatoes: "ਆਲੂ" },
      saleInterrupt: "ਭਾਜੀ, Mr. A ਨੇ 2 ਕਿਲੋ ਸੇਬ ਲਏ — ₹80।",
      saleConfirm: (name, qty, unit, total) =>
        `ਨੋਟ ਹੋ ਗਿਆ! ${name} (${qty} ${unit}) — ₹${total}। ਕੀ ਦੁਬਾਰਾ ਹੋਕਾ ਸ਼ੁਰੂ ਕਰਾਂ?`,
      priceInterrupt: "ਸੇਬ ਦਾ ਰੇਟ ਵਧਾ ਕੇ ₹50 ਕਿਲੋ ਕਰ ਦਿਓ।",
      priceConfirm: (price) => `ਠੀਕ ਹੈ! ਸੇਬ ਹੁਣ ₹${price} ਕਿਲੋ ਹਨ। ਤਾਜ਼ੇ ਸੇਬ ₹${price} ਕਿਲੋ!`,
      soldOutMsg: "ਸੇਬ ਅੱਜ ਲਈ ਖਤਮ ਹੋ ਗਏ ਹਨ! ਸੇਬ ਦਾ ਹੋਕਾ ਬੰਦ — ਬਾਕੀ ਸਮਾਨ ਬੋਲ ਰਿਹਾ ਹਾਂ।",
      eodVoice: (total, topName) =>
        `ਅੱਜ ਦੀ ਕੁੱਲ ਵਿਕਰੀ ₹${total} ਰਹੀ। ਗੋਵਿੰਦਪੁਰੀ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਮੰਗ ${topName} ਦੀ ਰਹੀ।`,
      vendorReply: (price) => `₹${price} ਕਿਲੋ ਹੈ, ਆਹ ਲਓ 2 ਕਿਲੋ — ₹${price * 2} ਬਣੇ!`
    }
  };

  const CUSTOMER_TRANSLATIONS = {
    te: {
      label: "CUSTOMER (తెలుగు)",
      text: "ఈ ఆపిల్స్ ఎంత? రెండు కిలోలు ఇవ్వండి.",
      gloss: '"How much are these apples? Please give 2 kilos."',
      toVendor: {
        hi: "ग्राहक पूछ रहे हैं सेब का दाम क्या है, और 2 किलो मांग रहे हैं।",
        te: "కస్టమర్ యాపిల్స్ ధర ఎంత అని అడుగుతున్నారు, 2 కిలోలు కావాలంటున్నారు.",
        bn: "গ্রাহক আপেলের দাম জানতে চাইছেন এবং ২ কেজি চাইছেন।",
        pa: "ਗਾਹਕ ਪੁੱਛ ਰਹੇ ਹਨ ਸੇਬ ਦਾ ਰੇਟ ਕੀ ਹੈ, ਅਤੇ 2 ਕਿਲੋ ਮੰਗ ਰਹੇ ਹਨ।"
      }
    },
    bn: {
      label: "CUSTOMER (বাংলা)",
      text: "এই আপেল কত করে? আমাকে ২ কেজি দিন।",
      gloss: '"How much are these apples? Give me 2 kilos."',
      toVendor: {
        hi: "ग्राहक पूछ रहे हैं सेब कितने का है, और 2 किलो मांग रहे हैं।",
        te: "కస్టమర్ యాపిల్స్ ధర ఎంత అని అడిగి, 2 కిలోలు కావాలంటున్నారు.",
        bn: "গ্রাহক আপেলের দাম জানতে চাইছেন এবং ২ কেজি চাইছেন।",
        pa: "ਗਾਹਕ ਪੁੱਛ ਰਹੇ ਹਨ ਸੇਬ ਕਿੰਨੇ ਦਾ ਹੈ, ਅਤੇ 2 ਕਿਲੋ ਮੰਗ ਰਹੇ ਹਨ।"
      }
    },
    pa: {
      label: "CUSTOMER (ਪੰਜਾਬੀ)",
      text: "ਇਹ ਸੇਬ ਕਿਵੇਂ ਦਿੱਤੇ? ਮੈਨੂੰ 2 ਕਿਲੋ ਦੇ ਦਿਓ।",
      gloss: '"How are these apples priced? Give me 2 kilos."',
      toVendor: {
        hi: "ग्राहक पूछ रहे हैं सेब का भाव क्या है, और 2 किलो मांग रहे हैं।",
        te: "కస్టమర్ యాపిల్స్ ధర ఎంత అని అడుగుతున్నారు, 2 కిలోలు కావాలంటున్నారు.",
        bn: "গ্রাহক আপেলের দাম জানতে চাইছেন এবং ২ কেজি চাইছেন।",
        pa: "ਗਾਹਕ ਪੁੱਛ ਰਹੇ ਹਨ ਸੇਬ ਕਿਵੇਂ ਦਿੱਤੇ, ਅਤੇ 2 ਕਿਲੋ ਮੰਗ ਰਹੇ ਹਨ।"
      }
    },
    en: {
      label: "CUSTOMER (English)",
      text: "How much for the apples? Please pack 2 kilos.",
      gloss: '"How much for the apples? Please pack 2 kilos."',
      toVendor: {
        hi: "ग्राहक सेब का दाम पूछ रहे हैं और 2 किलो पैक करने को कह रहे हैं।",
        te: "కస్టమర్ యాపిల్స్ ధర అడుగుతున్నారు, 2 కిలోలు ప్యాక్ చేయమంటున్నారు.",
        bn: "গ্রাহক আপেলের দাম জিজ্ঞাসা করছেন এবং ২ কেজি প্যাক করতে বলছেন।",
        pa: "ਗਾਹਕ ਸੇਬ ਦਾ ਰੇਟ ਪੁੱਛ ਰਹੇ ਹਨ ਅਤੇ 2 ਕਿਲੋ ਪੈਕ ਕਰਨ ਲਈ ਕਹਿ ਰਹੇ ਹਨ।"
      }
    }
  };

  // ---------------------------------------------------------------------------
  // Initial Cart Inventory (used after scanning demo cart)
  // ---------------------------------------------------------------------------
  function createInitialInventory() {
    return [
      { id: "apples", name: "Apples", emoji: "🍎", unit: "kg", price: 40, oldPrice: null, stock: 5, maxStock: 5, soldQty: 0, revenue: 0 },
      { id: "bananas", name: "Bananas", emoji: "🍌", unit: "doz", price: 30, oldPrice: null, stock: 6, maxStock: 6, soldQty: 0, revenue: 0 },
      { id: "tomatoes", name: "Tomatoes", emoji: "🍅", unit: "kg", price: 25, oldPrice: null, stock: 8, maxStock: 8, soldQty: 0, revenue: 0 },
      { id: "potatoes", name: "Potatoes", emoji: "🥔", unit: "kg", price: 20, oldPrice: null, stock: 10, maxStock: 10, soldQty: 0, revenue: 0 }
    ];
  }

  // ---------------------------------------------------------------------------
  // PPT Slides Definition (01 - 08)
  // ---------------------------------------------------------------------------
  const SLIDES = [
    {
      id: 0,
      crumb: "SLIDE 01 · OVERVIEW & VISION",
      title: "Meet PUKAR Copilot",
      subtitle: "A voice-first personal assistant built for street vendors with zero typing — expandable later to normal shops.",
      bullets: [
        "Designed for low-literacy street vendors: giant buttons, item visuals, color stock bars, and voice confirmation.",
        "Works in regional languages: Hindi, Telugu, Bengali, and Punjabi.",
        "Handles calling customers, logging sales by voice, price changes, sold-out items, translation, and daily sales reports."
      ],
      view: "viewIntro",
      primaryClip: "audio/scene1_intro.mp3",
      script: "Meet Ramesh in Govindpuri. He cannot type into spreadsheets while weighing produce in street traffic. PUKAR turns one photo of his cart and his own voice into a personal selling assistant.",
      actions: [
        { label: "Go to Cart Scanner →", style: "primary", run: () => goToSlide(1) }
      ],
      onPlay: () => {
        showPhoneView("viewIntro");
      }
    },
    {
      id: 1,
      crumb: "SLIDE 02 · PHOTO CART SCAN",
      title: "1-Photo Cart Onboarding",
      subtitle: "The vendor uploads one photo of their cart. PUKAR scans and identifies every item and sets up the live board.",
      bullets: [
        "Use the built-in cart illustration or drop any cart photo directly into the phone.",
        "PUKAR scans the image and highlights Apples (₹40/kg), Bananas (₹30/doz), Tomatoes (₹25/kg), and Potatoes (₹20/kg).",
        "Zero manual data entry — the vendor goes straight from photo to selling."
      ],
      view: "viewScan",
      primaryClip: "audio/scene2_scan.mp3",
      script: "Photo scanned! I found fresh Apples at ₹40 per kilo, Bananas at ₹30 per dozen, Tomatoes at ₹25 per kilo, and Potatoes at ₹20 per kilo. Ready to call customers!",
      actions: [
        { label: "📷 Load & Scan Demo Cart", style: "primary", run: () => triggerDemoCartScan() },
        { label: "Upload Custom Image", style: "", run: () => document.getElementById("cartImageInput").click() }
      ],
      onPlay: () => {
        showPhoneView("viewScan");
        triggerDemoCartScan();
      }
    },
    {
      id: 2,
      crumb: "SLIDE 03 · CALLING CUSTOMERS",
      title: "Auto-Pukar Customer Calling",
      subtitle: "Once scanned, PUKAR automatically starts shouting catchy vendor calls for all items currently in stock.",
      bullets: [
        "Loops through in-stock items: e.g. 'Taaze seb ₹40 kilo!'",
        "Speaks in the vendor's selected regional language (switch HI / TE / BN / PA on the left).",
        "Vendor stays hands-free while PUKAR attracts passersby."
      ],
      view: "viewCart",
      primaryClip: "audio/scene3_shout.mp3",
      script: "Taaze seb ₹40 kilo! Meethe taaze seb le lo, ₹40 kilo! Taaze kele ₹30 darjan!",
      actions: [
        { label: "🔊 Start / Restart Shouting", style: "primary", run: () => startShouting() },
        { label: "⏸ Pause Calling", style: "", run: () => stopShouting("Paused by vendor.") }
      ],
      onPlay: () => {
        ensureScanned();
        showPhoneView("viewCart");
        startShouting({ suppressAudio: true });
      }
    },
    {
      id: 3,
      crumb: "SLIDE 04 · REGIONAL SALE INTERRUPT",
      title: "Interrupt to Log a Sale",
      subtitle: "The vendor interrupts PUKAR mid-call in their regional language to log a purchase, then chooses to resume calling.",
      bullets: [
        "Example: 'Mr. A bought 2 kg of apple, which is ₹80' spoken in Hindi, Telugu, Bengali, or Punjabi.",
        "PUKAR pauses shouting, deducts 2 kg from Apple stock, and adds ₹80 to today's total.",
        "Vendor taps or says 'Keep Shouting' to resume calling customers immediately."
      ],
      view: "viewCart",
      primaryClip: "audio/scene4_sale_vendor.mp3",
      secondaryClip: "audio/scene4_sale_confirm.mp3",
      script: "Vendor: 'Bhaiya, Mr. A ko 2 kilo seb diya, ₹80.' → PUKAR: 'Logged! Mr. A — 2 kg Apples (₹80). Ready to keep shouting?'",
      actions: [
        { label: "🎙️ Interrupt: Mr. A bought 2 kg Apples (₹80)", style: "primary", run: () => logSale("apples", 2, "Mr. A") },
        { label: "🔊 Keep Shouting / Resume", style: "", run: () => startShouting() }
      ],
      onPlay: () => {
        ensureScanned();
        showPhoneView("viewCart");
        logSale("apples", 2, "Mr. A", { keepAudio: true });
      }
    },
    {
      id: 4,
      crumb: "SLIDE 05 · LIVE PRICE CHANGE",
      title: "Dynamic Price Interrupt",
      subtitle: "The vendor can interrupt the shouting anytime to raise or lower prices — PUKAR adapts its calls immediately.",
      bullets: [
        "Example: 'Increase the price of apple to ₹50 per kilo.'",
        "PUKAR updates the Apple card (₹40 crossed out → ₹50/kg) so it's unmistakable visually.",
        "Calling script immediately switches to shouting ₹50 per kilo."
      ],
      view: "viewCart",
      primaryClip: "audio/scene5_price_vendor.mp3",
      secondaryClip: "audio/scene5_price_confirm.mp3",
      script: "Vendor: 'Increase apple price to ₹50 per kilo.' → PUKAR: 'Updated! Apples are now ₹50 per kilo. Taaze seb ₹50 kilo!'",
      actions: [
        { label: "⬆️ Raise Apples to ₹50/kg", style: "primary", run: () => changePrice("apples", 50) },
        { label: "⬇️ Decrease Apples to ₹35/kg", style: "", run: () => changePrice("apples", 35) }
      ],
      onPlay: () => {
        ensureScanned();
        showPhoneView("viewCart");
        changePrice("apples", 50, { suppressAudio: true });
      }
    },
    {
      id: 5,
      crumb: "SLIDE 06 · SMART SOLD-OUT CANCELLATION",
      title: "Smart Out-of-Stock Awareness",
      subtitle: "When an item sells out completely, PUKAR cancels it automatically and only shouts what is still left on the cart.",
      bullets: [
        "Suppose the remaining Apples sell out (0 kg left).",
        "PUKAR marks Apples with a clear 'KHATAM / SOLD OUT' stamp.",
        "Calling rotation stops repeating Apples and continues shouting Bananas, Tomatoes, and Potatoes."
      ],
      view: "viewCart",
      primaryClip: "audio/scene6_soldout.mp3",
      script: "Apples are now sold out for today! Stopping apple calls — continuing with Bananas at ₹30, Tomatoes at ₹25, and Potatoes at ₹20!",
      actions: [
        { label: "🍎 Sell Remaining Apples (Mark Sold Out)", style: "primary", run: () => sellOutItem("apples") },
        { label: "🔊 Hear Remaining Cart Calls", style: "", run: () => startShouting() }
      ],
      onPlay: () => {
        ensureScanned();
        showPhoneView("viewCart");
        sellOutItem("apples", { suppressAudio: true });
      }
    },
    {
      id: 6,
      crumb: "SLIDE 07 · PERSONAL TRANSLATOR",
      title: "2-Way Customer Translator",
      subtitle: "When a customer speaks a different language, PUKAR bridges the conversation so the vendor never loses a sale.",
      bullets: [
        "Customer asks for items in Telugu, Bengali, Punjabi, or English.",
        "PUKAR translates aloud into the vendor's language and shows a clear price confirmation.",
        "Vendor replies naturally and logs the translated sale in one tap."
      ],
      view: "viewTranslator",
      primaryClip: "audio/scene7_translate_customer.mp3",
      secondaryClip: "audio/scene7_translate_vendor.mp3",
      script: "Customer (Telugu): 'Ee apples entha? Rendu kilolu ivvandi.' → PUKAR (Hindi): 'Customer is asking the price and wants 2 kg.'",
      actions: [
        { label: "🌐 Play Customer → Vendor Translation", style: "primary", run: () => runTranslatorDemo() },
        { label: "✅ Complete Translated Sale", style: "", run: () => completeTranslatedSale() }
      ],
      onPlay: () => {
        ensureScanned();
        showPhoneView("viewTranslator");
        runTranslatorDemo();
      }
    },
    {
      id: 7,
      crumb: "SLIDE 08 · EOD REPORT & SCALE",
      title: "End-of-Day Report & Expansion",
      subtitle: "At closing time, the vendor asks for their sales summary — and sees how this scales beyond street carts.",
      bullets: [
        "Vendor asks: 'How were my sales today?'",
        "PUKAR speaks a simple report: Total ₹ earned and 'In Govindpuri, the highest demand item today was Apples.'",
        "Future growth: Starts ultra-simple for street vendors, and expands cleanly to normal retail shops & kirana counters."
      ],
      view: "viewReport",
      primaryClip: "audio/scene8_eod_report.mp3",
      script: "Today's total sales reached ₹330. In Govindpuri today, the highest demand item was Apples! Built first for street vendors, ready to expand to normal shops.",
      actions: [
        { label: "📊 Generate Govindpuri EOD Report", style: "primary", run: () => openReportView() },
        { label: "↺ Restart Demo From Slide 01", style: "", run: () => resetDemo() }
      ],
      onPlay: () => {
        ensureScanned();
        openReportView();
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // Application State
  // ---------------------------------------------------------------------------
  const state = {
    currentSlide: 0,
    lang: "hi",
    customerLang: "te",
    scanned: false,
    isShouting: false,
    shoutIndex: 0,
    shoutTimer: null,
    inventory: createInitialInventory(),
    activityLog: [],
    totalRevenue: 0,
    totalUnits: 0,
    attachedClips: {}, // clipKey -> objectURL
    activeAudio: null
  };

  // ---------------------------------------------------------------------------
  // DOM References
  // ---------------------------------------------------------------------------
  const el = {
    slideNavList: document.getElementById("slideNavList"),
    sidebarLangGroup: document.getElementById("sidebarLangGroup"),
    topSlideCrumb: document.getElementById("topSlideCrumb"),
    pukarLiveDot: document.getElementById("pukarLiveDot"),
    pukarStatusLabel: document.getElementById("pukarStatusLabel"),
    togglePresenterBtn: document.getElementById("togglePresenterBtn"),
    resetDemoBtn: document.getElementById("resetDemoBtn"),

    phoneVendorLangTag: document.getElementById("phoneVendorLangTag"),
    totalEarningsValue: document.getElementById("totalEarningsValue"),
    pukarBroadcast: document.getElementById("pukarBroadcast"),
    onAirBadge: document.getElementById("onAirBadge"),
    phoneShoutToggleBtn: document.getElementById("phoneShoutToggleBtn"),
    broadcastQuote: document.getElementById("broadcastQuote"),

    introStartBtn: document.getElementById("introStartBtn"),
    scanDropzone: document.getElementById("scanDropzone"),
    cartImageInput: document.getElementById("cartImageInput"),
    scanEmptyState: document.getElementById("scanEmptyState"),
    scanPreviewBox: document.getElementById("scanPreviewBox"),
    cartPreviewImg: document.getElementById("cartPreviewImg"),
    scanLaser: document.getElementById("scanLaser"),
    bboxLayer: document.getElementById("bboxLayer"),
    scanStatusText: document.getElementById("scanStatusText"),
    useDemoCartBtn: document.getElementById("useDemoCartBtn"),
    browseCartImageBtn: document.getElementById("browseCartImageBtn"),
    goToLiveCartBtn: document.getElementById("goToLiveCartBtn"),

    inStockCount: document.getElementById("inStockCount"),
    totalUnitsSold: document.getElementById("totalUnitsSold"),
    vendorItemsGrid: document.getElementById("vendorItemsGrid"),
    vfTag: document.getElementById("vfTag"),
    vfLang: document.getElementById("vfLang"),
    vfText: document.getElementById("vfText"),
    vfResumeRow: document.getElementById("vfResumeRow"),
    resumeShoutingBtn: document.getElementById("resumeShoutingBtn"),
    giantMicBtn: document.getElementById("giantMicBtn"),

    customerLangSelect: document.getElementById("customerLangSelect"),
    custBubbleLabel: document.getElementById("custBubbleLabel"),
    custBubbleText: document.getElementById("custBubbleText"),
    custBubbleGloss: document.getElementById("custBubbleGloss"),
    vendorBubbleLabel: document.getElementById("vendorBubbleLabel"),
    vendorBubbleText: document.getElementById("vendorBubbleText"),
    vendorReplyBubble: document.getElementById("vendorReplyBubble"),
    vendorReplyText: document.getElementById("vendorReplyText"),
    translatorDealTotal: document.getElementById("translatorDealTotal"),
    completeTranslatedSaleBtn: document.getElementById("completeTranslatedSaleBtn"),

    reportTotalRevenue: document.getElementById("reportTotalRevenue"),
    reportTopItem: document.getElementById("reportTopItem"),
    reportSummaryLine: document.getElementById("reportSummaryLine"),
    reportBarsContainer: document.getElementById("reportBarsContainer"),

    pptSlideNum: document.getElementById("pptSlideNum"),
    pptTitle: document.getElementById("pptTitle"),
    pptSubtitle: document.getElementById("pptSubtitle"),
    pptBullets: document.getElementById("pptBullets"),
    audioSlotFilename: document.getElementById("audioSlotFilename"),
    audioStatusPill: document.getElementById("audioStatusPill"),
    audioScriptBox: document.getElementById("audioScriptBox"),
    playGeminiClipBtn: document.getElementById("playGeminiClipBtn"),
    attachAudioInput: document.getElementById("attachAudioInput"),
    secondaryAudioRow: document.getElementById("secondaryAudioRow"),
    playSecondaryClipBtn: document.getElementById("playSecondaryClipBtn"),
    secondaryClipName: document.getElementById("secondaryClipName"),
    slideActionsContainer: document.getElementById("slideActionsContainer"),
    prevSlideBtn: document.getElementById("prevSlideBtn"),
    nextSlideBtn: document.getElementById("nextSlideBtn"),
    slideDots: document.getElementById("slideDots"),
    activityCount: document.getElementById("activityCount"),
    activityList: document.getElementById("activityList")
  };

  // ---------------------------------------------------------------------------
  // Helpers: Phone View & Language Switching
  // ---------------------------------------------------------------------------
  function showPhoneView(viewId) {
    document.querySelectorAll(".phone-view").forEach((v) => {
      v.classList.toggle("active", v.id === viewId);
    });
    document.querySelectorAll(".phone-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.view === viewId);
    });
  }

  function setVendorLang(lang) {
    if (!LANG_PACK[lang]) return;
    state.lang = lang;
    document.querySelectorAll(".lang-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    const pack = LANG_PACK[lang];
    el.phoneVendorLangTag.textContent = pack.tag;
    el.vfLang.textContent = pack.label;
    renderInventory();
    updateTranslatorText();
    if (state.isShouting) {
      stopCurrentAudio();
      startShouting();
    }
  }

  // ---------------------------------------------------------------------------
  // Photo Upload & Scan Simulation
  // ---------------------------------------------------------------------------
  function ensureScanned() {
    if (state.scanned) return;
    state.scanned = true;
    el.scanEmptyState.classList.add("hidden");
    el.scanPreviewBox.classList.remove("hidden");
    el.bboxLayer.classList.add("visible");
    el.scanStatusText.textContent = "4 items identified in cart!";
    el.goToLiveCartBtn.classList.remove("hidden");
    renderInventory();
  }

  function runScanAnimation(imgSrc) {
    state.scanned = true;
    el.cartPreviewImg.src = imgSrc;
    el.scanEmptyState.classList.add("hidden");
    el.scanPreviewBox.classList.remove("hidden");
    el.bboxLayer.classList.remove("visible");
    el.goToLiveCartBtn.classList.add("hidden");
    el.scanStatusText.textContent = "Scanning items on cart...";

    el.scanLaser.classList.remove("scanning");
    void el.scanLaser.offsetWidth;
    el.scanLaser.classList.add("scanning");

    setTimeout(() => {
      el.bboxLayer.classList.add("visible");
      el.scanStatusText.textContent = "4 items identified: Apples, Bananas, Tomatoes, Potatoes";
      el.goToLiveCartBtn.classList.remove("hidden");
      renderInventory();
      logActivity("Cart photo scanned — 4 items detected", "SCAN OK");
    }, 1100);
  }

  function triggerDemoCartScan() {
    showPhoneView("viewScan");
    runScanAnimation("assets/demo-cart.svg");
  }

  function handleCustomImageFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      showPhoneView("viewScan");
      runScanAnimation(e.target.result);
    };
    reader.readAsDataURL(file);
  }

  // ---------------------------------------------------------------------------
  // Shouting / Auto-Pukar Loop
  // ---------------------------------------------------------------------------
  function buildShoutLine(item) {
    const pack = LANG_PACK[state.lang];
    const itemName = pack.items[item.id] || item.name;
    const unitName = pack.perUnit[item.unit] || item.unit;
    return `${pack.shoutPrefix} ${itemName} ₹${item.price} ${unitName}, ${pack.shoutSuffix}! (${item.name} ₹${item.price}/${item.unit})`;
  }

  function buildSpokenShoutLine(item) {
    const pack = LANG_PACK[state.lang];
    const itemName = pack.items[item.id] || item.name;
    const unitName = pack.perUnit[item.unit] || item.unit;
    const curr = pack.currencyWord || "rupees";
    return `${pack.shoutPrefix} ${itemName} ${item.price} ${curr} ${unitName}, ${pack.shoutSuffix}!`;
  }

  function getShoutingClipForState() {
    if (state.lang !== "hi") return null;
    const apples = state.inventory.find((i) => i.id === "apples");
    if (!apples) return "audio/scene3_shout.mp3";
    if (apples.stock === 0) return "audio/scene6_soldout.mp3";
    if (apples.price === 50) return "audio/scene5_price_confirm.mp3";
    if (apples.price === 40) return "audio/scene3_shout.mp3";
    return null;
  }

  function isAudioClipPlaying() {
    return Boolean(state.activeAudio && !state.activeAudio.paused && !state.activeAudio.ended);
  }

  function speakCurrentShoutLine(useTTS = true) {
    const available = state.inventory.filter((item) => item.stock > 0);
    if (available.length === 0) {
      stopShouting("All items are sold out for today!");
      return null;
    }
    const item = available[state.shoutIndex % available.length];
    state.shoutIndex = (state.shoutIndex + 1) % available.length;

    const line = buildShoutLine(item);
    el.broadcastQuote.textContent = `📢 "${line}"`;

    document.querySelectorAll(".item-card").forEach((card) => {
      card.classList.toggle("highlight", card.dataset.id === item.id);
    });

    if (useTTS && !isAudioClipPlaying()) {
      speakBrowserVoice(buildSpokenShoutLine(item), state.lang);
    }
    return item;
  }

  function startShouting({ suppressAudio = false } = {}) {
    ensureScanned();
    const available = state.inventory.filter((i) => i.stock > 0);
    if (available.length === 0) {
      stopShouting("Everything on the cart is sold out!");
      return;
    }

    state.isShouting = true;
    el.pukarBroadcast.classList.add("active");
    el.onAirBadge.textContent = "● ON AIR · SHOUTING";
    el.phoneShoutToggleBtn.textContent = "PAUSE";
    el.pukarLiveDot.classList.add("shouting");
    el.pukarStatusLabel.textContent = "CALLING CUSTOMERS";
    el.vfResumeRow.classList.add("hidden");

    if (state.shoutTimer) clearInterval(state.shoutTimer);

    const shoutClip = !suppressAudio ? getShoutingClipForState() : null;
    const currentItem = speakCurrentShoutLine(!suppressAudio && !shoutClip);

    if (shoutClip && currentItem) {
      playClipWithFallback(shoutClip, buildSpokenShoutLine(currentItem));
    }

    state.shoutTimer = setInterval(() => {
      if (state.isShouting) {
        speakCurrentShoutLine(!isAudioClipPlaying());
      }
    }, 3400);
  }

  function stopShouting(reasonText, { keepAudio = false } = {}) {
    state.isShouting = false;
    if (state.shoutTimer) {
      clearInterval(state.shoutTimer);
      state.shoutTimer = null;
    }
    if (!keepAudio) {
      stopCurrentAudio();
    }
    el.pukarBroadcast.classList.remove("active");
    el.onAirBadge.textContent = "● PAUSED";
    el.phoneShoutToggleBtn.textContent = "START PUKAR";
    el.pukarLiveDot.classList.remove("shouting");
    el.pukarStatusLabel.textContent = "PAUSED";
    if (reasonText) {
      el.broadcastQuote.textContent = reasonText;
    }
    document.querySelectorAll(".item-card").forEach((card) => card.classList.remove("highlight"));
  }

  // ---------------------------------------------------------------------------
  // Sale Interrupt, Price Change, Sold-Out Cancellation
  // ---------------------------------------------------------------------------
  function logSale(itemId, qty, customerLabel = "Customer", opts = {}) {
    ensureScanned();
    const item = state.inventory.find((i) => i.id === itemId);
    if (!item || item.stock <= 0) return;

    const actualQty = Math.min(qty, item.stock);
    const amount = actualQty * item.price;
    item.stock -= actualQty;
    item.soldQty += actualQty;
    item.revenue += amount;

    state.totalRevenue += amount;
    state.totalUnits += actualQty;

    const pack = LANG_PACK[state.lang];
    stopShouting(`Paused to log sale: ${customerLabel} · ${actualQty} ${item.unit} ${item.name} (₹${amount})`, {
      keepAudio: Boolean(opts.keepAudio)
    });

    el.vfTag.textContent = "SALE LOGGED";
    el.vfText.textContent = `${pack.saleInterrupt} → ${pack.saleConfirm(item.name, actualQty, item.unit, amount)}`;
    el.vfResumeRow.classList.remove("hidden");

    renderInventory();
    updateEarningsUI();
    logActivity(`${customerLabel} bought ${actualQty} ${item.unit} ${item.name}`, `+₹${amount}`);

    if (item.stock === 0) {
      handleItemSoldOut(item);
    }
  }

  function sellOutItem(itemId, opts = {}) {
    ensureScanned();
    const item = state.inventory.find((i) => i.id === itemId);
    if (!item) return;

    if (item.stock > 0) {
      const qty = item.stock;
      const amount = qty * item.price;
      item.stock = 0;
      item.soldQty += qty;
      item.revenue += amount;
      state.totalRevenue += amount;
      state.totalUnits += qty;
      updateEarningsUI();
      logActivity(`Final ${qty} ${item.unit} ${item.name} sold`, `+₹${amount}`);
    }

    handleItemSoldOut(item);
    renderInventory();
    startShouting({ suppressAudio: Boolean(opts.suppressAudio) });
  }

  function handleItemSoldOut(item) {
    const pack = LANG_PACK[state.lang];
    el.vfTag.textContent = "AUTO-CANCELLED";
    el.vfText.textContent = pack.soldOutMsg;
    el.vfResumeRow.classList.add("hidden");
    logActivity(`${item.name} hit 0 ${item.unit} — stopped calling ${item.name}`, "SOLD OUT");
  }

  function changePrice(itemId, newPrice, opts = {}) {
    ensureScanned();
    const item = state.inventory.find((i) => i.id === itemId);
    if (!item) return;

    const oldPrice = item.price;
    if (oldPrice !== newPrice) {
      item.oldPrice = oldPrice;
      item.price = newPrice;
    }

    const pack = LANG_PACK[state.lang];
    el.vfTag.textContent = "PRICE UPDATED";
    el.vfText.textContent = `${pack.priceInterrupt} → ${pack.priceConfirm(newPrice)}`;
    el.vfResumeRow.classList.add("hidden");

    renderInventory();
    updateTranslatorText();
    startShouting({ suppressAudio: Boolean(opts.suppressAudio) });
    logActivity(`${item.name} price updated ₹${oldPrice} → ₹${newPrice}/${item.unit}`, `₹${newPrice}/${item.unit}`);
  }

  // ---------------------------------------------------------------------------
  // Personal Translator
  // ---------------------------------------------------------------------------
  function updateTranslatorText() {
    const cust = CUSTOMER_TRANSLATIONS[state.customerLang] || CUSTOMER_TRANSLATIONS.te;
    const apple = state.inventory.find((i) => i.id === "apples");
    const applePrice = apple ? apple.price : 40;

    el.custBubbleLabel.textContent = cust.label;
    el.custBubbleText.textContent = cust.text;
    el.custBubbleGloss.textContent = cust.gloss;

    const pack = LANG_PACK[state.lang];
    el.vendorBubbleLabel.textContent = `PUKAR → VENDOR (${pack.label})`;
    el.vendorBubbleText.textContent = cust.toVendor[state.lang] || cust.toVendor.hi;
    el.vendorReplyText.textContent = pack.vendorReply(applePrice);
    el.translatorDealTotal.textContent = `2 kg Apples · ₹${applePrice * 2}`;
  }

  function runTranslatorDemo() {
    updateTranslatorText();
    el.vendorReplyBubble.classList.remove("hidden");
    logActivity(`Translated ${state.customerLang.toUpperCase()} customer ↔ ${state.lang.toUpperCase()} vendor`, "TRANSLATED");
  }

  function completeTranslatedSale() {
    ensureScanned();
    el.vendorReplyBubble.classList.remove("hidden");
    const apple = state.inventory.find((i) => i.id === "apples");
    if (apple && apple.stock > 0) {
      const qty = Math.min(2, apple.stock);
      const amount = qty * apple.price;
      apple.stock -= qty;
      apple.soldQty += qty;
      apple.revenue += amount;
      state.totalRevenue += amount;
      state.totalUnits += qty;
      updateEarningsUI();
      renderInventory();
      logActivity(`Translated customer bought ${qty} kg Apples`, `+₹${amount}`);
      if (apple.stock === 0) handleItemSoldOut(apple);
    } else {
      logActivity("Translated inquiry answered (Apples sold out; offered Bananas)", "TRANSLATED");
    }
  }

  // ---------------------------------------------------------------------------
  // End-of-Day Sales Report (Govindpuri)
  // ---------------------------------------------------------------------------
  function openReportView() {
    ensureScanned();
    // If user jumped straight to Slide 08 without running prior sales, seed realistic demo tally
    if (state.totalRevenue === 0) {
      const apples = state.inventory.find((i) => i.id === "apples");
      const bananas = state.inventory.find((i) => i.id === "bananas");
      const tomatoes = state.inventory.find((i) => i.id === "tomatoes");
      if (apples) { apples.soldQty = 5; apples.stock = 0; apples.revenue = 230; }
      if (bananas) { bananas.soldQty = 3; bananas.stock = 3; bananas.revenue = 90; }
      if (tomatoes) { tomatoes.soldQty = 2; tomatoes.stock = 6; tomatoes.revenue = 50; }
      state.totalRevenue = 370;
      state.totalUnits = 10;
      updateEarningsUI();
      renderInventory();
    }

    const sorted = [...state.inventory].sort((a, b) => b.revenue - a.revenue || b.soldQty - a.soldQty);
    const topItem = sorted[0] || state.inventory[0];
    const maxRev = Math.max(1, ...sorted.map((i) => i.revenue));

    el.reportTotalRevenue.textContent = `₹${state.totalRevenue}`;
    el.reportTopItem.textContent = topItem.name.toUpperCase();
    el.reportSummaryLine.textContent =
      `In Govindpuri today, the highest demand item was ${topItem.name} (${topItem.soldQty} ${topItem.unit} sold · ₹${topItem.revenue}).`;

    el.reportBarsContainer.innerHTML = sorted
      .map((item) => {
        const pct = Math.round((item.revenue / maxRev) * 100);
        return `
          <div class="report-bar-row">
            <div class="report-bar-meta">
              <span>${item.emoji} ${item.name} (${item.soldQty} ${item.unit})</span>
              <span>₹${item.revenue}</span>
            </div>
            <div class="report-bar-track">
              <div class="report-bar-fill" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    showPhoneView("viewReport");
  }

  // ---------------------------------------------------------------------------
  // Rendering Inventory, Earnings & Activity Log
  // ---------------------------------------------------------------------------
  function renderInventory() {
    const availableCount = state.inventory.filter((i) => i.stock > 0).length;
    el.inStockCount.textContent = `${availableCount} / ${state.inventory.length}`;
    el.totalUnitsSold.textContent = String(state.totalUnits);

    const pack = LANG_PACK[state.lang];
    el.vendorItemsGrid.innerHTML = state.inventory
      .map((item) => {
        const pct = Math.round((item.stock / item.maxStock) * 100);
        const barClass = item.stock === 0 ? "empty" : pct <= 40 ? "low" : "";
        const soldOutClass = item.stock === 0 ? "sold-out" : "";
        const oldPriceHtml = item.oldPrice ? `<span class="item-old-price">₹${item.oldPrice}</span>` : "";
        const regionalName = pack.items[item.id] || item.name;
        return `
          <div class="item-card ${soldOutClass}" data-id="${item.id}">
            ${item.stock === 0 ? '<div class="sold-out-stamp">KHATAM · SOLD OUT</div>' : ""}
            <div class="item-card-top">
              <span class="item-emoji">${item.emoji}</span>
              <span class="item-price-badge">${oldPriceHtml}₹${item.price}/${item.unit}</span>
            </div>
            <div class="item-name-row">
              <strong>${item.name}</strong>
              <small>${regionalName}</small>
            </div>
            <div class="item-name-row" style="margin-top:2px;">
              <small>LEFT</small>
              <strong>${item.stock} ${item.unit}</strong>
            </div>
            <div class="stock-bar-track">
              <div class="stock-bar-fill ${barClass}" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function updateEarningsUI() {
    el.totalEarningsValue.textContent = `₹${state.totalRevenue}`;
    el.totalUnitsSold.textContent = String(state.totalUnits);
  }

  function logActivity(text, badge) {
    state.activityLog.unshift({ text, badge });
    if (state.activityLog.length > 10) state.activityLog.pop();
    el.activityCount.textContent = `${state.activityLog.length} EVENTS`;
    el.activityList.innerHTML = state.activityLog
      .map((entry) => `<div class="activity-row"><span>${entry.text}</span><small>${entry.badge}</small></div>`)
      .join("");
  }

  // ---------------------------------------------------------------------------
  // Gemini Voice Audio Playback (Local File -> Attached Clip -> Browser Voice Fallback)
  // ---------------------------------------------------------------------------
  function stopCurrentAudio() {
    if (state.activeAudio) {
      state.activeAudio.pause();
      state.activeAudio = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speakBrowserVoice(text, langCode = "en") {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const map = { hi: "hi-IN", te: "te-IN", bn: "bn-IN", pa: "pa-IN", en: "en-IN" };
    utter.lang = map[langCode] || "en-IN";
    utter.rate = 1.02;
    setTimeout(() => {
      window.speechSynthesis.speak(utter);
    }, 40);
  }

  async function playClipWithFallback(clipPath, fallbackText, nextClipPath = null) {
    stopCurrentAudio();
    const src = state.attachedClips[clipPath] || clipPath;

    try {
      const audio = new Audio(src);
      state.activeAudio = audio;
      await audio.play();
      el.audioStatusPill.textContent = "PLAYING GEMINI CLIP";
      audio.onended = () => {
        if (nextClipPath) {
          el.audioStatusPill.textContent = "PLAYING REPLY CLIP";
          setTimeout(() => {
            if (state.activeAudio === audio || state.activeAudio === null) {
              playClipWithFallback(nextClipPath, fallbackText, null);
            }
          }, 350);
        } else {
          el.audioStatusPill.textContent = "CLIP FINISHED";
        }
      };
    } catch (_err) {
      el.audioStatusPill.textContent = "BROWSER VOICE PREVIEW";
      speakBrowserVoice(fallbackText, "en");
    }
  }

  // ---------------------------------------------------------------------------
  // PPT Slide Controller
  // ---------------------------------------------------------------------------
  function goToSlide(index) {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, index));
    state.currentSlide = clamped;
    const slide = SLIDES[clamped];

    // Sidebar active state
    document.querySelectorAll("#slideNavList .nav-item").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === clamped);
    });

    // Slide header & bullets
    el.topSlideCrumb.textContent = slide.crumb;
    el.pptSlideNum.textContent = `SLIDE 0${clamped + 1} / 0${SLIDES.length}`;
    el.pptTitle.textContent = slide.title;
    el.pptSubtitle.textContent = slide.subtitle;
    el.pptBullets.innerHTML = slide.bullets.map((b) => `<li>${b}</li>`).join("");

    // Audio card
    el.audioSlotFilename.textContent = slide.primaryClip;
    el.audioScriptBox.textContent = `"${slide.script}"`;
    el.audioStatusPill.textContent = state.attachedClips[slide.primaryClip]
      ? "ATTACHED CLIP READY"
      : "GEMINI VOICE READY";

    if (slide.secondaryClip) {
      el.secondaryAudioRow.style.display = "flex";
      el.secondaryClipName.textContent = slide.secondaryClip;
    } else {
      el.secondaryAudioRow.style.display = "none";
    }

    // Slide action buttons
    el.slideActionsContainer.innerHTML = "";
    slide.actions.forEach((act) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `demo-action-btn ${act.style || ""}`.trim();
      btn.textContent = act.label;
      btn.addEventListener("click", act.run);
      el.slideActionsContainer.appendChild(btn);
    });

    // Slide dots
    el.slideDots.innerHTML = SLIDES.map((_, i) =>
      `<button type="button" class="slide-dot ${i === clamped ? "active" : ""}" data-dot="${i}" aria-label="Go to slide ${i + 1}"></button>`
    ).join("");

    el.prevSlideBtn.disabled = clamped === 0;
    el.nextSlideBtn.disabled = clamped === SLIDES.length - 1;

    // Sync phone view for the slide
    if (slide.view !== "viewIntro" && slide.view !== "viewScan") {
      ensureScanned();
    }
    if (slide.view === "viewReport") {
      openReportView();
    } else {
      showPhoneView(slide.view);
    }
  }

  function resetDemo() {
    stopCurrentAudio();
    stopShouting('Tap "Load Cart Photo" to scan your items and start calling customers.');
    state.scanned = false;
    state.inventory = createInitialInventory();
    state.activityLog = [];
    state.totalRevenue = 0;
    state.totalUnits = 0;
    state.shoutIndex = 0;

    el.scanEmptyState.classList.remove("hidden");
    el.scanPreviewBox.classList.add("hidden");
    el.bboxLayer.classList.remove("visible");
    el.goToLiveCartBtn.classList.add("hidden");
    el.scanStatusText.textContent = "Waiting for cart photo...";
    el.vendorReplyBubble.classList.add("hidden");
    el.vfTag.textContent = "ASSISTANT READY";
    el.vfText.textContent = "Tap the big mic button anytime to log a sale or change a price.";
    el.vfResumeRow.classList.add("hidden");
    el.activityCount.textContent = "0 EVENTS";
    el.activityList.innerHTML = '<div class="activity-empty">No sales logged yet. Step through Slides 02 → 08 to run the full demo.</div>';

    updateEarningsUI();
    renderInventory();
    updateTranslatorText();
    goToSlide(0);
  }

  // ---------------------------------------------------------------------------
  // Wire Events
  // ---------------------------------------------------------------------------
  el.slideNavList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-slide]");
    if (btn) goToSlide(Number(btn.dataset.slide));
  });

  el.slideDots.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-dot]");
    if (dot) goToSlide(Number(dot.dataset.dot));
  });

  el.prevSlideBtn.addEventListener("click", () => goToSlide(state.currentSlide - 1));
  el.nextSlideBtn.addEventListener("click", () => goToSlide(state.currentSlide + 1));

  el.sidebarLangGroup.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-lang]");
    if (pill) setVendorLang(pill.dataset.lang);
  });

  el.togglePresenterBtn.addEventListener("click", () => {
    document.body.classList.toggle("clean-view");
    const isClean = document.body.classList.contains("clean-view");
    el.togglePresenterBtn.textContent = isClean ? "SHOW PRESENTER (H)" : "CLEAN VIEW (H)";
  });

  el.resetDemoBtn.addEventListener("click", resetDemo);

  // Phone navigation tabs
  document.querySelectorAll(".phone-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const view = tab.dataset.view;
      if (view === "viewReport") {
        openReportView();
      } else {
        if (view === "viewCart" || view === "viewTranslator") ensureScanned();
        showPhoneView(view);
      }
    });
  });

  el.introStartBtn.addEventListener("click", () => goToSlide(1));
  el.useDemoCartBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerDemoCartScan();
  });
  el.browseCartImageBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    el.cartImageInput.click();
  });
  el.scanDropzone.addEventListener("click", () => {
    if (!state.scanned) triggerDemoCartScan();
  });
  el.scanDropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    el.scanDropzone.classList.add("dragover");
  });
  el.scanDropzone.addEventListener("dragleave", () => {
    el.scanDropzone.classList.remove("dragover");
  });
  el.scanDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    el.scanDropzone.classList.remove("dragover");
    const file = e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) handleCustomImageFile(file);
  });
  el.cartImageInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) handleCustomImageFile(file);
  });
  el.goToLiveCartBtn.addEventListener("click", () => {
    goToSlide(2);
    startShouting();
  });

  el.phoneShoutToggleBtn.addEventListener("click", () => {
    if (state.isShouting) {
      stopShouting("Paused by vendor.");
    } else {
      startShouting();
    }
  });

  el.resumeShoutingBtn.addEventListener("click", () => startShouting());

  // Giant mic button simulates listening + logging next realistic voice command
  el.giantMicBtn.addEventListener("click", () => {
    el.giantMicBtn.classList.add("listening");
    stopShouting("Listening to vendor...");
    setTimeout(() => {
      el.giantMicBtn.classList.remove("listening");
      const slide = SLIDES[state.currentSlide];
      if (slide.id === 4) {
        changePrice("apples", 50);
      } else if (slide.id === 5) {
        sellOutItem("apples");
      } else {
        logSale("apples", 2, "Mr. A");
      }
    }, 650);
  });

  // Translator events
  el.customerLangSelect.addEventListener("change", (e) => {
    state.customerLang = e.target.value;
    updateTranslatorText();
  });
  el.completeTranslatedSaleBtn.addEventListener("click", completeTranslatedSale);

  // Audio playback buttons
  el.playGeminiClipBtn.addEventListener("click", () => {
    const slide = SLIDES[state.currentSlide];
    if (typeof slide.onPlay === "function") slide.onPlay();
    playClipWithFallback(slide.primaryClip, slide.script, slide.secondaryClip || null);
  });

  el.playSecondaryClipBtn.addEventListener("click", () => {
    const slide = SLIDES[state.currentSlide];
    if (slide.secondaryClip) {
      playClipWithFallback(slide.secondaryClip, slide.script);
    }
  });

  el.attachAudioInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const slide = SLIDES[state.currentSlide];
    const url = URL.createObjectURL(file);
    state.attachedClips[slide.primaryClip] = url;
    el.audioStatusPill.textContent = `ATTACHED: ${file.name}`;
  });

  // Keyboard shortcuts (PPT style)
  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") return;
    if (e.key === "ArrowRight" || e.key === " ") {
      e.preventDefault();
      goToSlide(state.currentSlide + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToSlide(state.currentSlide - 1);
    } else if (e.key.toLowerCase() === "h") {
      el.togglePresenterBtn.click();
    }
  });

  // Initialize
  renderInventory();
  updateTranslatorText();
  goToSlide(0);
})();
