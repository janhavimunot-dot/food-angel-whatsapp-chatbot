const PLAYBOOKS = {
  machine_hung: {
    id: "machine_hung",
    triggers_en: ["hung", "freeze", "frozen", "loading", "not responding", "crash", "stuck", "black screen", "hang"],
    triggers_zh: ["死機", "hang機", "hang住", "冇反應", "畫面凍", "loading", "loading唔到", "卡住", "黑屏", "唔動", "停咗"],
    name_en: "Machine Hung / Frozen Screen",
    name_zh: "機器死機 / 畫面凍結",
    escalate_to: "ivm",
    steps: [
      {
        en: "*🔧 Step 1/4 — Check Power & Network*\n\nPlease confirm both:\n✅ Power light is ON\n✅ Machine is connected to Wi-Fi or 4G router\n\nReply *done* when confirmed, or *problem* if either is off.",
        zh: "*🔧 第 1 步（共 4 步）— 檢查電源及網絡*\n\n請確認以下兩項：\n✅ 電源燈亮著\n✅ 機器已連接 Wi-Fi 或 4G Router\n\n確認後回覆 *完成*，如有問題回覆 *有問題*。"
      },
      {
        en: "*🔧 Step 2/4 — Restart the App*\n\nPress the *Home* button to exit to the Android home screen.\nTap the *FoodAngel* vending app icon to relaunch it.\nWait 30 seconds for it to reconnect.\n\nReply *done* if app restarts normally, or *problem* if it won't launch.",
        zh: "*🔧 第 2 步（共 4 步）— 重新啟動應用程式*\n\n按 *Home* 鍵返回 Android 主頁。\n點擊 *FoodAngel* 凍餐機圖示重新開啟。\n等待約 30 秒讓系統重新連線。\n\n成功後回覆 *完成*，如無法重啟回覆 *有問題*。"
      },
      {
        en: "*🔧 Step 3/4 — Power Cycle the Machine*\n\nUnplug the machine power cord from the wall.\nWait *10 seconds*, then plug it back in.\nWait 1–2 minutes for the full restart.\n\nReply *done* if the normal collection screen appears, or *problem* if the issue continues.",
        zh: "*🔧 第 3 步（共 4 步）— 重新啟動機器*\n\n將機器電源插頭從插座拔出。\n等待 *10 秒*，再重新插入。\n等待 1–2 分鐘讓系統完全重啟。\n\n恢復正常取餐畫面後回覆 *完成*，如問題持續回覆 *有問題*。"
      },
      {
        en: "*🔧 Step 4/4 — Log for IVM Escalation*\n\nPlease provide the following so I can raise a ticket to IVM:\n• *Machine ID* (kioskId, e.g. HHM001)\n• *Time* the issue started\n• *Error message* shown (if any)\n\nReply with the details and I will escalate immediately.",
        zh: "*🔧 第 4 步（共 4 步）— 記錄資料以升級至 IVM*\n\n請提供以下資料讓我立即建立工單：\n• *機台編號*（kioskId，如 HHM001）\n• 問題發生的*時間*\n• 畫面顯示的*錯誤訊息*（如有）\n\n回覆相關資料後我會立即升級。"
      }
    ]
  },

  network_error: {
    id: "network_error",
    triggers_en: ["network", "wifi", "wi-fi", "offline", "no connection", "internet", "disconnect", "sim", "router", "cannot connect"],
    triggers_zh: ["網絡", "斷線", "連唔上", "冇網", "wifi", "offline", "上唔到網", "網絡錯誤", "network error", "router", "路由器"],
    name_en: "Network / Connectivity Error",
    name_zh: "網絡連線問題",
    escalate_to: "ivm",
    steps: [
      {
        en: "*📶 Step 1/3 — Identify Connection Type*\n\nIs the machine using:\n*A)* Office Wi-Fi (e.g. FoodAngel WiFi / Guest 2.4G)\n*B)* 4G SIM Router\n\nReply *A* or *B*.",
        zh: "*📶 第 1 步（共 3 步）— 確認連接方式*\n\n機器現時使用：\n*A)* 辦公室 Wi-Fi（如 FoodAngel WiFi / Guest 2.4G）\n*B)* 4G SIM Router\n\n回覆 *A* 或 *B*。"
      },
      {
        en: "*📶 Step 2/3 — Power Cycle the Router*\n\nUnplug the Wi-Fi router (or 4G SIM router) from power.\nWait *10 seconds*, then plug it back in.\nWait 1 minute for the connection to restore.\nThen restart the vending machine app.\n\nReply *done* when complete, or *problem* if the error remains.",
        zh: "*📶 第 2 步（共 3 步）— 重啟路由器*\n\n將 Wi-Fi 路由器（或 4G SIM Router）的電源插頭拔出。\n等待 *10 秒*，再重新插入。\n等待約 1 分鐘讓連線重新建立。\n再重新啟動販賣機應用程式。\n\n完成後回覆 *完成*，如問題持續回覆 *有問題*。"
      },
      {
        en: "*📶 Step 3/3 — Check RustDesk*\n\nOpen *RustDesk* on the machine.\n• Shows *online* ✅ — network restored. Please monitor.\n• Shows *offline* ❌ — needs escalation.\n\nProvide:\n• Machine ID\n• Screenshot of RustDesk status\n• Router model (if known)\n\nReply with the details to escalate to IVM.",
        zh: "*📶 第 3 步（共 3 步）— 檢查 RustDesk 狀態*\n\n在販賣機上開啟 *RustDesk*。\n• 顯示 *online* ✅ — 網絡已恢復，請繼續觀察。\n• 顯示 *offline* ❌ — 需要升級處理。\n\n請提供：\n• 機台編號\n• RustDesk 狀態截圖\n• 路由器型號（如知道）\n\n回覆資料以升級至 IVM 技術支援。"
      }
    ]
  },

  card_error: {
    id: "card_error",
    triggers_en: ["octopus", "card", "invalid card", "card error", "cannot collect", "tap", "not recognized", "access denied"],
    triggers_zh: ["八達通", "拍唔到", "唔識別", "卡錯誤", "invalid", "拍卡", "八達通唔啱", "取唔到", "唔得", "卡唔啱"],
    name_en: "Octopus Card / Access Issue",
    name_zh: "八達通 / 取餐問題",
    escalate_to: "internal",
    steps: [
      {
        en: "*💳 Step 1/3 — Identify the Error Type*\n\nWhat does the screen show?\n*A)* 'Invalid card' or card not recognised\n*B)* 'Quota exceeded' or no quota today\n*C)* Card taps OK but screen keeps loading\n*D)* Other message\n\nReply *A*, *B*, *C*, or *D*.",
        zh: "*💳 第 1 步（共 3 步）— 確認錯誤類型*\n\n畫面顯示甚麼？\n*A)* 「八達通唔啱」或「唔識別」\n*B)* 「已超額」或「今日冇配額」\n*C)* 拍卡成功但畫面一直 loading\n*D)* 其他錯誤訊息\n\n回覆 *A*、*B*、*C* 或 *D*。"
      },
      {
        en: "*💳 Step 2/3 — Provide User Details*\n\nPlease share the following for an instant lookup:\n• Resident's *registered phone number*\n• *Octopus card number* (include digits in brackets, e.g. 12345678(9))\n• *Flat / unit number*\n• *Machine ID* (kioskId)\n\nReply with these details.",
        zh: "*💳 第 2 步（共 3 步）— 提供用戶資料*\n\n請提供以下資料讓我即時查核：\n• 住戶的*登記電話號碼*\n• *八達通號碼*（包括括號內數字，如 12345678(9)）\n• *單位號碼*\n• *機台編號*（kioskId）\n\n請回覆相關資料。"
      },
      {
        en: "*💳 Step 3/3 — Lookup Result*\n\nChecking the system now... Please wait.\n\n_(After lookup, the bot will show the result and either confirm the record or raise a correction ticket with the Food Angel team.)_",
        zh: "*💳 第 3 步（共 3 步）— 查核結果*\n\n正在查核系統資料，請稍候...\n\n_（查核後，機械人將顯示結果，如有錯誤將自動建立工單交由惜食堂團隊跟進。）_"
      }
    ]
  },

  qr_error: {
    id: "qr_error",
    triggers_en: ["qr", "qr code", "scan", "cannot scan", "scanner", "voucher", "barcode"],
    triggers_zh: ["QR", "QR code", "掃唔到", "掃碼", "二維碼", "掃描", "條碼"],
    name_en: "QR Code Scanner Issue",
    name_zh: "QR Code 掃描問題",
    escalate_to: "ivm",
    steps: [
      {
        en: "*📷 Step 1/2 — Quick Fixes*\n\nPlease try all of these:\n✅ Clean the QR reader lens with a soft dry cloth\n✅ Increase phone screen brightness to *maximum*\n✅ Try a *different* QR code to isolate whether it's the code or the reader\n✅ Ensure the QR code is not blurry, cracked, or damaged\n\nReply *done* if scanning now works, or *problem* if it still fails.",
        zh: "*📷 第 1 步（共 2 步）— 基本排查*\n\n請嘗試以下步驟：\n✅ 用乾淨軟布清潔 QR 讀頭鏡頭\n✅ 將手機螢幕亮度調至*最高*\n✅ 改用*另一個* QR code 測試，排除是 code 問題還是讀頭問題\n✅ 確認 QR code 沒有模糊、損壞或折痕\n\n掃描成功後回覆 *完成*，如仍失敗回覆 *有問題*。"
      },
      {
        en: "*📷 Step 2/2 — Log for IVM*\n\nPlease provide:\n• *Machine ID* (kioskId)\n• Error message shown (e.g. 'invalid id', 'not found')\n• Which QR codes were tested (Octopus / resident QR / staff QR)\n• A screenshot of the error screen\n\nReply with the details and I will raise a ticket with IVM to check the reader and app settings.",
        zh: "*📷 第 2 步（共 2 步）— 記錄資料*\n\n請提供：\n• *機台編號*（kioskId）\n• 畫面錯誤訊息（如「invalid id」、「唔識別」）\n• 已測試的 QR code 種類（住戶 QR / 職員 QR 等）\n• 錯誤畫面截圖\n\n回覆相關資料後我會建立工單，由 IVM 遠端檢查讀頭及程式設定。"
      }
    ]
  },

  temperature: {
    id: "temperature",
    triggers_en: ["temperature", "ice", "icing", "overheating", "hot", "warm", "too warm", "water", "leak", "pooling"],
    triggers_zh: ["溫度", "結冰", "過熱", "太熱", "漏水", "積水", "凍唔夠", "溫度偏高", "溫度異常", "冰"],
    name_en: "Temperature / Icing Issue",
    name_zh: "溫度 / 結冰問題",
    escalate_to: "ivm",
    steps: [
      {
        en: "*🌡️ Step 1/2 — Check Ventilation*\n\nPlease check all of these:\n✅ Is there at least *10cm clearance* behind the machine?\n✅ Is the back blocked by a wall, mailboxes, or furniture?\n✅ Is there water pooling on the floor beneath or behind it?\n\nIf the machine is too close to a wall, *gently pull it forward* to create clearance.\n\nReply *done* when checked, or describe what you observe.",
        zh: "*🌡️ 第 1 步（共 2 步）— 檢查散熱空間*\n\n請確認以下各項：\n✅ 機器背面是否有至少 *10cm 空隙*？\n✅ 背面是否被牆壁、信箱或家具遮擋？\n✅ 機器下方或後方是否有積水？\n\n如機器太貼牆，請*輕輕將機器拉前*以留出散熱空間。\n\n完成後回覆 *完成*，或描述現場觀察到的情況。"
      },
      {
        en: "*🌡️ Step 2/2 — Assess & Decide*\n\n🟡 *Minor icing / slightly warm* → Monitor for 1 hour. Escalate if it worsens.\n🔴 *Serious icing / door won't close / temperature alarm* → *Suspend service immediately*, move meals to backup cold storage.\n\nPlease provide:\n• *Machine ID*\n• Current *temperature reading* (if displayed)\n• A *photo* of the affected area\n\nReply with the details to escalate to IVM.",
        zh: "*🌡️ 第 2 步（共 2 步）— 評估及決定行動*\n\n🟡 *輕微結冰 / 稍熱* → 觀察 1 小時，如惡化再升級。\n🔴 *嚴重結冰 / 門關不上 / 溫度警報* → *即時暫停服務*，將餐盒移至備用冷藏。\n\n請提供：\n• *機台編號*\n• 當前*溫度讀數*（如有顯示）\n• 現場*照片*\n\n回覆資料以升級至 IVM 技術支援。"
      }
    ]
  }
};

const DONE_KEYWORDS   = ["done", "完成", "ok", "okay", "yes", "係", "搞掂", "好"];
const PROBLEM_KEYWORDS = ["problem", "有問題", "唔得", "no", "唔係", "仲係", "still", "fail", "failed"];

function detectPlaybook(text) {
  const lower = text.toLowerCase();
  for (const pb of Object.values(PLAYBOOKS)) {
    // Use word boundaries for English to avoid "service" matching "ice", etc.
    if (pb.triggers_en.some(t => new RegExp(`\\b${t.replace(/[-]/g,"\\-")}\\b`).test(lower))) return pb;
    if (pb.triggers_zh.some(t => text.includes(t))) return pb;
  }
  return null;
}

function isDone(text)    { return DONE_KEYWORDS.some(k => text.toLowerCase().includes(k)); }
function isProblem(text) { return PROBLEM_KEYWORDS.some(k => text.toLowerCase().includes(k)); }

function getStep(pb, stepIndex, lang) {
  const step = pb.steps[stepIndex];
  if (!step) return null;
  return lang === "zh" ? step.zh : step.en;
}

module.exports = { PLAYBOOKS, detectPlaybook, isDone, isProblem, getStep };
