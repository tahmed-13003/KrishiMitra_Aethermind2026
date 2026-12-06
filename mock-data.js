// Static UI Mockup Data + Exact 25-Class Crop Disease Dictionary for KrishiMitra Round 1 Prototype
window.KM_MOCK_DATA = {
  roles: {
    farmer: {
      id: "farmer",
      name: { bn: "মোঃ রহিম উদ্দিন", en: "Md. Rahim Uddin" },
      memberId: { bn: "সদস্য আইডি: KM-৭৮২৩", en: "Member ID: KM-7823" },
      initials: { bn: "রউ", en: "RU" },
      defaultCredential: "01712-345678",
      defaultPin: "1234"
    },
    biz: {
      id: "biz",
      name: { bn: "তারিকুল ইসলাম", en: "Tariqul Islam" },
      memberId: { bn: "উদ্যোক্তা: BIZ-MYM-০৯", en: "Entrepreneur: BIZ-MYM-09" },
      initials: { bn: "তা", en: "TI" },
      defaultCredential: "BIZ-MYM-09",
      defaultPin: "2026"
    },
    officer: {
      id: "officer",
      name: { bn: "কৃষিবিদ ফারহানা আক্তার", en: "Krishibid Farhana Akter" },
      memberId: { bn: "উপজেলা কৃষি কর্মকর্তা (UAO)", en: "Upazila Agri Officer (UAO)" },
      initials: { bn: "ফা", en: "FA" },
      defaultCredential: "DAE-UAO-441",
      defaultPin: "9988"
    }
  },

  // Exact class_labels.json index map (25 classes across Pepper, Potato, Rice, Tomato, Wheat)
  classLabels: {
    "0": "Pepper__bell___Bacterial_spot",
    "1": "Pepper__bell___healthy",
    "2": "Potato___Early_blight",
    "3": "Potato___Late_blight",
    "4": "Potato___healthy",
    "5": "Rice___Bacterial_blight",
    "6": "Rice___Blast",
    "7": "Rice___Brown_spot",
    "8": "Rice___Healthy",
    "9": "Rice___Sheath_blight",
    "10": "Rice___Tungro",
    "11": "Tomato_Bacterial_spot",
    "12": "Tomato_Early_blight",
    "13": "Tomato_Late_blight",
    "14": "Tomato_Leaf_Mold",
    "15": "Tomato_Septoria_leaf_spot",
    "16": "Tomato_Spider_mites_Two_spotted_spider_mite",
    "17": "Tomato__Target_Spot",
    "18": "Tomato__Tomato_YellowLeaf__Curl_Virus",
    "19": "Tomato__Tomato_mosaic_virus",
    "20": "Tomato_healthy",
    "21": "Wheat___Blast",
    "22": "Wheat___Healthy",
    "23": "Wheat___Leaf_blight",
    "24": "Wheat___Leaf_rust"
  },

  // Exact treatments.json database mirrored for UI preview + fallback English labels
  cropTreatments: {
    "Pepper__bell___Bacterial_spot": {
      name_bn: "মরিচের ব্যাকটেরিয়াল স্পট রোগ",
      name_en: "Bell Pepper Bacterial Spot",
      severity: "মাঝারি (Moderate)",
      steps_bn: [
        "কপার হাইড্রোক্সাইড বা বোর্দো মিশ্রণ ২ গ্রাম/লিটার পানিতে মিশিয়ে স্প্রে করুন",
        "আক্রান্ত পাতা ও ফল সংগ্রহ করে ধ্বংস করুন",
        "রোগমুক্ত বীজ ব্যবহার করুন এবং গাছে উপরের দিক থেকে পানি ছিটানো বন্ধ করুন"
      ],
      organic_bn: "নিম তেল (৫ মিলি/লিটার পানি) স্প্রে করুন"
    },
    "Pepper__bell___healthy": {
      name_bn: "সুস্থ মরিচ গাছ",
      name_en: "Healthy Bell Pepper",
      severity: "সুস্থ (Healthy)",
      steps_bn: ["গাছটি সম্পূর্ণ সুস্থ আছে। নিয়মিত সুষম সার ও পরিমিত সেচ বজায় রাখুন।"],
      organic_bn: "জৈব সার বা ভার্মিকম্পোস্ট ব্যবহার অব্যাহত রাখুন"
    },
    "Potato___Early_blight": {
      name_bn: "আলুর আর্লি ব্লাইট (আগাম ধ্বসা রোগ)",
      name_en: "Potato Early Blight",
      severity: "মাঝারি (Moderate)",
      steps_bn: [
        "ম্যানকোজেব (Mancozeb) বা ইপ্রোডিয়ন গ্রুপের ছত্রাকনাশক ২ গ্রাম/লিটার পানিতে মিশিয়ে স্প্রে করুন",
        "আক্রান্ত নিচের পাতাগুলো ছিঁড়ে জমি থেকে দূরে পুঁতে ফেলুন",
        "সুষম মাত্রায় পটাশ সার প্রয়োগ করুন"
      ],
      organic_bn: "ট্রাইকোডার্মা ভিরিডি বা নিম তেল স্প্রে করুন"
    },
    "Potato___Late_blight": {
      name_bn: "আলুর লেট ব্লাইট (নাবি ধ্বসা রোগ)",
      name_en: "Potato Late Blight",
      severity: "তীব্র (Severe)",
      steps_bn: [
        "মেটালাক্সিল + ম্যানকোজেব (রিডোমিল গোল্ড) ২ গ্রাম/লিটার পানিতে মিশিয়ে স্প্রে করুন",
        "আক্রান্ত গাছ তুলে মাটির নিচে পুঁতে ফেলুন",
        "সেচ দেওয়া সাময়িকভাবে কমিয়ে দিন"
      ],
      organic_bn: "ট্রাইকোডার্মা ভিরিডি জৈব ছত্রাকনাশক ব্যবহার করুন"
    },
    "Potato___healthy": {
      name_bn: "সুস্থ আলু গাছ",
      name_en: "Healthy Potato",
      severity: "সুস্থ (Healthy)",
      steps_bn: ["গাছটি সম্পূর্ণ সুস্থ আছে। নিয়মিত পরিচর্যা ও আগাছা পরিষ্কার রাখুন।"],
      organic_bn: "জৈব কম্পোস্ট সার ব্যবহার অব্যাহত রাখুন"
    },
    "Tomato_Bacterial_spot": {
      name_bn: "টমেটোর ব্যাকটেরিয়াল স্পট রোগ",
      name_en: "Tomato Bacterial Spot",
      severity: "মাঝারি (Moderate)",
      steps_bn: [
        "কপার অক্সিক্লোরাইড ২ গ্রাম/লিটার পানিতে মিশিয়ে স্প্রে করুন",
        "আক্রান্ত পাতা ও ডাল ছাঁটাই করে পুড়িয়ে ফেলুন",
        "জমিতে পানি জমতে দেবেন না"
      ],
      organic_bn: "বোর্দো মিশ্রণ বা নিম তেল স্প্রে করুন"
    },
    "Tomato_Early_blight": {
      name_bn: "টমেটোর আর্লি ব্লাইট (আগাম ধ্বসা রোগ)",
      name_en: "Tomato Early Blight",
      severity: "মাঝারি (Moderate)",
      steps_bn: [
        "ম্যানকোজেব (Mancozeb) গ্রুপের ছত্রাকনাশক ২ গ্রাম/লিটার পানিতে মিশিয়ে স্প্রে করুন",
        "গাছের নিচের আক্রান্ত ও হলুদ পাতাগুলো ছিঁড়ে ফেলুন",
        "গাছের গোড়ায় পানি জমতে দেবেন না"
      ],
      organic_bn: "নিম তেল (৫ মিলি/লিটার পানি) অথবা বোর্দো মিশ্রণ স্প্রে করুন"
    },
    "Tomato_Late_blight": {
      name_bn: "টমেটোর লেট ব্লাইট (নাবি ধ্বসা রোগ)",
      name_en: "Tomato Late Blight",
      severity: "তীব্র (Severe)",
      steps_bn: [
        "মেটালাক্সিল + ম্যানকোজেব (রিডোমিল গোল্ড) ২ গ্রাম/লিটার পানিতে মিশিয়ে স্প্রে করুন",
        "আক্রান্ত পাতা ও ফল দ্রুত জমি থেকে সরিয়ে মাটিতে পুঁতে ফেলুন",
        "কুয়াশাচ্ছন্ন ও স্যাঁতসেঁতে আবহাওয়ায় নিয়মিত পর্যবেক্ষণ করুন"
      ],
      organic_bn: "ট্রাইকোডার্মা ভিরিডি বা বোর্দো মিশ্রণ ব্যবহার করুন"
    },
    "Tomato_Leaf_Mold": {
      name_bn: "টমেটোর লিফ মোল্ড (পাতার ছত্রাক রোগ)",
      name_en: "Tomato Leaf Mold",
      severity: "মাঝারি (Moderate)",
      steps_bn: [
        "কার্বেন্ডাজিম বা ম্যানকোজেব ২ গ্রাম/লিটার পানিতে মিশিয়ে পাতার নিচে স্প্রে করুন",
        "গাছের মাঝে আলো-বাতাস চলাচলের ব্যবস্থা করুন",
        "অতিরিক্ত ইউরিয়া সার প্রয়োগ বন্ধ রাখুন"
      ],
      organic_bn: "নিম তেল (৫ মিলি/লিটার পানি) স্প্রে করুন"
    },
    "Tomato_Septoria_leaf_spot": {
      name_bn: "টমেটোর সেপ্টোরিয়া লিফ স্পট রোগ",
      name_en: "Tomato Septoria Leaf Spot",
      severity: "মাঝারি (Moderate)",
      steps_bn: [
        "ক্লোরোথালোনিল বা ম্যানকোজেব ২ গ্রাম/লিটার পানিতে মিশিয়ে ৭-১০ দিন পরপর স্প্রে করুন",
        "আক্রান্ত নিচের পাতাগুলো ছিঁড়ে ফেলুন",
        "গাছের গোড়ায় সরাসরি সেচ দিন, পাতায় পানি দেবেন না"
      ],
      organic_bn: "কপার সাবান বা নিম তেল ব্যবহার করুন"
    },
    "Tomato_Spider_mites_Two_spotted_spider_mite": {
      name_bn: "টমেটোর লাল মাকড় (স্পাইডার মাইট) আক্রমণ",
      name_en: "Tomato Two-Spotted Spider Mite",
      severity: "মাঝারি (Moderate)",
      steps_bn: [
        "অ্যাবামেকটিন (ভার্টিমেক) ১.২ মিলি/লিটার পানিতে মিশিয়ে পাতার নিচে স্প্রে করুন",
        "আক্রান্ত পাতাগুলো অপসারণ করুন",
        "খরা মৌসুমে পরিমিত সেচ দিয়ে আর্দ্রতা বজায় রাখুন"
      ],
      organic_bn: "নিম তেল (৫ মিলি/লিটার পানি) অথবা সাবান পানি স্প্রে করুন"
    },
    "Tomato__Target_Spot": {
      name_bn: "টমেটোর টার্গেট স্পট রোগ",
      name_en: "Tomato Target Spot",
      severity: "মাঝারি (Moderate)",
      steps_bn: [
        "অ্যাজোক্সিস্ট্রবিন বা ম্যানকোজেব ২ গ্রাম/লিটার পানিতে মিশিয়ে স্প্রে করুন",
        "আক্রান্ত পাতা ও ডালপালা পরিষ্কার করুন",
        "ফসল সংগ্রহের পর জমির আবর্জনা পুড়িয়ে ফেলুন"
      ],
      organic_bn: "ট্রাইকোডার্মা জৈব ছত্রাকনাশক স্প্রে করুন"
    },
    "Tomato__Tomato_YellowLeaf__Curl_Virus": {
      name_bn: "টমেটোর পাতা কোঁকড়ানো ভাইরাস রোগ",
      name_en: "Tomato Yellow Leaf Curl Virus",
      severity: "তীব্র (Severe)",
      steps_bn: [
        "বাহক পোকা (সাদা মাছি) দমনে ইমিডাক্লোপ্রিড (অ্যাডমায়ার) ০.৫ মিলি/লিটার পানিতে মিশিয়ে স্প্রে করুন",
        "আক্রান্ত গাছ দ্রুত তুলে মাটিতে পুঁতে ফেলুন",
        "জমিতে হলুদ আঠালো ফাঁদ (Yellow Sticky Trap) ব্যবহার করুন"
      ],
      organic_bn: "নিম তেল স্প্রে করুন এবং হলুদ আঠালো ফাঁদ ব্যবহার করুন"
    },
    "Tomato__Tomato_mosaic_virus": {
      name_bn: "টমেটোর মোজাইক ভাইরাস রোগ",
      name_en: "Tomato Mosaic Virus",
      severity: "তীব্র (Severe)",
      steps_bn: [
        "আক্রান্ত গাছ শিকড়সহ তুলে পুড়িয়ে ফেলুন (ভাইরাস রোগের সরাসরি ওষুধ নেই)",
        "কাজের যন্ত্রপাতি ও হাত সাবান পানি দিয়ে পরিষ্কার রাখুন",
        "রোগ প্রতিরোধী জাত চাষ করুন"
      ],
      organic_bn: "দুধ ও পানির মিশ্রণ (১:৯ অনুপাতে) স্প্রে করলে সংক্রমণ ছড়ানো কমে"
    },
    "Tomato_healthy": {
      name_bn: "সুস্থ টমেটো গাছ",
      name_en: "Healthy Tomato",
      severity: "সুস্থ (Healthy)",
      steps_bn: ["গাছটি সম্পূর্ণ সুস্থ আছে। নিয়মিত সুষম সার ও পরিমিত সেচ বজায় রাখুন।"],
      organic_bn: "ভার্মিকম্পোস্ট বা জৈব সার ব্যবহার অব্যাহত রাখুন"
    },
    "Rice___Blast": {
      name_bn: "ধানের ব্লাস্ট রোগ (Rice Blast)",
      name_en: "Rice Blast Disease",
      severity: "তীব্র (Severe)",
      steps_bn: [
        "ট্রাইসাইক্লাজল (Tricyclazole) গ্রুপের ছত্রাকনাশক যেমন ট্রুপার ৭৫ ডব্লিউপি ১ গ্রাম/লিটার পানিতে মিশিয়ে বিকেলে স্প্রে করুন",
        "জমিতে ইউরিয়া সার উপরিপ্রয়োগ সাময়িকভাবে বন্ধ রাখুন এবং বিঘাপ্রতি ৫ কেজি পটাশ সার প্রয়োগ করুন",
        "জমিতে সবসময় ২-৩ ইঞ্চি পানি ধরে রাখুন (জমি শুকনো রাখবেন না)"
      ],
      organic_bn: "রোগ প্রতিরোধী জাত (যেমন ব্রি ধান৮৮ বা ব্রি ধান৮৯) চাষ করুন এবং আক্রান্ত খড় পুড়িয়ে ফেলুন"
    },
    "Rice___Bacterial_blight": {
      name_bn: "ধানের পাতাপোড়া রোগ (Bacterial Leaf Blight)",
      name_en: "Rice Bacterial Leaf Blight",
      severity: "তীব্র (Severe)",
      steps_bn: [
        "রোগ দেখা দিলে জমির পানি বের করে দিয়ে ৭-১০ দিন জমি শুকিয়ে নিন",
        "ইউরিয়া সার প্রয়োগ সম্পূর্ণ বন্ধ রাখুন এবং বিঘাপ্রতি ৫ কেজি এমওপি (পটাশ) সার প্রয়োগ করুন",
        "কপার হাইড্রোক্সাইড বা বোর্দো মিশ্রণ ২ গ্রাম/লিটার পানিতে মিশিয়ে স্প্রে করুন"
      ],
      organic_bn: "ঝড়-বৃষ্টির পর পটাশ সার প্রয়োগ করুন এবং সুষম মাত্রায় জৈব সার ব্যবহার করুন"
    },
    "Rice___Sheath_blight": {
      name_bn: "ধানের খোলপোড়া রোগ (Sheath Blight)",
      name_en: "Rice Sheath Blight",
      severity: "মাঝারি (Moderate)",
      steps_bn: [
        "হেক্সাকোনাজল (কনটাফ ৫ ইসি) ২ মিলি/লিটার অথবা অ্যাজোক্সিস্ট্রবিন + ডাইফেনোকোনাজল ১ মিলি/লিটার পানিতে মিশিয়ে গাছের গোড়ায় স্প্রে করুন",
        "জমির পানি পর্যায়ক্রমে শুকানো ও সেচ দেওয়ার (AWD) ব্যবস্থা করুন",
        "জমির আইল ও ভেতরের আগাছা পরিষ্কার রাখুন"
      ],
      organic_bn: "ট্রাইকোডার্মা ভিরিডি জৈব ছত্রাকনাশক প্রয়োগ করুন এবং ঘন করে চারা রোপণ এড়িয়ে চলুন"
    },
    "Rice___Brown_spot": {
      name_bn: "ধানের বাদামি দাগ রোগ (Brown Spot)",
      name_en: "Rice Brown Spot",
      severity: "মাঝারি (Moderate)",
      steps_bn: [
        "কার্বেন্ডাজিম বা ম্যানকোজেব গ্রুপের ছত্রাকনাশক ২ গ্রাম/লিটার পানিতে মিশিয়ে ১০ দিন পরপর ২ বার স্প্রে করুন",
        "জমিতে সুষম মাত্রায় পটাশ, জিংক ও ফসফেট সার প্রয়োগ নিশ্চিত করুন (পুষ্টির অভাবে এ রোগ বেশি হয়)",
        "বপনের আগে গরম পানিতে (৫২-৫৫° সে. তাপমাত্রায় ১৫ মিনিট) বা প্রোভ্যাক্স দিয়ে বীজ শোধন করুন"
      ],
      organic_bn: "জমিতে প্রচুর পরিমাণে পচা গোবর বা ভার্মিকম্পোস্ট জৈব সার প্রয়োগ করুন"
    },
    "Rice___Tungro": {
      name_bn: "ধানের টুংরো রোগ (Rice Tungro Virus)",
      name_en: "Rice Tungro Virus",
      severity: "তীব্র (Severe)",
      steps_bn: [
        "বাহক পোকা (সবুজ পাতাফড়িং) দমনে ইমিডাক্লোপ্রিড (অ্যাডমায়ার) ০.৫ মিলি/লিটার বা থায়ামেথক্সাম স্প্রে করুন",
        "আক্রান্ত গাছগুলো গোড়াসহ তুলে মাটিতে পুঁতে ফেলুন",
        "আক্রান্ত জমির পাশে আলোক ফাঁদ (Light Trap) ব্যবহার করে পাতাফড়িং দমন করুন"
      ],
      organic_bn: "হাতজাল দিয়ে সবুজ পাতাফড়িং ধরে ধ্বংস করুন এবং জমিতে ডালপালা পুঁতে পাখি বসার ব্যবস্থা করুন"
    },
    "Rice___False_smut": {
      name_bn: "ধানের লক্ষ্মীর গু রোগ (False Smut)",
      name_en: "Rice False Smut",
      severity: "মাঝারি (Moderate)",
      steps_bn: [
        "ধানের থোড় আসার সময় (শিষ বের হওয়ার আগে) প্রোপিকোনাজল (টিল্ট ২৫০ ইসি) ১ মিলি/লিটার পানিতে মিশিয়ে প্রতিরোধমূলক স্প্রে করুন",
        "আক্রান্ত গুটিগুলো সাবধানে সংগ্রহ করে পলিথিনে ভরে মাটিতে পুঁতে ফেলুন (ঝাঁকি দেবেন না)",
        "অতিরিক্ত ইউরিয়া সার প্রয়োগ পরিহার করুন"
      ],
      organic_bn: "পরবর্তী মৌসুমে রোগমুক্ত প্রত্যয়িত বীজ ব্যবহার করুন এবং জমির আগাছা পরিষ্কার রাখুন"
    },
    "Rice___Healthy": {
      name_bn: "সুস্থ ধান গাছ (Healthy Rice)",
      name_en: "Healthy Rice Plant",
      severity: "সুস্থ (Healthy)",
      steps_bn: ["আপনার ধান গাছ সম্পূর্ণ সুস্থ আছে। নিয়মিত সুষম সার, পরিমিত সেচ ও আগাছা পরিষ্কার বজায় রাখুন।"],
      organic_bn: "জমিতে পার্চিং (ডালপালা পুঁতে দেওয়া) পদ্ধতি ব্যবহার করে উপকারী পোকা ও পাখি সংরক্ষণ করুন"
    },
    "Wheat___Blast": {
      name_bn: "গমের ব্লাস্ট রোগ (Wheat Blast)",
      name_en: "Wheat Blast Disease",
      severity: "তীব্র (Severe)",
      steps_bn: [
        "গমের শীষ বের হওয়ার সময় ট্রাইফ্লক্সিস্ট্রবিন + টেবুকোনাজল (নাটিভো ৭৫ ডব্লিউজি) ১ গ্রাম/লিটার পানিতে মিশিয়ে স্প্রে করুন",
        "আক্রান্ত জমির ফসল ও খড় পুড়িয়ে ধ্বংস করুন এবং ওই বীজ পরবর্তী বছর বপন করবেন না",
        "রোগ প্রতিরোধী জাত যেমন বারি গম-৩৩ চাষ করুন"
      ],
      organic_bn: "বপনের আগে প্রোভ্যাক্স-২০০ দিয়ে বীজ শোধন করুন এবং ১৫-৩০ নভেম্বরের মধ্যে গম বপন সম্পন্ন করুন"
    },
    "Wheat___Leaf_rust": {
      name_bn: "গমের পাতার মরিচা রোগ (Leaf / Brown Rust)",
      name_en: "Wheat Leaf Rust",
      severity: "মাঝারি (Moderate)",
      steps_bn: [
        "রোগ দেখা দেওয়ার সাথে সাথে প্রোপিকোনাজল (টিল্ট ২৫০ ইসি) ১ মিলি/লিটার পানিতে স্প্রে করুন",
        "জমিতে অতিরিক্ত ইউরিয়া সার প্রয়োগ বন্ধ রাখুন এবং সুষম মাত্রায় পটাশ সার প্রয়োগ করুন",
        "আগাম ও রোগ প্রতিরোধী জাত (বারি গম-৩০, ৩২ বা ৩৩) চাষ করুন"
      ],
      organic_bn: "সঠিক সময়ে (নভেম্বর মাসে) বীজ বপন করুন এবং জমির আগাছা পরিষ্কার রাখুন"
    },
    "Wheat___Leaf_blight": {
      name_bn: "গমের পাতায় দাগ রোগ (Bipolaris Leaf Blight)",
      name_en: "Wheat Bipolaris Leaf Blight",
      severity: "মাঝারি (Moderate)",
      steps_bn: [
        "প্রোপিকোনাজল (টিল্ট ২৫০ ইসি) ১ মিলি/লিটার অথবা ম্যানকোজেব ২ গ্রাম/লিটার পানিতে ১০-১২ দিন পরপর স্প্রে করুন",
        "জমিতে সুষম মাত্রায় ইউরিয়া, টিএসপি, এমওপি ও জিংক সার প্রয়োগ নিশ্চিত করুন",
        "আক্রান্ত ফসলের অবশিষ্টাংশ জমি থেকে পরিষ্কার করে ফেলুন"
      ],
      organic_bn: "ট্রাইকোডার্মা ভিরিডি জৈব ছত্রাকনাশক ব্যবহার করুন এবং সুস্থ বীজ বপন করুন"
    },
    "Wheat___Healthy": {
      name_bn: "সুস্থ গম গাছ (Healthy Wheat)",
      name_en: "Healthy Wheat Plant",
      severity: "সুস্থ (Healthy)",
      steps_bn: ["আপনার গম গাছ সম্পূর্ণ সুস্থ আছে। সময়মতো সেচ ও সুষম সার ব্যবস্থাপনা বজায় রাখুন।"],
      organic_bn: "জমিতে জৈব সার ব্যবহার অব্যাহত রাখুন এবং নিয়মিত ক্ষেত পর্যবেক্ষণ করুন"
    }
  },

  // Showcase presets across crops + <50% uncertain fallback scenario
  cropPresets: {
    "Rice___Blast": {
      id: "Rice___Blast",
      diseaseKey: "Rice___Blast",
      image: "assets/rice-blast.jpg",
      statusColor: "red",
      confidenceNum: 94.7,
      humidity: { bn: "৮৬%", en: "86%" },
      temp: { bn: "২৮.৪°C", en: "28.4°C" },
      severityPct: 45,
      lesionLabel: { bn: "ব্লাস্ট স্পট • ৪২%", en: "Blast Lesion • 42%" },
      scientific: "Magnaporthe oryzae",
      description: {
        bn: "পাতার উপর স্পষ্ট বাদামী প্রান্তযুক্ত মাকু আকৃতির ধূসর দাগ দেখা যাচ্ছে। সময়মতো ব্যবস্থা না নিলে পাতা ঝলসে যেতে পারে।",
        en: "Spindle-shaped gray lesions with brown borders visible on the leaf blade. Early action stops panicle spread."
      },
      top3: [
        { disease_key: "Rice___Blast", confidence: 94.7 },
        { disease_key: "Rice___Brown_spot", confidence: 3.6 },
        { disease_key: "Rice___Bacterial_blight", confidence: 1.7 }
      ],
      stepsEn: [
        "Spray Tricyclazole 75 WP (1g/L water) in the late afternoon once rain stops.",
        "Pause Urea top-dressing temporarily and apply 5 kg/Bigha Potash (MoP).",
        "Maintain 2–3 inches of standing water; do not let the paddy field dry out."
      ],
      organicEn: "Plant resistant varieties (BRRI dhan-88 / 89) and burn infected crop straw.",
      botQuestion: { bn: "ধানের ব্লাস্ট রোগের জন্য ট্রাইসাইক্লাজোল কখন স্প্রে করব?", en: "When should I spray Tricyclazole for Rice Blast?" }
    },
    "Rice___Brown_spot": {
      id: "Rice___Brown_spot",
      diseaseKey: "Rice___Brown_spot",
      image: "assets/rice-brownspot.jpg",
      statusColor: "amber",
      confidenceNum: 91.2,
      humidity: { bn: "৭৯%", en: "79%" },
      temp: { bn: "৩০.১°C", en: "30.1°C" },
      severityPct: 26,
      lesionLabel: { bn: "বাদামি দাগ • ২৪%", en: "Brown Spot • 24%" },
      scientific: "Bipolaris oryzae",
      description: {
        bn: "পাতায় ডিম্বাকৃতি গাঢ় বাদামি তিলের মতো দাগ দেখা যাচ্ছে। সাধারণত পটাশ ও জিংকের অভাবে এ রোগ বেশি হয়।",
        en: "Oval dark-brown sesame spots visible, often linked to potassium and zinc deficiency in rice fields."
      },
      top3: [
        { disease_key: "Rice___Brown_spot", confidence: 91.2 },
        { disease_key: "Rice___Blast", confidence: 5.4 },
        { disease_key: "Rice___Healthy", confidence: 3.4 }
      ],
      stepsEn: [
        "Spray Carbendazim or Mancozeb (2g/L) twice at 10-day intervals.",
        "Ensure balanced Potash, Zinc, and Phosphate fertilization in the plot.",
        "Pre-treat seeds with hot water (52–55°C for 15 min) or Provax before next sowing."
      ],
      organicEn: "Enrich field topsoil with well-decomposed cowdung or vermicompost.",
      botQuestion: { bn: "ধানের বাদামি দাগ রোগ প্রতিরোধে কোন সার জরুরি?", en: "Which nutrients prevent Rice Brown Spot disease?" }
    },
    "Potato___Late_blight": {
      id: "Potato___Late_blight",
      diseaseKey: "Potato___Late_blight",
      image: "assets/potato-blight.jpg",
      statusColor: "red",
      confidenceNum: 88.6,
      humidity: { bn: "৮৯%", en: "89%" },
      temp: { bn: "২১.৫°C", en: "21.5°C" },
      severityPct: 68,
      lesionLabel: { bn: "নাবি ধ্বসা • ৬৮%", en: "Late Blight • 68%" },
      scientific: "Phytophthora infestans",
      description: {
        bn: "ঠান্ডা ও কুয়াশাচ্ছন্ন আবহাওয়ায় আলুর পাতায় জলছোপ কালচে দাগ দ্রুত ছড়িয়ে পড়ছে।",
        en: "Dark water-soaked necrotic lesions spreading rapidly on compound potato leaves in damp, cool weather."
      },
      top3: [
        { disease_key: "Potato___Late_blight", confidence: 88.6 },
        { disease_key: "Potato___Early_blight", confidence: 8.9 },
        { disease_key: "Potato___healthy", confidence: 2.5 }
      ],
      stepsEn: [
        "Spray Metalaxyl + Mancozeb (2g/L water) thoroughly across foliage.",
        "Pull out and bury severely infected plants safely underground.",
        "Temporarily reduce irrigation until wet fog clears."
      ],
      organicEn: "Use Trichoderma viride biological fungicide as preventive soil/foliar protection.",
      botQuestion: { bn: "আলুর নাবি ধ্বসা রোগ থেকে ক্ষেত বাঁচাব কীভাবে?", en: "How do I control Potato Late Blight quickly?" }
    },
    "Rice___Healthy": {
      id: "Rice___Healthy",
      diseaseKey: "Rice___Healthy",
      image: "assets/rice-healthy.jpg",
      statusColor: "emerald",
      confidenceNum: 98.4,
      humidity: { bn: "৭২%", en: "72%" },
      temp: { bn: "২৯.০°C", en: "29.0°C" },
      severityPct: 6,
      lesionLabel: { bn: "সুস্থ পাতা • ০%", en: "Healthy Blade • 0%" },
      scientific: "Oryza sativa • Optimal Chlorophyll",
      description: {
        bn: "পাতায় কোনো রোগ বা ক্ষতিকর দাগ নেই। ক্লোরোফিলের ঘনত্ব এবং সবুজ রঙ আদর্শ অবস্থায় রয়েছে।",
        en: "No fungal lesions detected. Leaf chlorophyll and plant health are in optimal condition."
      },
      top3: [
        { disease_key: "Rice___Healthy", confidence: 98.4 },
        { disease_key: "Rice___Brown_spot", confidence: 1.1 },
        { disease_key: "Rice___Blast", confidence: 0.5 }
      ],
      stepsEn: [
        "Your rice field is healthy — maintain balanced fertilization, timely irrigation, and weed control."
      ],
      organicEn: "Install bamboo perches (parching) across bunds so insectivorous birds control pests naturally.",
      botQuestion: { bn: "সুস্থ ধানে পরবর্তী ইউরিয়া কিস্তি কখন দেবো?", en: "When should I apply the next Urea split for healthy rice?" }
    },
    "Uncertain_Test": {
      id: "Uncertain_Test",
      diseaseKey: "Rice___Blast",
      image: "assets/rice-blast.jpg",
      statusColor: "amber",
      confidenceNum: 44.3,
      humidity: { bn: "৮১%", en: "81%" },
      temp: { bn: "২৭.৫°C", en: "27.5°C" },
      severityPct: 30,
      lesionLabel: { bn: "ঝাপসা ছবি • অনিশ্চিত", en: "Low Clarity • <50%" },
      scientific: "Low-Confidence Triage (<50% Guardrail)",
      description: {
        bn: "ছবির আলো কম থাকায় বা অস্পষ্ট হওয়ায় AI নিশ্চিত নয় (৪৪.৩%)। সরাসরি স্প্রে করার আগে GrabCut চালু করে পুনরায় ছবি তুলুন অথবা উপজেলা কৃষি কর্মকর্তার কাছে পাঠান।",
        en: "Image lighting or focus reduced AI confidence below 50% (44.3%). Toggle GrabCut cleanup, retake in daylight, or escalate to your Agri Officer."
      },
      top3: [
        { disease_key: "Rice___Blast", confidence: 44.3 },
        { disease_key: "Wheat___Leaf_blight", confidence: 31.2 },
        { disease_key: "Rice___Brown_spot", confidence: 24.5 }
      ],
      stepsEn: [
        "Confidence is below 50% — contact your nearest Sub-Assistant Agri Officer (SAAO) before spraying."
      ],
      organicEn: "Use protective neem spray only after officer review; avoid unnecessary fungicides.",
      botQuestion: { bn: "ছবি ঝাপসা হলে কীভাবে সঠিক রোগ জানব?", en: "What should I do when Crop Doctor reports uncertain confidence?" }
    }
  },

  communityOutbreaks: [
    {
      id: "C1",
      cropTag: { bn: "আলু (Potato)", en: "Potato" },
      confidence: { bn: "নিশ্চিত: ৯৩.২%", en: "Conf: 93.2%" },
      location: { bn: "মুক্তাগাছা • ১৮ মিনিট আগে", en: "Muktagacha • 18m ago" },
      riskBadge: { bn: "উচ্চ ঝুঁকি", en: "High Risk" },
      riskColor: "red",
      title: { bn: "আলুর নাবি ধসা রোগ", en: "Potato Late Blight" },
      scientific: "Phytophthora infestans",
      action: { bn: "ব্যবস্থাপনা: মেটালাক্সিল + ম্যানকোজেব (রিডোমিল গোল্ড) ২ গ্রাম/লিটার স্প্রে।", en: "Action: Spray Metalaxyl + Mancozeb (2g/L) at labeled DAE dosage." },
      image: "assets/potato-blight.jpg"
    },
    {
      id: "C2",
      cropTag: { bn: "বেগুন (Eggplant)", en: "Eggplant" },
      confidence: { bn: "নিশ্চিত: ৯১.৫%", en: "Conf: 91.5%" },
      location: { bn: "ত্রিশাল • ১ ঘণ্টা আগে", en: "Trishal • 1h ago" },
      riskBadge: { bn: "সতর্ক থাকুন", en: "Alert" },
      riskColor: "amber",
      title: { bn: "ডগা ও ফল ছিদ্রকারী পোকা", en: "Shoot & Fruit Borer (FSB)" },
      scientific: "Leucinodes orbonalis",
      action: { bn: "ব্যবস্থাপনা: ফেরোমন ফাঁদ স্থাপন ও আক্রান্ত ডগা কেটে ধ্বংস করা।", en: "Action: Set pheromone traps and prune infected shoots early." },
      image: "assets/eggplant-borer.jpg"
    },
    {
      id: "C3",
      cropTag: { bn: "পাট (Jute)", en: "Jute" },
      confidence: { bn: "নিশ্চিত: ৮৯.৮%", en: "Conf: 89.8%" },
      location: { bn: "ফুলপুর • ২ ঘণ্টা আগে", en: "Phulpur • 2h ago" },
      riskBadge: { bn: "নিয়ন্ত্রিত", en: "Moderate" },
      riskColor: "slate",
      title: { bn: "পাটের কাণ্ড পচা রোগ", en: "Jute Stem Rot" },
      scientific: "Macrophomina phaseolina",
      action: { bn: "ব্যবস্থাপনা: অতিরিক্ত পানি নিষ্কাশন ও অনুমোদিত কার্বেন্ডাজিম স্প্রে।", en: "Action: Improve field drainage and apply Carbendazim." },
      image: "assets/jute-stemrot.jpg"
    }
  ],

  soilProfiles: {
    silty: {
      name: { bn: "পলি দোআঁশ (হালকা বাদামী, নরম)", en: "Silty Loam (Light Brown, Soft)" },
      shortName: { bn: "পলি দোআঁশ (Silty Loam)", en: "Silty Loam" },
      swatch: "#8b6f47",
      clue: { bn: "ভেজা অবস্থায় বল তৈরি হয়, আঙুলে পিচ্ছিল লাগে", en: "Forms a soft ribbon when wet, smooth feel" },
      ph: 6.4,
      moisture: 42,
      carbon: { bn: "১.৮% (ভালো)", en: "1.8% (Good)" },
      carbonPct: 68,
      hueLabel: { bn: "গাঢ় বাদামী", en: "Rich Brown" },
      nutrients: [
        { code: "N", label: { bn: "নাইট্রোজেন", en: "Nitrogen" }, level: { bn: "ঘাটতি", en: "Low" }, pct: 35, barColor: "bg-rose-500" },
        { code: "P", label: { bn: "ফসফরাস", en: "Phosphorus" }, level: { bn: "মধ্যম", en: "Medium" }, pct: 55, barColor: "bg-amber-500" },
        { code: "K", label: { bn: "পটাশিয়াম", en: "Potassium" }, level: { bn: "সন্তোষজনক", en: "Good" }, pct: 74, barColor: "bg-emerald-600" },
        { code: "S", label: { bn: "সালফার", en: "Sulfur" }, level: { bn: "কম", en: "Slightly Low" }, pct: 42, barColor: "bg-amber-500" },
        { code: "Zn", label: { bn: "জিংক", en: "Zinc" }, level: { bn: "স্বাভাবিক", en: "Adequate" }, pct: 65, barColor: "bg-emerald-600" }
      ],
      baseNpk: { rice: [26, 14, 18], potato: [32, 20, 28], mustard: [22, 16, 12] },
      microBase: { gypsum: 8, zinc: 1.5, vermi: 150 },
      savingsPerBigha: 850,
      yieldBoost: "+12.4%"
    },
    clay: {
      name: { bn: "এঁটেল দোআঁশ (গাঢ় ধূসর, আঠালো)", en: "Clay Loam (Dark Gray, Sticky)" },
      shortName: { bn: "এঁটেল দোআঁশ (Clay Loam)", en: "Clay Loam" },
      swatch: "#57534e",
      clue: { bn: "শুকনা হলে শক্ত ঢেলা বা ফাটল দেখা যায়", en: "Hard clods or cracks when dry, sticky when wet" },
      ph: 5.8,
      moisture: 54,
      carbon: { bn: "২.১% (উত্তম)", en: "2.1% (Rich)" },
      carbonPct: 80,
      hueLabel: { bn: "গাঢ় ধূসর", en: "Dark Gray" },
      nutrients: [
        { code: "N", label: { bn: "নাইট্রোজেন", en: "Nitrogen" }, level: { bn: "মধ্যম", en: "Medium" }, pct: 52, barColor: "bg-amber-500" },
        { code: "P", label: { bn: "ফসফরাস", en: "Phosphorus" }, level: { bn: "ঘাটতি", en: "Low" }, pct: 32, barColor: "bg-rose-500" },
        { code: "K", label: { bn: "পটাশিয়াম", en: "Potassium" }, level: { bn: "উত্তম", en: "Optimal" }, pct: 82, barColor: "bg-emerald-600" },
        { code: "S", label: { bn: "সালফার", en: "Sulfur" }, level: { bn: "স্বাভাবিক", en: "Normal" }, pct: 60, barColor: "bg-emerald-600" },
        { code: "Zn", label: { bn: "জিংক", en: "Zinc" }, level: { bn: "কম", en: "Low" }, pct: 38, barColor: "bg-amber-500" }
      ],
      baseNpk: { rice: [22, 16, 15], potato: [28, 22, 24], mustard: [19, 18, 11] },
      microBase: { gypsum: 7, zinc: 2.0, vermi: 120 },
      savingsPerBigha: 980,
      yieldBoost: "+14.1%"
    },
    sandy: {
      name: { bn: "বেলে দোআঁশ (হালকা বালিটে, ঝুরঝুরে)", en: "Sandy Loam (Tan, Loose Grain)" },
      shortName: { bn: "বেলে দোআঁশ (Sandy Loam)", en: "Sandy Loam" },
      swatch: "#b6986c",
      clue: { bn: "হাতে নিলে ঝুরঝুরে লাগে, পানি দ্রুত নেমে যায়", en: "Gritty feel, drains water quickly" },
      ph: 6.9,
      moisture: 29,
      carbon: { bn: "১.১% (মাঝারি)", en: "1.1% (Moderate)" },
      carbonPct: 45,
      hueLabel: { bn: "হালকা বালিটে", en: "Light Tan" },
      nutrients: [
        { code: "N", label: { bn: "নাইট্রোজেন", en: "Nitrogen" }, level: { bn: "তীব্র ঘাটতি", en: "Very Low" }, pct: 25, barColor: "bg-rose-600" },
        { code: "P", label: { bn: "ফসফরাস", en: "Phosphorus" }, level: { bn: "মধ্যম", en: "Medium" }, pct: 48, barColor: "bg-amber-500" },
        { code: "K", label: { bn: "পটাশিয়াম", en: "Potassium" }, level: { bn: "ঘাটতি", en: "Low" }, pct: 38, barColor: "bg-rose-500" },
        { code: "S", label: { bn: "সালফার", en: "Sulfur" }, level: { bn: "কম", en: "Low" }, pct: 40, barColor: "bg-amber-500" },
        { code: "Zn", label: { bn: "জিংক", en: "Zinc" }, level: { bn: "মধ্যম", en: "Medium" }, pct: 54, barColor: "bg-amber-500" }
      ],
      baseNpk: { rice: [30, 15, 22], potato: [35, 22, 30], mustard: [25, 17, 15] },
      microBase: { gypsum: 9, zinc: 1.8, vermi: 200 },
      savingsPerBigha: 740,
      yieldBoost: "+10.8%"
    }
  },

  ponds: {
    pond1: {
      title: { bn: "পুকুর ১: শান্তিপাড়া দক্ষিণ দীঘি", en: "Pond 1: Shantipara South Dighi" },
      meta: {
        bn: "আয়তন: ১.২ একর • গভীরতা: ৬.৫ ফুট • প্রজাতি: কার্প ও মনোসেক্স তেলাপিয়া (জিরো-হার্ডওয়্যার মোড)",
        en: "Area: 1.2 Acres • Depth: 6.5 ft • Species: Carp & Tilapia (Zero-Hardware Tier)"
      },
      feedKg: { bn: "৬০ কেজি", en: "60 kg" },
      normal: {
        do: 5.8,
        ph: 7.6,
        temp: 28.4,
        nh3: 0.02,
        series: [6.4, 6.2, 6.0, 5.9, 5.8, 5.7, 5.8, 5.5, 5.1],
        alertType: "warning",
        alertText: {
          bn: "⚠️ আবহাওয়াভিত্তিক অক্সিজেন পূর্বাভাস: আজ রাত ২:৩০ টায় ভারী মেঘলা আবহাওয়ার কারণে পুকুরের অক্সিজেন ৩.৪ mg/L এ নামার ঝুঁকি আছে। বিকেলে খাবার কম দিন ও রাত ১:০০ টায় পানি নাড়াচাড়া/এরেটর চালু রাখুন।",
          en: "⚠️ Weather-Based DO Forecast: Heavy overnight clouds risk dropping oxygen to 3.4 mg/L by 2:30 AM. Reduce afternoon feed and prepare aeration after 1:00 AM."
        }
      },
      crisis: {
        do: 2.9,
        ph: 6.6,
        temp: 31.2,
        nh3: 0.09,
        series: [6.1, 5.7, 5.2, 4.6, 4.1, 3.6, 3.3, 3.0, 2.9],
        alertType: "critical",
        alertText: {
          bn: "🚨 জরুরি বিপদ সতর্কতা (CRITICAL): অক্সিজেন ২.৯ mg/L ও অ্যামোনিয়া ০.০৯ mg/L! ৪ ঘণ্টার মধ্যে মাছ ভাসতে পারে। এখনই পুকুরে পানি ছিটান/এরেটর চালান ও খাবার সম্পূর্ণ বন্ধ রাখুন।",
          en: "🚨 CRITICAL ALERT: Oxygen at 2.9 mg/L and Ammonia spiked to 0.09 mg/L! High fish mortality risk within 4 hours. Aerate pond NOW and stop all feeding."
        }
      }
    },
    pond2: {
      title: { bn: "পুকুর ২: উত্তর ঘাট পাঙ্গাশ পুকুর", en: "Pond 2: North Ghat Pangas Pond" },
      meta: {
        bn: "আয়তন: ০.৮ একর • গভীরতা: ৫.৫ ফুট • প্রজাতি: থাই পাঙ্গাশ ও কাতলা",
        en: "Area: 0.8 Acres • Depth: 5.5 ft • Species: Thai Pangas & Catla"
      },
      feedKg: { bn: "৪২ কেজি", en: "42 kg" },
      normal: {
        do: 6.3,
        ph: 7.4,
        temp: 27.9,
        nh3: 0.01,
        series: [6.6, 6.5, 6.5, 6.4, 6.4, 6.3, 6.3, 6.2, 6.3],
        alertType: "safe",
        alertText: {
          bn: "✅ পানির মান নিরাপদ: আগামী ২৪ ঘণ্টায় অক্সিজেন পতনের ঝুঁকি কম। নিয়মিত সূচী অনুযায়ী সকাল ও বিকেলে খাবার দিন।",
          en: "✅ Water Quality Safe: Low risk of overnight DO crash in the next 24 hours. Continue normal morning/afternoon feeding."
        }
      },
      crisis: {
        do: 3.1,
        ph: 6.5,
        temp: 31.5,
        nh3: 0.11,
        series: [6.2, 5.8, 5.4, 4.9, 4.3, 3.9, 3.5, 3.2, 3.1],
        alertType: "critical",
        alertText: {
          bn: "🚨 জরুরি বিপদ সতর্কতা: অ্যামোনিয়া (০.১১ mg/L) ও অক্সিজেন ৩.১ mg/L! দ্রুত পুকুরের উপরিভাগের পানি পরিবর্তন ও এরেটর চালু করুন।",
          en: "🚨 CRITICAL ALERT: Ammonia spiked (0.11 mg/L) and DO at 3.1 mg/L! Exchange surface water and aerate immediately."
        }
      }
    }
  },

  hatcheryFleet: [
    { id: "H1", name: { bn: "হ্যাচারি পুকুর ১ (রুই ব্রুড)", en: "Hatchery Pond 1 (Rui Brood)" }, do: 6.1, ph: 7.5, nh3: 0.02, fcr: "1.42", status: "healthy", aerator: false },
    { id: "H2", name: { bn: "হ্যাচারি পুকুর ২ (মনোসেক্স তেলাপিয়া)", en: "Hatchery Pond 2 (Tilapia)" }, do: 3.2, ph: 6.7, nh3: 0.08, fcr: "1.68", status: "critical", aerator: true },
    { id: "H3", name: { bn: "হ্যাচারি পুকুর ৩ (পাঙ্গাশ নার্সারি)", en: "Hatchery Pond 3 (Pangas Nursery)" }, do: 5.4, ph: 7.3, nh3: 0.03, fcr: "1.51", status: "healthy", aerator: false },
    { id: "H4", name: { bn: "হ্যাচারি পুকুর ৪ (পাবদা ও গুলশা)", en: "Hatchery Pond 4 (Pabda & Gulsha)" }, do: 4.3, ph: 7.1, nh3: 0.05, fcr: "1.39", status: "warning", aerator: true },
    { id: "H5", name: { bn: "হ্যাচারি পুকুর ৫ (কাতলা গ্রো-আউট)", en: "Hatchery Pond 5 (Catla Grow-out)" }, do: 6.4, ph: 7.6, nh3: 0.01, fcr: "1.44", status: "healthy", aerator: false },
    { id: "H6", name: { bn: "হ্যাচারি পুকুর ৬ (শিং ও মাগুর)", en: "Hatchery Pond 6 (Shing & Magur)" }, do: 5.9, ph: 7.4, nh3: 0.02, fcr: "1.35", status: "healthy", aerator: false }
  ],

  initialSupplyContracts: [
    {
      id: 101,
      partner: { bn: "মোঃ রহিম উদ্দিন (ময়মনসিংহ সদর)", en: "Md. Rahim Uddin (Mymensingh Sadar)" },
      items: { bn: "বোরো ধান (ব্রি-২৮) • ৫০০ কেজি সরাসরি সংগ্রহ লট", en: "Boro Paddy (BRRI-28) • 500 kg Direct Harvest Lot" },
      total: "৳16,000",
      margin: { bn: "আগাম পিকআপ শিডিউল: আগামীকাল", en: "Scheduled Pickup: Tomorrow" },
      status: "pending"
    },
    {
      id: 102,
      partner: { bn: "করিম মৎস্য খামার (ত্রিশাল)", en: "Karim Fisheries (Trishal)" },
      items: { bn: "তাজা রুই মাছ (১.৫ কেজি+) • ৩০০ কেজি হ্যাচারি আউটপুট", en: "Fresh Rui Fish (1.5kg+) • 300 kg Grow-out Batch" },
      total: "৳96,000",
      margin: { bn: "পাইকারি চুক্তি সম্পন্ন", en: "Wholesale Contract Active" },
      status: "confirmed"
    }
  ],

  marketPrices: {
    mymensingh: [
      { id: "paddy", name: { bn: "বোরো ধান (ব্রি-২৮)", en: "Boro Paddy (BRRI-28)" }, sub: { bn: "ধান (শুকানো ১ম গ্রেড)", en: "Paddy • Dry Grade-A" }, price: { bn: "৳১,২৮০", en: "৳1,280" }, unit: { bn: "/মণ", en: "/maund" }, trend: { bn: "↑ ৪.২%", en: "↑ 4.2%" }, color: "emerald", points: [1180, 1200, 1210, 1240, 1235, 1265, 1280] },
      { id: "rui", name: { bn: "রুই মাছ (১.৫ কেজি+)", en: "Rui Fish (1.5kg+)" }, sub: { bn: "জীবিত আড়ত দর", en: "Wholesale Live Rate" }, price: { bn: "৳৩২০", en: "৳320" }, unit: { bn: "/কেজি", en: "/kg" }, trend: { bn: "→ স্থিতিশীল", en: "→ Stable" }, color: "slate", points: [315, 320, 318, 322, 320, 319, 320] },
      { id: "pangas", name: { bn: "পাঙ্গাশ মাছ", en: "Pangas Fish" }, sub: { bn: "বাণিজ্যিক খামার দর", en: "Commercial Farm Rate" }, price: { bn: "৳১৬৫", en: "৳165" }, unit: { bn: "/কেজি", en: "/kg" }, trend: { bn: "↑ ২.০%", en: "↑ 2.0%" }, color: "emerald", points: [155, 158, 160, 160, 162, 164, 165] },
      { id: "potato", name: { bn: "আলু (ডায়মন্ড)", en: "Potato (Diamond)" }, sub: { bn: "পাইকারি বাজারদর", en: "Wholesale Bazaar" }, price: { bn: "৳৪৫", en: "৳45" }, unit: { bn: "/কেজি", en: "/kg" }, trend: { bn: "গড় বাজারদর", en: "Avg Rate" }, color: "amber", points: [48, 47, 46, 46, 45, 45, 45] }
    ],
    bogura: [
      { id: "paddy", name: { bn: "বোরো ধান (ব্রি-২৮)", en: "Boro Paddy (BRRI-28)" }, sub: { bn: "ধান (শুকানো ১ম গ্রেড)", en: "Paddy • Dry Grade-A" }, price: { bn: "৳১,৩১০", en: "৳1,310" }, unit: { bn: "/মণ", en: "/maund" }, trend: { bn: "↑ ৫.১%", en: "↑ 5.1%" }, color: "emerald", points: [1220, 1235, 1250, 1260, 1280, 1295, 1310] },
      { id: "rui", name: { bn: "রুই মাছ (১.৫ কেজি+)", en: "Rui Fish (1.5kg+)" }, sub: { bn: "জীবিত আড়ত দর", en: "Wholesale Live Rate" }, price: { bn: "৳৩১০", en: "৳310" }, unit: { bn: "/কেজি", en: "/kg" }, trend: { bn: "→ স্থিতিশীল", en: "→ Stable" }, color: "slate", points: [305, 308, 310, 310, 309, 310, 310] },
      { id: "pangas", name: { bn: "পাঙ্গাশ মাছ", en: "Pangas Fish" }, sub: { bn: "বাণিজ্যিক খামার দর", en: "Commercial Farm Rate" }, price: { bn: "৳১৫৮", en: "৳158" }, unit: { bn: "/কেজি", en: "/kg" }, trend: { bn: "↑ ১.৫%", en: "↑ 1.5%" }, color: "emerald", points: [152, 153, 155, 155, 156, 157, 158] },
      { id: "potato", name: { bn: "আলু (ডায়মন্ড)", en: "Potato (Diamond)" }, sub: { bn: "পাইকারি বাজারদর", en: "Wholesale Bazaar" }, price: { bn: "৳৪১", en: "৳41" }, unit: { bn: "/কেজি", en: "/kg" }, trend: { bn: "↓ ২.১%", en: "↓ 2.1%" }, color: "amber", points: [44, 43, 43, 42, 42, 41, 41] }
    ]
  },

  marketForecast14d: {
    mymensingh: {
      projectedPeak: { bn: "প্রত্যাশিত: ৳১,৩৮০/মণ", en: "Projected: ৳1,380/maund" },
      points: [1280, 1300, 1325, 1380],
      labels: {
        bn: ["আজ (৳১,২৮০)", "৫ম দিন (৳১,৩০০)", "১০ম দিন (৳১,৩২৫)", "১৪তম দিন (৳১,৩৮০)"],
        en: ["Today (৳1,280)", "Day 5 (৳1,300)", "Day 10 (৳1,325)", "Day 14 (৳1,380)"]
      },
      bestWindow: { bn: "বিক্রির সেরা সময়: আগামী সপ্তাহের শনিবারের হাট (+৮% সম্ভাব্য)", en: "Best Selling Window: Next Saturday Wholesale Haat (+8% Projected)" }
    },
    bogura: {
      projectedPeak: { bn: "প্রত্যাশিত: ৳১,৪২০/মণ", en: "Projected: ৳1,420/maund" },
      points: [1310, 1335, 1375, 1420],
      labels: {
        bn: ["আজ (৳১,৩১০)", "৫ম দিন (৳১,৩৩৫)", "১০ম দিন (৳১,৩৭৫)", "১৪তম দিন (৳১,৪২০)"],
        en: ["Today (৳1,310)", "Day 5 (৳1,335)", "Day 10 (৳1,375)", "Day 14 (৳1,420)"]
      },
      bestWindow: { bn: "বিক্রির সেরা সময়: আগামী বৃহস্পতিবার বগুড়া মোকাম (+৮.৪% সম্ভাব্য)", en: "Best Selling Window: Next Thursday Bogura Mokam (+8.4% Projected)" }
    }
  },

  initialListings: [
    {
      id: 1,
      roleType: "seller",
      badge: { bn: "✓ যাচাইকৃত কৃষক (বিক্রেতা)", en: "✓ Verified Farmer (Seller)" },
      title: { bn: "বোরো ধান (ব্রি-২৮) — ৫০০ কেজি", en: "Boro Paddy (BRRI-28) — 500 kg" },
      seller: { bn: "মোঃ রহিম উদ্দিন, ময়মনসিংহ সদর", en: "Md. Rahim Uddin, Mymensingh Sadar" },
      price: { bn: "৳১,৩০০ / মণ", en: "৳1,300 / maund" },
      phone: "+880 1712-345678",
      savings: { bn: "মধ্যস্বত্বভোগী সাশ্রয়: ~৳২,৪০০", en: "Middleman Margin Saved: ~৳2,400" },
      bidCount: 1
    },
    {
      id: 2,
      roleType: "seller",
      badge: { bn: "✓ যাচাইকৃত খামারি (বিক্রেতা)", en: "✓ Verified Farmer (Seller)" },
      title: { bn: "তাজা রুই মাছ — ৩০০ কেজি", en: "Fresh Rui Fish — 300 kg" },
      seller: { bn: "করিম মৎস্য খামার, ত্রিশাল", en: "Karim Fisheries, Trishal" },
      price: { bn: "৳৩২৫ / কেজি", en: "৳325 / kg" },
      phone: "+880 1819-876543",
      savings: { bn: "মধ্যস্বত্বভোগী সাশ্রয়: ~৳৪,৫০০", en: "Middleman Margin Saved: ~৳4,500" },
      bidCount: 2
    },
    {
      id: 3,
      roleType: "buyer",
      badge: { bn: "✓ যাচাইকৃত পাইকার (ক্রেতা চাহিদা)", en: "✓ Verified Buyer (Wholesale Demand)" },
      title: { bn: "জরুরি প্রয়োজন: আলু (ডায়মন্ড) — ২,০০০ কেজি", en: "Wanted: Diamond Potato — 2,000 kg" },
      seller: { bn: "তারিকুল এগ্রো ট্রেডার্স, শম্ভুগঞ্জ", en: "Tariqul Agro Traders, Shambhuganj" },
      price: { bn: "৳৪৩ / কেজি (নগদ)", en: "৳43 / kg (Spot)" },
      phone: "+880 1911-223344",
      savings: { bn: "ফড়িয়ার খরচ বাদে সরাসরি পেমেন্ট", en: "Direct Payout Without Broker Cut" },
      bidCount: 0
    }
  ],

  officerUnions: [
    { name: { bn: "বোয়েরা ইউনিয়ন", en: "Boera Union" }, farmers: 245, blastCases: 14, pondAlerts: 3, risk: "high" },
    { name: { bn: "শম্ভুগঞ্জ", en: "Shambhuganj" }, farmers: 210, blastCases: 9, pondAlerts: 2, risk: "medium" },
    { name: { bn: "চর নিলক্ষীয়া", en: "Char Nilokkhiya" }, farmers: 198, blastCases: 12, pondAlerts: 1, risk: "high" },
    { name: { bn: "খাগডহর", en: "Khagdohor" }, farmers: 185, blastCases: 4, pondAlerts: 0, risk: "low" },
    { name: { bn: "সুতিয়াখালী", en: "Sutiakhali" }, farmers: 212, blastCases: 7, pondAlerts: 2, risk: "medium" },
    { name: { bn: "দাপুনিয়া", en: "Dapunia" }, farmers: 190, blastCases: 3, pondAlerts: 1, risk: "low" }
  ],

  officerFarmers: [
    {
      id: "F-7823",
      name: { bn: "মোঃ রহিম উদ্দিন", en: "Md. Rahim Uddin" },
      union: { bn: "বোয়েরা ইউনিয়ন", en: "Boera Union" },
      area: { bn: "২.৫ একর + ১ পুকুর", en: "2.5 Acres + 1 Pond" },
      crop: { bn: "বোরো ধান (ব্রি-২৮)", en: "Boro Paddy (BRRI-28)" },
      issue: { bn: "পাতা ব্লাস্ট শনাক্ত (৯৪.৭%) • পুকুর DO ৫.৮", en: "Leaf Blast Detected (94.7%) • Pond DO 5.8" },
      soilPh: "6.4",
      risk: "high",
      status: "pending",
      note: { bn: "বিকেলে বৃষ্টির পর ট্রাইসাইক্লাজোল স্প্রে নির্দেশনা অপেক্ষমাণ", en: "Awaiting confirmation on post-rain Tricyclazole spray" }
    },
    {
      id: "F-4102",
      name: { bn: "সালমা বেগম", en: "Salma Begum" },
      union: { bn: "বোয়েরা ইউনিয়ন", en: "Boera Union" },
      area: { bn: "১.২ একর + ১ পুকুর", en: "1.2 Acres + 1 Pond" },
      crop: { bn: "বোরো ধান + তেলাপিয়া", en: "Boro Paddy + Tilapia" },
      issue: { bn: "পুকুরে রাতের DO ঝুঁকি (৩.১ mg/L)", en: "Pond Night DO Risk (3.1 mg/L)" },
      soilPh: "6.1",
      risk: "high",
      status: "pending",
      note: { bn: "পুকুর পাড়ে চুন ও পানি নাড়াচাড়ার পরামর্শ প্রয়োজন", en: "Needs liming & surface aeration check" }
    },
    {
      id: "F-3319",
      name: { bn: "আব্দুল করিম", en: "Abdul Karim" },
      union: { bn: "শম্ভুগঞ্জ", en: "Shambhuganj" },
      area: { bn: "৪.০ একর + ২ পুকুর", en: "4.0 Acres + 2 Ponds" },
      crop: { bn: "আলু ও রুই মাছ", en: "Potato & Rui Fish" },
      issue: { bn: "বাদামী দাগ প্রাথমিক লক্ষণ (২৪%)", en: "Mild Brown Spot Signs (24%)" },
      soilPh: "5.8",
      risk: "medium",
      status: "approved",
      note: { bn: "পটাশ ও জিংক সার অনুমোদিত হয়েছে", en: "Potash & Zinc advisory approved" }
    },
    {
      id: "F-5590",
      name: { bn: "কামরুল হাসান", en: "Kamrul Hasan" },
      union: { bn: "চর নিলক্ষীয়া", en: "Char Nilokkhiya" },
      area: { bn: "১.৮ একর", en: "1.8 Acres" },
      crop: { bn: "সরিষা ও বোরো", en: "Mustard & Boro" },
      issue: { bn: "ফসল সুস্থ • মাটি কিছুটা অম্লীয় (pH ৫.৭)", en: "Crop Healthy • Slightly Acidic Soil (pH 5.7)" },
      soilPh: "5.7",
      risk: "low",
      status: "approved",
      note: { bn: "ডলোচুন প্রয়োগের পরামর্শ পাঠানো হয়েছে", en: "Dolomite lime schedule sent" }
    },
    {
      id: "F-6021",
      name: { bn: "রাজিয়া সুলতানা", en: "Razia Sultana" },
      union: { bn: "সুতিয়াখালী", en: "Sutiakhali" },
      area: { bn: "০.৯ একর + ১ পুকুর", en: "0.9 Acres + 1 Pond" },
      crop: { bn: "পাঙ্গাশ ও সবজি", en: "Pangas & Vegetables" },
      issue: { bn: "সবকিছু স্বাভাবিক (DO ৬.২ mg/L)", en: "All Normal (DO 6.2 mg/L)" },
      soilPh: "6.6",
      risk: "low",
      status: "approved",
      note: { bn: "নিয়মিত পর্যবেক্ষণ চলমান", en: "Routine monitoring active" }
    }
  ],

  botPresets: [
    {
      key: "blast",
      chip: { bn: "🌾 ধানের ব্লাস্ট রোগের প্রতিকার কী?", en: "🌾 How to treat Rice Leaf Blast?" },
      answer: {
        bn: "<strong>১. লক্ষণ:</strong> পাতায় চোখের মতো ধূসর দাগ ব্লাস্ট রোগের লক্ষণ।<br><strong>২. আবহাওয়া সতর্কতা:</strong> আজ বিকেলে বৃষ্টির সম্ভাবনা আছে, তাই কাল সকালে স্প্রে করুন।<br><strong>৩. করণীয়:</strong> ট্রাইসাইক্লাজোল ৭৫ ডব্লিউপি (১ গ্রাম/লিটার) স্প্রে করুন এবং ইউরিয়া সাময়িক বন্ধ রাখুন।",
        en: "<strong>1. Signs:</strong> Spindle-shaped gray lesions indicate Rice Blast.<br><strong>2. Weather Guard:</strong> Wait until tomorrow morning after today's rain clears.<br><strong>3. Action:</strong> Spray Tricyclazole 75 WP (1g/L) and pause Urea application."
      }
    },
    {
      key: "oxygen",
      chip: { bn: "🐟 পুকুরে অক্সিজেন কমে গেলে কী করব?", en: "🐟 What if pond Dissolved Oxygen drops?" },
      answer: {
        bn: "<strong>জরুরি পদক্ষেপ:</strong><br>১. অবিলম্বে পুকুরের পানি নাড়াচাড়া বা প্যাডেল এরেটর চালু করুন।<br>২. মাছের খাবার দেওয়া সম্পূর্ণ বন্ধ রাখুন।<br>৩. প্রয়োজনে অক্সিজেন ট্যাবলেট বা পরিষ্কার পানি যোগ করুন।",
        en: "<strong>Immediate Action:</strong><br>1. Splash surface water or run paddle-wheel aerators immediately.<br>2. Stop all fish feeding until DO rises above 4.5 mg/L.<br>3. Add fresh water or emergency oxygen tablets if needed."
      }
    },
    {
      key: "urea",
      chip: { bn: "🧪 বোরো ধানে ইউরিয়া সার দেওয়ার সঠিক সময়", en: "🧪 Best timing for Urea in Boro rice?" },
      answer: {
        bn: "<strong>সুষম ৩ কিস্তি নিয়ম (DAE নির্দেশিকা):</strong><br>১. প্রথম কিস্তি: চারা রোপণের ১৫-২০ দিন পর।<br>২. দ্বিতীয় কিস্তি: কুশি ছাড়ার সময় (৩০-৩৫ দিন)।<br>৩. তৃতীয় কিস্তি: কাইচ থোড় আসার আগে (৪৫-৫০ দিন)। বৃষ্টির আগে ছিটাবেন না!",
        en: "<strong>3-Split DAE Schedule:</strong><br>1. 1st Split: 15–20 days after transplanting.<br>2. 2nd Split: Active tillering (30–35 days).<br>3. 3rd Split: Panicle initiation (45–50 days). Never broadcast right before rain!"
      }
    }
  ]
};
