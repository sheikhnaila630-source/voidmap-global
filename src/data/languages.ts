import type { GuideStepContent, LanguageOption } from '../types/voidmap';

const ENGLISH_STEPS: [GuideStepContent, GuideStepContent, GuideStepContent, GuideStepContent] = [
  {
    stepNumber: 1,
    pillLabel: '1. Welcome & Language',
    title: 'Welcome to VOIDMAP — Let me walk you through.',
    script:
      'Hello and welcome. You have entered the intelligence engine for unbuilt ideas and global blindspots. Choose your native language and select a Female or Male human voice on the right, then press Listen Guide so I can walk you through step by step.',
  },
  {
    stepNumber: 2,
    pillLabel: '2. Explore Blindspots',
    title: 'Surface hidden structural risks before they fracture.',
    script:
      'Open the Blindspot Radar tab to inspect fragility across global energy grids, supply corridors, and sovereign infrastructure. Free preview dossiers are open immediately, and full country matrices unlock with Radar Pro.',
  },
  {
    stepNumber: 3,
    pillLabel: '3. Unlock Pro Features',
    title: 'Rescue shelved breakthroughs and seal original thoughts.',
    script:
      'Inside the Unbuilt Vault, examine high-readiness technical blueprints that were shelved due to capital cycles. Then switch to the Thought Registry to cryptographically timestamp and seal your own inventions.',
  },
  {
    stepNumber: 4,
    pillLabel: '4. Review History',
    title: 'Every inspection, unlock, and seal stays anchored.',
    script:
      'Open the History panel in the top right at any time to review every dossier you inspected, every module you unlocked, and every cryptographic thought seal recorded during your session.',
  },
];

function makeLocalizedSteps(
  titles: [string, string, string, string],
  scripts: [string, string, string, string],
  pillLabels: [string, string, string, string] = [
    ENGLISH_STEPS[0].pillLabel,
    ENGLISH_STEPS[1].pillLabel,
    ENGLISH_STEPS[2].pillLabel,
    ENGLISH_STEPS[3].pillLabel,
  ],
): [GuideStepContent, GuideStepContent, GuideStepContent, GuideStepContent] {
  return [
    { stepNumber: 1, pillLabel: pillLabels[0], title: titles[0], script: scripts[0] },
    { stepNumber: 2, pillLabel: pillLabels[1], title: titles[1], script: scripts[1] },
    { stepNumber: 3, pillLabel: pillLabels[2], title: titles[2], script: scripts[2] },
    { stepNumber: 4, pillLabel: pillLabels[3], title: titles[3], script: scripts[3] },
  ];
}

