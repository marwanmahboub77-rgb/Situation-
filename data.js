const STORY_EPISODES = {
  EP01: {
    pill: "مكالمة • كازا → الرباط",
    prompt: "شنو غادي يدير مروان؟",
    choices: {
      A: "A: يجلس ويهدر معاه",
      B: "🚫 B: يهرب ويبلوكيها"
    },
    showChoicesAt: 30000,
    steps: [
      {
        at: 0,
        scene: "call",
        who: "سلمى",
        alert: false,
        block: false,
        action: "",
        label: "00–09ث: المكالمة",
        text: "ألو مروان! أنا فـ الرباط دابا، يلاه نتلاقاو فالكافي."
      },
      {
        at: 9000,
        scene: "drive",
        who: "مروان",
        alert: false,
        block: false,
        action: "",
        label: "09–19ث: الطريق بالسيارة",
        text: "واخا، أنا راكب فـ الطوموبيل وجاي لعندك دابا."
      },
      {
        at: 19000,
        scene: "cafe",
        who: "خوها",
        alert: true,
        block: false,
        action: "",
        label: "19–30ث: المفاجأة",
        text: "السلام خويا مروان، قالت ليا سلمى بلي نتا الصديق ديالها."
      },
      {
        at: 30000,
        scene: "cafe",
        who: "مروان",
        alert: true,
        block: false,
        action: "",
        label: "30–45ث: القرار",
        text: "واش نجلس ونهدر معاه (A) ولا نهرب ونبلوكيها (B)؟"
      }
    ],
    ending: {
      badge: "صوّت فالكومنتيرات",
      title: "A ولا B؟",
      sub: "الاختيار اللي غادي يغلب هو الجزء 2"
    }
  },

  EP02A: {
    pill: "الجزء 2A • جلس معاه",
    prompt: "الجلسة بدات… شنو يوقع؟",
    choices: {
      A: "A: يطلب قهوة ويحترم الموقف",
      B: "B: يبدل الطابلة ويخرج"
    },
    showChoicesAt: 20000,
    steps: [
      {
        at: 0,
        scene: "cafe",
        who: "مروان",
        alert: true,
        block: false,
        action: "sit-talk",
        label: "00–15ث: جلس معاه",
        text: "مرحبا أ خويا، تشرفت بمعرفتك، ماشي مشكل."
      },
      {
        at: 15000,
        scene: "cafe",
        who: "خوها",
        alert: false,
        block: false,
        action: "sit-talk",
        label: "15–30ث: الرد",
        text: "الله يبارك فيك، ورّيني واش قد الهضرة."
      },
      {
        at: 30000,
        scene: "cafe",
        who: "سلمى",
        alert: false,
        block: false,
        action: "",
        label: "30–45ث: التصويت",
        text: "شنو نديرو فـ الجزء 3: A ولا B؟"
      }
    ],
    ending: {
      badge: "مسار A",
      title: "الجزء 3 • قريباً",
      sub: "التكملة على حساب الكومنتيرات"
    }
  },

  EP02B: {
    pill: "الجزء 2B • هرب وبلوكاها",
    prompt: "مروان هرب وبلوكاها… شنو دابا؟",
    choices: {
      A: "A: يمشي لقهوة أخرى ويرتاح",
      B: "B: يصيفط ميساج يوضح ليه"
    },
    showChoicesAt: 20000,
    steps: [
      {
        at: 0,
        scene: "cafe",
        who: "مروان",
        alert: true,
        block: true,
        action: "run-away",
        label: "00–15ث: الهروب والبلوك",
        text: "السموحة… أنا خارج، وبلوكيت سلمى دابا!"
      },
      {
        at: 15000,
        scene: "cafe",
        who: "سلمى",
        alert: false,
        block: true,
        action: "run-away",
        label: "15–30ث: الصدمة",
        text: "مروان مشا… علاش درتي ليا بلوك؟"
      },
      {
        at: 30000,
        scene: "cafe",
        who: "خوها",
        alert: false,
        block: true,
        action: "run-away",
        label: "30–45ث: التصويت",
        text: "إلا تلاقينا مرة أخرى، A ولا B؟"
      }
    ],
    ending: {
      badge: "مسار B",
      title: "الجزء 3 • قريباً",
      sub: "التكملة على حساب الكومنتيرات"
    }
  }
};
