const STORY_EPISODES = {
  EP01: {
    pill: "مكالمة • كازا → الرباط",
    prompt: "مروان خرج للطوموبيل… شنو غادي يدير؟",
    choices: {
      A: "A: يرجع للكافي ويكمل معاهم",
      B: "🚫 B: يمشي فحالو ويبلوكيها"
    },
    showChoicesAt: 33000,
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
        who: "مروان",
        alert: true,
        block: false,
        action: "sit-talk",
        label: "19–27ث: هدر معاه وخرج",
        text: "السلام خويا، تشرفت بيك… بلاتي غادي نخرج، نسيت شي حاجة فـ الطوموبيل."
      },
      {
        at: 27000,
        scene: "drive",
        who: "خوها",
        alert: true,
        block: false,
        action: "",
        label: "27–33ث: حدا الطوموبيل",
        text: "واخا خويا مروان، حنا كنتسناوك لداخل."
      },
      {
        at: 33000,
        scene: "drive",
        who: "مروان",
        alert: true,
        block: false,
        action: "",
        label: "33–45ث: القرار",
        text: "واش نرجع للكافي (A) ولا نمشي فحالي ونبلوكيها (B)؟"
      }
    ],
    ending: {
      badge: "صوّت فالكومنتيرات",
      title: "A ولا B؟",
      sub: "الاختيار اللي غادي يغلب هو الجزء 2"
    }
  },

  EP02A: {
    pill: "الجزء 2A • رجع للكافي",
    prompt: "رجع للكافي… شنو يوقع؟",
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
        label: "00–15ث: رجع للكافي",
        text: "هاني رجعت، سمحو ليا تعطلت عليكم شوية."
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
    pill: "الجزء 2B • مشا وبلوكاها",
    prompt: "مشا بالطوموبيل وبلوكاها… شنو دابا؟",
    choices: {
      A: "A: يمشي لقهوة أخرى ويرتاح",
      B: "B: يصيفط ميساج يوضح ليه"
    },
    showChoicesAt: 20000,
    steps: [
      {
        at: 0,
        scene: "drive",
        who: "مروان",
        alert: true,
        block: true,
        action: "run-away",
        label: "00–15ث: مشا وبلوكاها",
        text: "صافي غادي نكسيري… وبلوكيت سلمى دابا!"
      },
      {
        at: 15000,
        scene: "cafe",
        who: "سلمى",
        alert: false,
        block: true,
        action: "run-away",
        label: "15–30ث: الصدمة",
        text: "مروان ما رجعش… علاش درتي ليا بلوك؟"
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