export const GLOBAL_LANGUAGES: LanguageOption[] = [
  {
    code: 'en-US',
    country: 'United States',
    nativeName: 'English (US)',
    displayLabel: 'United States · English (US)',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'en-GB',
    country: 'United Kingdom',
    nativeName: 'English (UK)',
    displayLabel: 'United Kingdom · English (UK)',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'es-ES',
    country: 'Spain / Latin America',
    nativeName: 'Español',
    displayLabel: 'Spain & LatAm · Español',
    steps: makeLocalizedSteps(
      [
        'Bienvenido a VOIDMAP — Permíteme guiarte.',
        'Explora puntos ciegos estructurales antes de que fallen.',
        'Rescata avances archivados y sella ideas originales.',
        'Revisa tu historial completo en cualquier momento.',
      ],
      [
        'Hola y bienvenido. Has entrado al motor de inteligencia para ideas no construidas y puntos ciegos globales. Elige tu idioma y selecciona voz femenina o masculina antes de pulsar Escuchar Guía.',
        'Abre el Radar de Puntos Ciegos para examinar vulnerabilidades en redes eléctricas, rutas marítimas y cadenas de suministro en más de 140 países.',
        'En la Bóveda No Construida puedes revisar planos científicos archivados, y en el Registro de Pensamiento puedes sellar criptográficamente tus propias invenciones.',
        'Usa el panel de Historial en la esquina superior derecha para consultar cada expediente revisado, módulo desbloqueado y sello registrado.',
      ],
      ['1. Bienvenida e Idioma', '2. Explorar Puntos Ciegos', '3. Activar Funciones Pro', '4. Revisar Historial'],
    ),
  },
  {
    code: 'fr-FR',
    country: 'France',
    nativeName: 'Français',
    displayLabel: 'France · Français',
    steps: makeLocalizedSteps(
      [
        'Bienvenue dans VOIDMAP — Laissez-moi vous guider.',
        'Détectez les angles morts mondiaux avant la rupture.',
        'Réactivez des brevets oubliés et scellez vos idées.',
        'Consultez votre historique complet à tout moment.',
      ],
      [
        'Bonjour et bienvenue. Vous explorez le moteur dédié aux angles morts mondiaux et aux projets non construits. Choisissez votre langue et une voix féminine ou masculine, puis lancez le guide audio.',
        'Ouvrez le Radar des Angles Morts pour analyser les fragilités critiques dans les réseaux énergétiques et les corridors stratégiques.',
        'Explorez le Coffre Non Construit pour retrouver des plans techniques abandonnés, puis utilisez le Registre des Idées pour horodater vos créations.',
        'Le panneau Historique en haut à droite conserve la trace de chaque dossier consulté, module activé et certificat scellé.',
      ],
      ['1. Accueil & Langue', '2. Explorer le Radar', '3. Fonctions Pro', '4. Voir Historique'],
    ),
  },
  {
    code: 'de-DE',
    country: 'Germany',
    nativeName: 'Deutsch',
    displayLabel: 'Germany · Deutsch',
    steps: makeLocalizedSteps(
      [
        'Willkommen bei VOIDMAP — Ihr persönlicher Leitfaden.',
        'Erkennen Sie globale blinde Flecken frühzeitig.',
        'Reaktivieren Sie archivierte Durchbrüche und sichern Sie Ideen.',
        'Prüfen Sie Ihren Verlauf jederzeit im Detail.',
      ],
      [
        'Herzlich willkommen. Sie nutzen die Plattform für ungebaute Technologien und globale blinde Flecken. Wählen Sie rechts Ihre Sprache und eine weibliche oder männliche Stimme.',
        'Im Blindspot Radar untersuchen Sie strukturelle Risiken in Stromnetzen, Lieferketten und kritischer Infrastruktur weltweit.',
        'Der Unbuilt Vault erschließt zurückgestellte Forschungspläne, während die Thought Registry Ihre eigenen Erfindungen kryptografisch versiegelt.',
        'Im Verlaufsfenster oben rechts bleiben alle analysierten Berichte, Freischaltungen und Zeitstempel dauerhaft dokumentiert.',
      ],
      ['1. Willkommen & Sprache', '2. Radar erkunden', '3. Pro freischalten', '4. Verlauf prüfen'],
    ),
  },
  {
    code: 'ja-JP',
    country: 'Japan',
    nativeName: '日本語',
    displayLabel: 'Japan · 日本語',
    steps: makeLocalizedSteps(
      [
        'VOIDMAPへようこそ — ご案内いたします。',
        '世界の盲点と構造的リスクを可視化します。',
        '眠っていた技術設計図と独自発想を封印します。',
        '履歴パネルで全アクティビティを確認できます。',
      ],
      [
        'ようこそVOIDMAPへ。ここは世界の盲点と未構築アイデアを解析する知能エンジンです。右側から言語と音声タイプを選び、ガイドを再生してください。',
        'ブラインドスポット・レーダーでは、電力網やサプライチェーンに潜む構造的リスクを140カ国以上の視点から確認できます。',
        'アンビルト・ボールトで凍結された技術設計を調べ、ソート・レジストリであなたの独創的なアイデアを暗号化して記録できます。',
        '右上の履歴ボタンから、閲覧した調査資料やアンロックしたモジュール、封印済みの記録をいつでも確認できます。',
      ],
      ['1. 案内と言語設定', '2. 盲点の探索', '3. Pro機能の解放', '4. 履歴の確認'],
    ),
  },
  {
    code: 'ko-KR',
    country: 'South Korea',
    nativeName: '한국어',
    displayLabel: 'South Korea · 한국어',
    steps: makeLocalizedSteps(
      [
        'VOIDMAP에 오신 것을 환영합니다.',
        '전 세계의 구조적 사각지대를 탐색하세요.',
        '보류된 혁신 설계도를 확인하고 아이디어를 봉인하세요.',
        '모든 탐색 기록과 봉인 내역을 확인하세요.',
      ],
      [
        '환영합니다. 전 세계의 사각지대와 아직 구현되지 않은 아이디어를 분석하는 VOIDMAP입니다. 오른쪽에서 언어와 음성을 선택한 뒤 가이드를 재생하세요.',
        '블라인드스팟 레이더 탭에서 에너지망과 공급망의 숨겨진 취약 지표를 바로 확인할 수 있습니다.',
        '언빌트 볼트에서 보류된 기술 청사진을 살펴보고, 생각 등록소에서 독창적인 발명을 암호화 해시로 즉시 봉인하세요.',
        '오른쪽 상단의 기록 패널을 열면 탐색한 보고서와 잠금 해제 내역, 봉인된 아이디어를 한눈에 확인할 수 있습니다.',
      ],
      ['1. 환영 및 언어', '2. 사각지대 탐색', '3. Pro 기능 해제', '4. 기록 확인'],
    ),
  },
  {
    code: 'zh-CN',
    country: 'China',
    nativeName: '简体中文',
    displayLabel: 'China · 简体中文',
    steps: makeLocalizedSteps(
      [
        '欢迎来到 VOIDMAP — 让我为您导览。',
        '提前洞察全球盲区与结构性脆弱点。',
        '唤醒被搁置的技术蓝图并封存原创构想。',
        '随时在历史记录面板中回顾您的操作。',
      ],
      [
        '您好，欢迎使用全球盲区与未建构引擎 VOIDMAP。请在右侧选择您的母语和女声或男声语音向导，然后点击播放聆听分步指引。',
        '打开盲区雷达标签页，可查看全球能源电网、航运通道及关键供应链中尚未被充分识别的结构性风险。',
        '在未建构档案库中查阅被资本周期搁置的高成熟度蓝图，并前往思想登记处为您的原创发明生成加密时间戳封存。',
        '点击右上角的历史按钮，可随时回顾已查看的情报档案、已解锁的专业模块及已封存的构想记录。',
      ],
      ['1. 欢迎与语言', '2. 探索盲区', '3. 解锁专业功能', '4. 查看历史'],
    ),
  },
  {
    code: 'ar-SA',
    country: 'Saudi Arabia / MENA',
    nativeName: 'العربية',
    displayLabel: 'MENA · العربية',
    steps: makeLocalizedSteps(
      [
        'مرحباً بكم في VOIDMAP — دعني أرافقكم في جولة سريعة.',
        'اكتشف نقاط العمى الهيكلية قبل تحولها إلى أزمات.',
        'استعد المخططات العلمية المؤجلة ووثق أفكارك الأصلية.',
        'راجع سجل نشاطك الكامل في أي وقت.',
      ],
      [
        'أهلاً ومرحباً بكم في محرك VOIDMAP لاستكشاف الأفكار غير المبنية ونقاط العمى العالمية. اختر لغتك ونوع الصوت ثم اضغط على تشغيل للاستماع إلى الإرشاد.',
        'افتح رادار نقاط العمى لاستعراض المخاطر الخفية في شبكات الطاقة وسلاسل الإمداد عبر أكثر من 140 دولة.',
        'تصفح خزينة المشاريع غير المبنية للاطلاع على تصاميم جاهزة للتنفيذ، ثم انتقل إلى سجل الأفكار لتوثيق ابتكاراتك ببصمة رقمية مشفرة.',
        'يمكنك فتح لوحة السجل من الأعلى في أي لحظة لمراجعة التقارير والوحدات المفتوحة والأفكار الموثقة.',
      ],
      ['1. الترحيب واللغة', '2. استكشاف الرادار', '3. تفعيل المزايا', '4. مراجعة السجل'],
    ),
  },
  {
    code: 'hi-IN',
    country: 'India',
    nativeName: 'हिन्दी',
    displayLabel: 'India · हिन्दी',
    steps: makeLocalizedSteps(
      [
        'VOIDMAP में आपका स्वागत है — आइए शुरुआत करें।',
        'वैश्विक ब्लाइंडस्पॉट्स को समय से पहले पहचानें।',
        'रुके हुए तकनीकी ब्लूप्रिंट देखें और अपने विचार सील करें।',
        'ऊपर दाईं ओर अपना पूरा इतिहास कभी भी देखें।',
      ],
      [
        'नमस्ते और स्वागत है। आप अनबिल्ट आइडियाज़ और ग्लोबल ब्लाइंडस्पॉट्स के इंटेलिजेंस इंजन में हैं। दाईं ओर अपनी भाषा और आवाज़ चुनें और गाइड सुनें।',
        'ब्लाइंडस्पॉट रडार टैब खोलें और ऊर्जा ग्रिड, सप्लाई चेन और रणनीतिक क्षेत्रों के छिपे जोखिमों की जांच करें।',
        'अनबिल्ट वॉल्ट में रुके हुए वैज्ञानिक ब्लूप्रिंट देखें, और थॉट रजिस्ट्री में अपने मौलिक विचारों को क्रिप्टोग्राफिक टाइमस्टैम्प के साथ सुरक्षित करें।',
        'इतिहास पैनल में आपकी देखी गई सभी रिपोर्ट, अनलॉक किए गए मॉड्यूल और सील किए गए विचार सुरक्षित रहते हैं।',
      ],
      ['1. स्वागत और भाषा', '2. ब्लाइंडस्पॉट देखें', '3. प्रो अनलॉक करें', '4. इतिहास देखें'],
    ),
  },
  {
    code: 'ur-PK',
    country: 'Pakistan',
    nativeName: 'اردو',
    displayLabel: 'Pakistan · اردو',
    steps: makeLocalizedSteps(
      [
        'VOIDMAP میں خوش آمدید — آئیے رہنمائی شروع کریں۔',
        'عالمی نظام کی پوشیدہ کمزوریوں کا بروقت جائزہ لیں۔',
        'ادھوری سائنسی ایجادات دیکھیں اور اپنے خیالات محفوظ کریں۔',
        'کسی بھی وقت اپنی مکمل سرگرمیوں کی تاریخ دیکھیں۔',
      ],
      [
        'خوش آمدید۔ آپ عالمی بلائنڈ اسپاٹس اور غیر تعمیر شدہ خیالات کے انجن میں داخل ہو چکے ہیں۔ دائیں جانب اپنی زبان اور آواز منتخب کریں اور گائیڈ سنیں۔',
        'بلائنڈ اسپاٹ ریڈار میں توانائی، رسد اور بنیادی ڈھانچے کے پوشیدہ خطرات کا تفصیلی جائزہ لیں۔',
        'ان بلٹ والٹ میں رکے ہوئے سائنسی بلیو پرنٹس دریافت کریں اور تھاٹ رجسٹری میں اپنے اصل خیالات کو محفوظ مہر کے ساتھ درج کریں۔',
        'اوپر دائیں جانب ہسٹری بٹن کے ذریعے آپ اپنی تمام جانچ، ان لاک کردہ فیچرز اور محفوظ شدہ خیالات دیکھ سکتے ہیں۔',
      ],
      ['1. خوش آمدید اور زبان', '2. ریڈار دیکھیں', '3. پرو فیچرز', '4. ہسٹری دیکھیں'],
    ),
  },
  {
    code: 'pt-BR',
    country: 'Brazil / Portugal',
    nativeName: 'Português',
    displayLabel: 'Brazil & Portugal · Português',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'it-IT',
    country: 'Italy',
    nativeName: 'Italiano',
    displayLabel: 'Italy · Italiano',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'ru-RU',
    country: 'Russia',
    nativeName: 'Русский',
    displayLabel: 'Russia · Русский',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'tr-TR',
    country: 'Turkey',
    nativeName: 'Türkçe',
    displayLabel: 'Turkey · Türkçe',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'nl-NL',
    country: 'Netherlands',
    nativeName: 'Nederlands',
    displayLabel: 'Netherlands · Nederlands',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'pl-PL',
    country: 'Poland',
    nativeName: 'Polski',
    displayLabel: 'Poland · Polski',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'sv-SE',
    country: 'Sweden',
    nativeName: 'Svenska',
    displayLabel: 'Sweden · Svenska',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'id-ID',
    country: 'Indonesia',
    nativeName: 'Bahasa Indonesia',
    displayLabel: 'Indonesia · Bahasa Indonesia',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'vi-VN',
    country: 'Vietnam',
    nativeName: 'Tiếng Việt',
    displayLabel: 'Vietnam · Tiếng Việt',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'th-TH',
    country: 'Thailand',
    nativeName: 'ไทย',
    displayLabel: 'Thailand · ไทย',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'sw-KE',
    country: 'Kenya / East Africa',
    nativeName: 'Kiswahili',
    displayLabel: 'East Africa · Kiswahili',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'bn-BD',
    country: 'Bangladesh',
    nativeName: 'বাংলা',
    displayLabel: 'Bangladesh · বাংলা',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'fa-IR',
    country: 'Iran',
    nativeName: 'فارسی',
    displayLabel: 'Iran · فارسی',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'el-GR',
    country: 'Greece',
    nativeName: 'Ελληνικά',
    displayLabel: 'Greece · Ελληνικά',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'he-IL',
    country: 'Israel',
    nativeName: 'עברית',
    displayLabel: 'Israel · עברית',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'cs-CZ',
    country: 'Czechia',
    nativeName: 'Čeština',
    displayLabel: 'Czechia · Čeština',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'ro-RO',
    country: 'Romania',
    nativeName: 'Română',
    displayLabel: 'Romania · Română',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'uk-UA',
    country: 'Ukraine',
    nativeName: 'Українська',
    displayLabel: 'Ukraine · Українська',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'ms-MY',
    country: 'Malaysia',
    nativeName: 'Bahasa Melayu',
    displayLabel: 'Malaysia · Bahasa Melayu',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'fil-PH',
    country: 'Philippines',
    nativeName: 'Filipino',
    displayLabel: 'Philippines · Filipino',
    steps: ENGLISH_STEPS,
  },
  {
    code: 'da-DK',
    country: 'Denmark',
    nativeName: 'Dansk',
    displayLabel: 'Denmark · Dansk',
    steps: ENGLISH_STEPS,
  },
];
