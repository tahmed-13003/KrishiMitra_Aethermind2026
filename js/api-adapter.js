// Dismantable Service Adapter Layer for KrishiMitra
// Round 1 Mode: 'mock' (100% static client-side, zero network calls or API keys)
// Round 3 Mode: Flip mode -> 'live' and point backendBaseUrl to FastAPI/Node gateway (Dec 11–20)

window.KM_ADAPTER = {
  config: {
    mode: "mock", // 'mock' | 'live'
    backendBaseUrl: "", // e.g. 'http://127.0.0.1:8787' or deployed API URL
    cropDiseaseEndpointPath: "/api/v1/crop/diagnose", // Proxies securely to FastAPI /api/crop-disease
    soilEndpointPath: "/api/v1/soil/advisory",
    pondEndpointPath: "/api/v1/pond/forecast",
    weatherEndpointPath: "/api/v1/weather",
    botEndpointPath: "/api/v1/bot/chat",
    supabaseUrl: "https://dldmnaomstnjmuzztird.supabase.co"
  },

  /**
   * Matches the exact contract returned by FastAPI POST /api/crop-disease:
   * {
   *   disease_key, confidence, certainty_level ('definitive'|'likely'|'uncertain'),
   *   certainty_message_bn, diagnosis: { name_bn, name_en, severity, steps_bn, organic_bn },
   *   top_3_predictions: [{ disease_key, confidence }, ...]
   * }
   */
  async detectCropDisease(file, { grabcut = false, presetKey = "Rice___Blast" } = {}) {
    if (this.config.mode === "live" && this.config.backendBaseUrl && file) {
      const formData = new FormData();
      formData.append("file", file);
      const url = `${this.config.backendBaseUrl}${this.config.cropDiseaseEndpointPath}?grabcut=${Boolean(grabcut)}`;
      const res = await fetch(url, { method: "POST", body: formData });
      if (!res.ok) throw new Error(`Crop API error: ${res.status}`);
      return await res.json();
    }

    // Round 1 Static Mock Contract Mirror
    const preset = window.KM_MOCK_DATA.cropPresets[presetKey] || window.KM_MOCK_DATA.cropPresets["Rice___Blast"];
    const baseConf = grabcut ? Math.min(99.2, +(preset.confidenceNum + 2.4).toFixed(1)) : preset.confidenceNum;
    let status = "definitive";
    let statusBn = "নিশ্চিত শনাক্তকরণ";
    if (baseConf < 50) {
      status = "uncertain";
      statusBn = "অনিশ্চিত — নিকটস্থ কৃষি কর্মকর্তার পরামর্শ নিন";
    } else if (baseConf <= 80) {
      status = "likely";
      statusBn = "সম্ভাব্য রোগ";
    }

    const treatment = window.KM_MOCK_DATA.cropTreatments[preset.diseaseKey] || {
      name_bn: preset.diseaseKey,
      name_en: preset.diseaseKey,
      severity: "মাঝারি",
      steps_bn: ["নিকটস্থ উপসহকারী কৃষি কর্মকর্তার সাথে যোগাযোগ করুন।"],
      organic_bn: "নিম তেল (৫ মিলি/লিটার পানি) স্প্রে করুন"
    };

    const top3 = preset.top3.map((item, idx) =>
      idx === 0 ? { disease_key: item.disease_key, confidence: baseConf } : item
    );

    return {
      disease_key: preset.diseaseKey,
      confidence: baseConf,
      certainty_level: status,
      certainty_message_bn: statusBn,
      diagnosis: treatment,
      top_3_predictions: top3
    };
  },

  async analyzeSoilHybrid(payload) {
    if (this.config.mode === "live" && this.config.backendBaseUrl) {
      const res = await fetch(`${this.config.backendBaseUrl}${this.config.soilEndpointPath}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(`Soil API error: ${res.status}`);
      return await res.json();
    }
    return null; // Handled client-side via KM_MOCK_DATA.soilProfiles in Round 1
  },

  async forecastPondDO(payload) {
    if (this.config.mode === "live" && this.config.backendBaseUrl) {
      const res = await fetch(`${this.config.backendBaseUrl}${this.config.pondEndpointPath}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(`Pond API error: ${res.status}`);
      return await res.json();
    }
    return null;
  },

  async askKrishiBot(payload) {
    if (this.config.mode === "live" && this.config.backendBaseUrl) {
      const res = await fetch(`${this.config.backendBaseUrl}${this.config.botEndpointPath}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(`Bot API error: ${res.status}`);
      return await res.json();
    }
    return null;
  }
};
