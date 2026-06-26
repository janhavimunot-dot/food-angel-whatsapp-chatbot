const FAQS = {
  ivm: {
    name: "IVM Smart Vending Machine (Supplier / Technical)",
    language: "en",
    entries: [
      {
        q: "What network connection does the smart vending machine require?",
        a: "The system can use either office Wi-Fi or a 4G SIM router. A stable office fixed network is preferred; the 4G SIM router should be used as backup if Wi-Fi is weak or unstable."
      },
      {
        q: "Which Wi-Fi should the vending machine connect to?",
        a: "Follow on-site IT instructions and connect to the designated SSID, such as 'FoodAngel WiFi' or 'Guest 2.4G'. Avoid temporary guest Wi-Fi to keep RustDesk remote access and transaction data stable."
      },
      {
        q: "Who should change the Wi-Fi or router settings?",
        a: "On-site staff should NOT change router, gateway, or Wi-Fi security settings (WPA2/WPA3) themselves. Contact your organisation's IT team or IVM technical support to handle this together."
      },
      {
        q: "Why do we need RustDesk?",
        a: "RustDesk is a remote control tool that allows the IVM support team to check the system, adjust settings, and fix issues without going on-site, so the vending machine can resume service quickly."
      },
      {
        q: "What should I do if RustDesk shows offline or cannot connect?",
        a: "First check that the machine is connected to the correct Wi-Fi or 4G router, then restart the RustDesk app. If it still shows offline, capture a screenshot and inform the IVM support team to check the server and network settings."
      },
      {
        q: "What should I do when a RustDesk Accept pop-up appears?",
        a: "When the RustDesk connection request pops up, press 'Accept' to allow the technician to log in for checks or configuration. You can close the window again after they finish."
      },
      {
        q: "What should I do if the screen shows Loading or the app hangs?",
        a: "Try restarting the app or rebooting the main controller (MON) first. If the problem continues, record the time, take a photo of the screen, and notify IVM support so they can check via RustDesk."
      },
      {
        q: "Can we install other apps like YouTube on the machine?",
        a: "It is not recommended. App Lock and other tools restrict certain apps to protect the main vending app, network stability, and security. For special display or education needs, please check with the IVM team first."
      },
      {
        q: "What should I do if App Lock or some apps are disabled?",
        a: "Do not unlock it yourself. Inform IVM support so that technicians can adjust the allowed app list and security settings remotely."
      },
      {
        q: "How do I check the stock level of one machine?",
        a: "Each machine has its own kioskId. The system records stock per slot by uniqueCode (product code) and amount. Supervisors can check current stock via the backend reports or stock lists provided by IVM."
      },
      {
        q: "What is a uniqueCode?",
        a: "A uniqueCode is the unique product code in the system, such as 'AFDCookChill', 'THCookChill' or 'TL104102024'. It links to product name, batch, and stock records. Please use the uniqueCode in all communication and reports."
      },
      {
        q: "How do we set or adjust daily or weekly quotas?",
        a: "Provide the kioskId, uniqueCode, and proposed quota to the IVM support team. They will update the settings in the backend and the new quota will apply in the next cycle."
      },
      {
        q: "How can I see the sales data for each kiosk?",
        a: "The IVM system aggregates product sales by kioskId. You can view these via backend reports or regular sales summaries provided by IVM."
      },
      {
        q: "What if system sales data does not match physical stock?",
        a: "Record the kioskId, product uniqueCode and date, take photos of the actual stock on-site, and inform IVM and the relevant operations staff. The technical team will check logs, sensor data, and possible human handling issues."
      },
      {
        q: "What should I do if the QR code reader fails or cannot scan?",
        a: "First clean the QR reader, make sure the screen brightness is normal, and test with different QR codes. If it still does not work, note any error message and inform IVM support to check the reader, app, and settings."
      },
      {
        q: "What is the main purpose of CCTV on the machine?",
        a: "CCTV is used for safety and operations records, including monitoring machine security, customer pickup, and abnormal operations. Some kiosks also record to SD cards, which authorised staff can review when needed."
      },
      {
        q: "What should I do if CCTV or SD recording has problems?",
        a: "Note the time, kioskId, and any error message, and inform IVM support. The technical team will check network, power supply, and SD card status and may arrange on-site reboot or replacement if needed."
      },
      {
        q: "What should I do if the temperature sensor is abnormal?",
        a: "Capture a screenshot and inform IVM with the kioskId and time. Technicians will check the sensor gateway, Jaalee account, and data logger settings to protect cold chain records."
      },
      {
        q: "What are the steps when the machine hangs or the screen freezes?",
        a: "1) Confirm power and network are normal. 2) Restart the app or reboot the main controller. 3) If the issue continues, immediately notify IVM support and provide the time, kioskId, and screen photos. Do not change advanced settings yourself."
      },
      {
        q: "What minimum information is needed when requesting on-site support?",
        a: "Please provide: organisation name, kioskId, time of the issue, a brief description (e.g. loading, hang, offline, cannot scan QR), plus photos or screenshots."
      },
      {
        q: "What checks are usually done before arranging a site visit?",
        a: "The IVM team will first perform remote diagnosis via RustDesk, server logs, and network information. If the issue cannot be solved remotely, they will then schedule a site visit to minimise impact on operations."
      }
    ]
  },

  hunghom: {
    name: "Hunghom – Frozen Meal Service (Residents)",
    language: "bilingual",
    entries: [
      {
        q: "What does the frozen meal vending machine provide? / 凍餐自助機提供咩服務？",
        a: "The machine provides pre-cooked, blast-frozen meal boxes, mainly with main dishes and side dishes, and sometimes soup or frozen rice. Eligible residents can collect meals daily according to their quota by using an Octopus card or QR code.\n凍餐自助機提供預先製作及急凍處理嘅餐盒，包括主菜餸菜，有時亦會有湯品或速凍飯，供住戶以八達通或 QR code 每日按配額自行取餐。"
      },
      {
        q: "Who can apply to use the frozen meal service? / 邊啲人可以申請凍餐機服務？",
        a: "Residents of the housing project can apply if assessed by social workers or project staff as having a genuine need, such as low-income families, elderly persons, or households with care needs.\n只要係屋苑或項目內嘅住戶，由社工或單位同工評估有需要，就可以申請。"
      },
      {
        q: "Can CSSA recipients apply? / 綜援受助人可以申請嗎？",
        a: "CSSA recipients are not automatically eligible. However, social workers may approve cases individually if there are additional meal needs beyond CSSA support, with reasons clearly documented.\n一般而言綜援戶唔係自動符合資格，但社工可以根據實際需要作個案審批。"
      },
      {
        q: "What information is required for new applicants? / 新街坊登記需要提供咩資料？",
        a: "Typically required: Chinese and English names, date of birth, first four characters of HKID, contact number, Octopus card number, household size, number of applicants, and flat address. Staff will compile and submit the information.\n通常需要提供中英文姓名、出生日期、身份證頭四位、聯絡電話、八達通號碼、家庭人數、申請人數及單位地址。"
      },
      {
        q: "When can a new user start collecting meals? / 新申請幾時可以開始取餐？",
        a: "After the full application is received, some time is needed to create the account and set the daily quota. Once staff confirm the account is activated, the user can start collecting the next day or on the specified start date.\n接收到完整申請後，待職員確認「已啟用」後，翌日或指定日期起即可正式取餐。"
      },
      {
        q: "What if a resident changes or loses their Octopus card? / 換咗或唔見八達通點辦？",
        a: "Inform a social worker or frontline staff, who will pass the new Octopus card number for system update. Once confirmed, the resident can use the new card to collect meals.\n街坊通知社工或前線同工，再將新八達通號碼交由後台更新，完成後便可用新卡取餐。"
      },
      {
        q: "Can a resident use a QR code instead of an Octopus card? / 可唔可以改用 QR code？",
        a: "In special circumstances, staff may issue a QR code for meal collection via mobile phone or printout. The QR code must not be shared with others.\n特別情況下，職員可以為個別街坊提供取餐 QR code，但不要隨意轉交他人。"
      },
      {
        q: "How do residents collect meals from the machine? / 街坊點樣取餐？",
        a: "Residents tap their registered Octopus card or scan their QR code. After the system verifies identity and quota, it will show the number of items available and automatically unlock the door.\n用已登記嘅八達通拍卡或出示 QR code，系統確認後會顯示當日可取件數並自動開門。"
      },
      {
        q: "How is the daily quota calculated? Can it be split? / 每日配額點計？可唔可以分幾次拎？",
        a: "Each registered user has a fixed daily quota. They may collect in two rounds, but it is recommended to collect the full daily quota in one go to avoid occasional counting errors.\n每位使用者每日有固定配額，建議盡量「一次過取晒當日配額」，減少系統計算誤差。"
      },
      {
        q: "What should we do if the screen freezes or shows an abnormal page? / 機器畫面冇反應點做？",
        a: "Try restarting the app or the machine by unplugging the power for about 10 seconds and plugging it back in. If the problem remains, contact technical support as soon as possible.\n嘗試拔掉電源掣約 10 秒再插回，等待系統重新啟動；如仍無法使用，盡快通知技術支援。"
      },
      {
        q: "What if the screen shows network connection failed? / 顯示網絡連接失敗點算？",
        a: "Unplug the power for about 10 seconds to reboot the internal router, then try again. If the error persists, technical staff should check the network connection or SIM card.\n先拔電源掣約 10 秒讓路由器重啟，再試拍卡；如仍顯示網絡錯誤，安排技術人員檢查。"
      },
      {
        q: "How do we go back to the meal collection screen if someone enters the Android home screen? / 誤入設定畫面點樣返去？",
        a: "Return to the main Android home screen, tap the frozen-meal app icon to reopen it, and wait until the system shows it is connected.\n回到 Android 主頁，按凍餐機應用程式圖示重新打開，等待系統顯示已成功連線即可。"
      },
      {
        q: "What should we do if the machine often ices up or the temperature is too high? / 機器結冰或溫度偏高點處理？",
        a: "Ensure there is enough space between the machine and the wall for ventilation. If there is serious icing or persistent high temperature, suspend service, defrost, and check the cooling system before resuming.\n保持機器與牆身有足夠距離；如明顯結冰或溫度持續偏高，應暫停服務、清理結冰並檢查冷凍系統。"
      },
      {
        q: "When are meals usually loaded and replenished each day? / 每日幾時上貨補貨？",
        a: "Normally, the first batch of meals is delivered in the evening, with a second replenishment the following morning. Actual times may vary due to delivery routes and traffic.\n一般安排為晚上上第一轉凍餐，翌日上午再補貨一次，但實際時間會因物流情況而有所浮動。"
      },
      {
        q: "How is the service arranged during typhoons or black rainstorm signals? / 打風或黑雨時服務點安排？",
        a: "Under Typhoon Signal No. 8 or Black Rainstorm Warning, the service may: deliver next-day meals earlier, suspend some deliveries or night replenishments, keep remaining meals in the machine, or postpone affected quotas.\n遇上八號風球或黑色暴雨警告，可能提早送達翌日餐盒、暫停部分送餐，受影響餐數順延補回。"
      },
      {
        q: "Will the service pause during major events or kitchen relocation? / 廚房遷廠服務會否暫停？",
        a: "During annual events, kitchen relocation, or system testing, the service may be suspended for certain days. The provider will notify residents in advance and try to minimise impact.\n周年活動、廚房遷廠或系統測試期間，凍餐服務可能暫停，負責單位會預早通知住戶。"
      },
      {
        q: "Why are soup items sometimes removed or meal options reduced? / 為何有時冇湯或款式減少？",
        a: "Adjustments are based on kitchen capacity, consumption patterns, and waste reduction. Soup may be suspended and replaced by extra main dishes, while total meal quantity stays similar.\n會根據廚房產能及減少浪費作調整，例如停止供應湯品改為全餸，總體餐盒數量會盡量維持不變。"
      },
      {
        q: "What should we do if a meal box looks suspicious or seems to have been opened? / 發現餐盒有問題點辦？",
        a: "Stop distributing the affected box immediately and report to staff for inspection. If a box was taken out and put back, handle it strictly and follow up to protect food safety.\n應立即停止派發，通知職員檢查；如懷疑有人將餐盒取出後再放回，需作嚴格處理。"
      },
      {
        q: "Can residents return a meal box to the machine after taking it out? / 街坊可以將餐盒放返入去嗎？",
        a: "No. Once a box has been taken out, it must not be put back as it is no longer considered safe for redistribution. Residents who take too many boxes by mistake should keep and handle them themselves.\n不可以。餐盒曾離開機器再放回不視為安全食物，如不小心取多，由街坊自行處理，不要放回機內。"
      },
      {
        q: "How do we handle discrepancies between recorded and actual meal quantities? / 機器顯示取餐件數同實際不同點處理？",
        a: "Staff will review system logs and CCTV. Some cases may involve residents actually taking more meals; others may be caused by scale or software errors. Each case is handled accordingly.\n職員會翻查系統紀錄及閉路電視，區分「機器數錯」或「住戶多取」，按情況分別處理。"
      },
      {
        q: "How should frontline staff respond to complaints? / 前線同工點樣處理投訴？",
        a: "Record the date, time, user ID, and complaint details, then report to back-end staff or supervisors. Follow-up actions may include adjusting meal allocation, checking the machine, or improving instructions.\n記錄日期、時間、街坊編號及投訴內容，向後台或主管反映，再按調查結果作出解釋或改善。"
      },
      {
        q: "How can frontline staff seek help for unresolved technical issues? / 前線同工遇到技術問題可以點樣求助？",
        a: "Contact the designated system or technical support staff, who will liaise with the machine supplier or engineer. If the issue is software or system instability, updates or on-site inspection will be arranged.\n聯絡負責凍餐系統的同事或技術支援，由其與機器供應商或工程師跟進。"
      },
      {
        q: "What should we note when using staff override to open the machine door? / 職員方式幫街坊開門要注意咩？",
        a: "Only use this when the resident is entitled to a meal but cannot open the door due to system or registration problems. Each use should be recorded with details and reasons.\n只適用於街坊確實有配額但因系統或登記問題無法開門的個案，用後應記錄相關資料及原因。"
      }
    ]
  },

  concordia: {
    name: "Concordia – Frozen Meal Service (Residents)",
    language: "bilingual",
    entries: [
      {
        q: "Which residents are eligible to apply for the frozen meal service? / 哪些住戶可以申請凍餐服務？",
        a: "Residents must live in designated transitional housing or partner institutions and be assessed as in need by social workers or responsible staff, who will then submit the application on their behalf.\n需為指定過渡性房屋或合作機構的住戶，由社工或負責同事評估有需要後，代為登記申請。"
      },
      {
        q: "How can residents apply for the frozen meal service? / 如何申請凍餐服務？",
        a: "Residents can register with estate or agency social workers or staff, who will complete the application or Excel form for eligible families and pass it to Food Angel for activation.\n街坊可向屋邨／機構社工或職員登記，由職員替合資格家庭填寫申請表，再交由惜食堂處理開通。"
      },
      {
        q: "When can residents usually start collecting meals after applying? / 申請後何時可以開始取餐？",
        a: "Service is activated in batches (e.g. Round 6, Round 8). Each batch has a slightly different start date, which Food Angel informs the partner organisation about, and staff then relay the collection date to residents.\n服務按輪次開通，每輪開通日期略有不同，通常由惜食堂通知合作機構，再由職員轉告住戶。"
      },
      {
        q: "If a resident used Food Angel services at another location can they apply at the new site? / 以前在其他地點用過惜食堂服務可以在新地點申請嗎？",
        a: "Yes. However, if the original service period at another site is still active, the resident may need to wait until it ends before starting at the new location. Details are handled case by case by Food Angel.\n可以，但如在原有服務點仍在服務期內，可能需待該期完結後才可在新地點取餐，具體由惜食堂按個案處理。"
      },
      {
        q: "What should residents do if their application is approved but they still cannot collect meals? / 申請已獲接納但仍未能取餐怎辦？",
        a: "Check with estate staff or Food Angel colleagues to confirm the batch has been activated and Octopus card details are correct. In urgent situations, also contact a social worker.\n建議向屋邨職員或惜食堂同事查詢，確認該輪名單是否已開通，以及八達通資料是否正確。"
      },
      {
        q: "Do residents use an Octopus card or other methods to collect meals? / 取餐是用八達通還是其他方式？",
        a: "Normally, residents use their registered Octopus card to tap and open the machine. In some cases, staff QR codes or temporary cards are provided so staff can open the door on behalf of residents.\n一般以已登記的八達通拍卡開機取餐，部分情況會提供職員用 QR code 或臨時卡協助開門。"
      },
      {
        q: "What should residents do if they lose their Octopus card or change to a new one? / 遺失八達通卡或換新卡怎辦？",
        a: "Inform estate or agency staff promptly, providing both old and new card numbers (including the digit in brackets) and the registered phone number. Staff will pass this to Food Angel to update the record.\n請盡快通知屋邨或機構職員，提供舊卡與新卡號碼（包括括號內數字）及登記電話，由職員轉交惜食堂更新。"
      },
      {
        q: "Why does the screen show the Octopus card is invalid or meals cannot be collected? / 為何螢幕顯示八達通唔啱或無法取餐？",
        a: "The registered Octopus number may be incorrect, not yet updated, or the account settings may be wrong. Residents should give their registered phone, flat number, and Octopus number to staff for Food Angel to check.\n可能是登記的八達通號碼不正確、尚未更新，或帳戶設定有誤，建議把相關資料交由職員轉交惜食堂查核。"
      },
      {
        q: "How many meals can residents collect each day? / 每日可以拎幾多餐？",
        a: "Each registered person has a fixed daily quota (a set number of meal boxes, dishes, or soups) which the system calculates automatically. Residents should follow the rules and avoid exceeding their quota.\n每個人頭每日均有固定配額，系統會自動計算。住戶須按規則使用，避免超額取餐。"
      },
      {
        q: "Are frozen rice boxes or vegetable packs counted separately from the main quota? / 速凍飯或蔬菜包是否另外計配額？",
        a: "When stated (e.g. 'one frozen rice per food card per day'), these items do not reduce the main frozen meal quota. However, quantities are limited and available on a first-come, first-served basis.\n如有標示，該產品不會減少原有凍餐配額，但數量有限，採先到先得形式。"
      },
      {
        q: "Why does the system say I have exceeded my quota? / 為何系統顯示我超額？",
        a: "If the same card collects more than the daily quota, the system records this and displays an exceeded message. Repeated breaches or covering the camera may trigger follow-up based on records and CCTV.\n如同一張卡在同一日內取用超過配額，系統會紀錄並顯示超額；多次超額情況會按紀錄及 CCTV 跟進。"
      },
      {
        q: "Can staff collect meals on behalf of residents? / 職員可以代街坊取餐嗎？",
        a: "Yes, in cases such as mobility difficulties or special needs, staff may help using an admin account or staff card, provided they follow the household's actual headcount and quota and keep basic records.\n如街坊行動不便或有特別需要，職員可以 admin 帳戶或職員卡協助代取，但必須按住戶實際人數及配額執行。"
      },
      {
        q: "What types of frozen meals are usually offered? / 平日凍餐有甚麼款式？",
        a: "The service generally offers several main dishes and sides, sometimes in a 'one soup and two dishes per day' format. When soups are temporarily suspended, the number of meal boxes is increased to compensate.\n一般提供多款主食及配菜，有時以「每日一湯兩餸」形式供應；若暫停湯品，會增加餐盒數量作補足。"
      },
      {
        q: "Is it safe if the colour or appearance of the food looks slightly different? / 餐盒顏色或外觀有點不同是否安全？",
        a: "Certain ingredient combinations may cause minor colour or surface changes, but remain safe if temperature and storage are controlled. When in doubt, keep the box and consult staff.\n部分食材組合可能令顏色或表面稍有變化，但在溫度及保鮮受控下仍屬安全；如有懷疑，可先保留餐盒並向職員查詢。"
      },
      {
        q: "What should be done if a meal box seal is open or a soup lid has burst? / 發現餐盒封膜開了或湯蓋爆開怎辦？",
        a: "Any box with a loose seal, open edge, or burst lid must not be distributed. Photograph it for record and ask staff to dispose of it immediately.\n任何封膜鬆脫、邊緣開口或湯蓋爆開的餐盒，均不應派發，請拍照記錄後交由職員即時棄置。"
      },
      {
        q: "What should residents do if they suspect someone opened a meal box and put it back? / 懷疑有人打開餐盒再放回機內怎辦？",
        a: "Inform staff at once and provide photos and the approximate time if possible. Food Angel can review CCTV, and estate staff will warn or follow up with the resident concerned.\n請立即通知職員，並盡量提供拍攝時間及照片，惜食堂可配合檢視 CCTV 跟進。"
      },
      {
        q: "What should be done if the screen stays on loading after tapping a card and the door does not open? / 拍卡後長時間 loading 門又打唔開怎辦？",
        a: "Wait briefly and try again. If the issue persists, notify Food Angel or staff so the back-end system can be restarted, or unplug the power for about 10 seconds and plug it back in.\n可先稍候再試，如仍持續，通知惜食堂或職員，按技術人員指示暫時拔掉電源掣約 10 秒再插回。"
      },
      {
        q: "What should be done when the screen shows temporarily out of service or a panel error? / 螢幕顯示暫時停止服務或 panel error 怎辦？",
        a: "Take a photo and inform Food Angel or staff immediately. The back end will usually try to reconnect or restart. If it is a server or hardware fault, an engineer will be needed and meal collection will be suspended.\n請立即拍照並通知惜食堂或職員，通常由後台嘗試重新連線；如屬伺服器或機件故障，需等待工程師檢查。"
      },
      {
        q: "What does it mean when the machine frequently shows a disconnected message? / 機器經常顯示斷線是甚麼意思？",
        a: "This is usually related to unstable network or power. Technical staff may ask on-site personnel to unplug the power for about 10 seconds and plug it back in to reconnect.\n一般與網絡或電源不穩有關，技術同事可能請現場人員按指示拔掉電源掣約 10 秒再插回。"
      },
      {
        q: "Does ice build up or water on the floor mean the machine is broken? / 機身結冰或地上漏水代表機器壞了嗎？",
        a: "Not necessarily. In hot weather, more defrost water may form than the system can evaporate. If temperature is normal and power is safe, place a container behind the machine and monitor; contact technicians if it worsens.\n未必。天氣炎熱時溶雪較多可能出現積水，如溫度正常可先放置盛水容器並持續觀察，如惡化再通知技術人員。"
      },
      {
        q: "Does a cramped space behind the machine or a very hot casing affect operation? / 機器後方空間很迫或機身很熱會否影響運作？",
        a: "Yes. The freezer needs adequate ventilation. If the back is too close to a wall or blocked by fixtures, overheating or shutdowns are more likely. Pull the unit forward to leave enough clearance.\n會。凍餐機需要足夠散熱空間，如背部過貼牆身，容易過熱或停機，建議稍為將機身拉前預留空隙。"
      },
      {
        q: "When are new meals loaded and stocks replenished? / 一般何時會上新餐和補貨？",
        a: "Timing depends on logistics. Sometimes new meals are loaded during the day and topped up at night; in other periods, new stock is loaded at night and replenished during the day. Food Angel will share the exact schedule in advance.\n時間按物流安排而定，具體時間表會由惜食堂預先通知機構及住戶。"
      },
      {
        q: "How is the service arranged during black rain or typhoons? / 遇上黑雨或颱風凍餐服務如何安排？",
        a: "Food Angel adjusts based on weather and safety, for example by loading meals for the next day in advance, suspending new loading on certain days, or keeping some boxes as storm backup. Residents are reminded to prepare extra food.\n惜食堂會按天氣及安全情況調整，例如提前上餐、暫停某天上新餐，並提醒住戶預先準備其他糧食。"
      },
      {
        q: "Will the frozen meal service be suspended during factory relocation or major maintenance? / 搬廠或設備檢修期間服務會否暫停？",
        a: "Yes. When production units move to new facilities or carry out major testing, the service may pause for about two to three weeks. Suspension and resumption dates will be announced in advance.\n當生產單位搬遷至新廠房或進行重要設備測試時，凍餐服務可能暫停約兩至三星期，並會預先公佈日期。"
      },
      {
        q: "What should be done if someone appears to be taking other residents' meals or frequently exceeds their quota? / 懷疑有人搶走其他住戶餐盒或經常超額怎辦？",
        a: "Report the approximate time and details to staff as soon as possible. Food Angel can check the system and CCTV and share findings with estate staff to speak with the resident concerned.\n請盡快告知職員，由惜食堂協助查看系統及 CCTV，並轉交屋邨同事與相關街坊溝通。"
      },
      {
        q: "Why are rounds of applications and lists often mentioned? / 為何經常提到第幾輪申請及名單？",
        a: "To manage activation in stages, Food Angel processes residents in rounds (e.g. Round 5, Round 6, Round 8). Only after registration and system testing for each round are completed will meal collection officially open for that batch.\n為方便管理及分批開通服務，惜食堂會按輪次處理住戶，每輪完成登記及測試後才正式開放取餐。"
      }
    ]
  }
};

module.exports = FAQS;
