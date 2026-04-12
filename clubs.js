/* ================================================
   CLUBS — Module interactif complet
   المدرسة الابتدائية الحلالفة — رمز 722611
   clubs.js
   ================================================ */

/* ===== PHOTOS RESPONSABLES (Unsplash — libres de droits) ===== */
const RESP_PHOTOS = {
  "ناهد الشرودي":    "",
  "شيماء بن سليمان": "",
  "إيمان أسلم":      "",
  "خليل الزناتي":    "",
  "ليلى الأحمر":     "",
  "وداد عمري":       "",
  "مريم عامر":       "",
  "أميرة حمودة":     "",
};

/* ===== DONNÉES DES CLUBS ===== */
const clubsData = {

  /* ─────────────────────────────────────────
     1. نادي السينما والصورة
     ───────────────────────────────────────── */
  sinama: {
    id: 'sinama',
    nom: 'نادي السينما والصورة',
    emoji: '🎬',
    couleur: '#c0392b',
    couleur2: '#922b21',
    photo_url: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=700&q=80',
    description: 'يُعنى بتعليم التلاميذ فنون التصوير والسينما وتحليل الصور المتحركة والثابتة، وتنمية الحس البصري والنقدي لديهم من خلال ورشات عملية وعروض سينمائية.',
    responsable: 'ناهد الشرودي',
    membres: 30,
    annee: '2023',
    categorie: 'نادي ثقافي',
    evenements: [
     /* {
        emoji: '🎞️',
        type: 'عرض',
        date: 'مارس 2025',
        titre: 'عرض أفلام قصيرة من إنتاج التلاميذ',
        description: 'قدّم أعضاء النادي أفلاماً قصيرة من إخراجهم أمام أولياء الأمور والأساتذة في قاعة الاحتفالات.'
      },
      {
        emoji: '📷',
        type: 'ورشة',
        date: 'يناير 2025',
        titre: 'ورشة التصوير الضوئي',
        description: 'تعلّم التلاميذ أساسيات التصوير الضوئي: الإضاءة، الزاوية، التأطير، وتقنيات اللقطة الجيدة.'
      },
      {
        emoji: '🏆',
        type: 'مسابقة',
        date: 'أبريل 2025',
        titre: 'مسابقة الصورة الجهوية',
        description: 'شارك النادي في مسابقة الصورة على المستوى الجهوي وحصد المرتبة الثانية في فئة الصورة الوثائقية.'
      }*/
    ],
    photos: [
      { url: './images/cinema/cinema1.jpg', legende: ' '},
      { url: './images/cinema/cinema2.jpg', legende: ' ' },
      { url: './images/cinema/cinema3.jpg', legende: ' ' },
      { url: './images/cinema/cinema4.jpg', legende: ' ' },
      { url: './images/cinema/cinema5.jpg', legende: ' ' },
      { url: './images/cinema/cinema6.jpg', legende: ' ' },
      { url: './images/cinema/cinema7.jpg', legende: ' ' },
      { url: './images/cinema/cinema8.jpg', legende: ' ' },
      { url: './images/cinema/cinema9.jpg', legende: ' ' },
      { url: './images/cinema/cinema10.jpg', legende: ' ' },
      { url: './images/cinema/cinema11.jpg', legende: ' ' },
      { url: './images/cinema/cinema12.jpg', legende: ' ' },
      { url: './images/cinema/cinema13.jpg', legende: ' ' },
      { url: './images/cinema/cinema14.jpg', legende: ' ' },
      { url: './images/cinema/cinema15.jpg', legende: ' ' },
      { url: './images/cinema/cinema16.jpg', legende: ' ' },
      { url: './images/cinema/cinema17.jpg', legende: ' ' },
      { url: './images/cinema/cinema18.jpg', legende: ' ' },
      { url: './images/cinema/cinema19.jpg', legende: ' ' },
      { url: './images/cinema/cinema20.jpg', legende: ' ' },
      { url: './images/cinema/cinema21.jpg', legende: ' ' },
      { url: './images/cinema/cinema22.jpg', legende: ' ' },
    ],
    videos: [
      /*{ titre: 'بطاقة طبيب',src: './videos/cinema/video1.mp4'},
      { titre: ' الفيلم المتوج بجائزة أحسن سيناريو في المسابقة السنوية بمشاركة المدرسة الإبتدائية بألحلالفة',src: './videos/cinema/video2.mp4'},
      { titre: '',src: 'https://www.youtube.com/watch?v=JbEKnkVcB6w'},*/
      
    ]
  },

  /* ─────────────────────────────────────────
     2. نادي الكورال
     ───────────────────────────────────────── */
  coral: {
    id: 'coral',
    nom: 'نادي الكورال',
    emoji: '🎵',
    couleur: '#8e44ad',
    couleur2: '#6c3483',
    photo_url: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=700&q=80',
    description: 'نادٍ موسيقي يُعلّم التلاميذ الغناء الجماعي والإيقاع وتقديم العروض الصوتية المتناسقة في المناسبات الوطنية والمدرسية، مع تنمية الذوق الفني.',
    responsable: 'شيماء بن سليمان',
    membres: 40,
    annee: '2020',
    categorie: 'نادي ثقافي',
    evenements: [
     /* {
        emoji: '🎶',
        type: 'عرض',
        date: 'مارس 2025',
        titre: 'حفل عيد الاستقلال',
        description: 'قدّم نادي الكورال عرضاً غنائياً وطنياً رائعاً بمناسبة عيد الاستقلال حضره ممثلو الإدارة الجهوية.'
      },
      {
        emoji: '🏫',
        type: 'احتفالية',
        date: 'يونيو 2025',
        titre: 'حفل نهاية السنة الدراسية',
        description: 'اختتم النادي السنة بعرض كورالي جماعي يجمع أغاني وطنية وتونسية تراثية أمام 300 حاضر.'
      },
      {
        emoji: '🎤',
        type: 'ورشة',
        date: 'أسبوعي',
        titre: 'تدريبات الأداء الصوتي',
        description: 'جلسات أسبوعية لتطوير مهارات الغناء، التنسيق الجماعي، والأداء أمام الجمهور.'
      }*/
    ],
    photos: [
      { url: './images/coral/coral1.jpg', legende: 'أداء الكورال' },
      { url: './images/coral/coral2.jpg', legende: 'عرض موسيقي' },
      { url: './images/coral/coral3.jpg', legende: 'تدريبات الكورال' },
      { url: './images/coral/coral4.jpg', legende: 'حفل عيد الاستقلال' },
      { url: './images/coral/coral5.jpg', legende: 'حفل عيد الاستقلال' },
      { url: './images/coral/coral6.jpg', legende: 'حفل عيد الاستقلال' },
      { url: './images/coral/coral7.jpg', legende: 'حفل عيد الاستقلال' },
      { url: './images/coral/coral8.jpg', legende: 'حفل عيد الاستقلال' },
      { url: './images/coral/coral9.jpg', legende: 'حفل عيد الاستقلال' },
      { url: './images/coral/coral10.jpg', legende: 'حفل عيد الاستقلال' },
      { url: './images/coral/coral11.jpg', legende: 'حفل عيد الاستقلال' },
    ],
    videos: [
     /* { titre: 'حفل عيد الاستقلال — عرض الكورال', duree: '8:45', emoji: '🎵', bg: 'linear-gradient(135deg,#6c3483,#8e44ad)' },
      { titre: 'تدريبات الكورال — كواليس', duree: '3:20', emoji: '🎤', bg: 'linear-gradient(135deg,#8e44ad,#9b59b6)' },
    */]
  },

  /* ─────────────────────────────────────────
     3. نادي المسرح
     ───────────────────────────────────────── */
  masrah: {
    id: 'masrah',
    nom: 'نادي المسرح',
    emoji: '🎭',
    couleur: '#1a4d8f',
    couleur2: '#0d2a5e',
    photo_url: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=700&q=80',
    description: 'يُنمّي مهارات التعبير الجسدي والصوتي والثقة بالنفس من خلال تجسيد الأعمال المسرحية وتقديمها على خشبة المسرح أمام الجمهور.',
    responsable: 'إيمان سالم',
    membres: 30,
    annee: '2022',
    categorie: 'نادي ثقافي',
    evenements: [
     /* {
        emoji: '🎭',
        type: 'عرض مسرحي',
        date: 'أبريل 2025',
        titre: 'مسرحية "حكاية من التراث"',
        description: 'عرض مسرحي استوحى قصته من التراث التونسي، قُدِّم أمام جمهور من الأولياء والأساتذة وحظي بتصفيق حار.'
      },
      {
        emoji: '🥇',
        type: 'مهرجان',
        date: 'مارس 2025',
        titre: 'المهرجان الجهوي للمسرح المدرسي',
        description: 'مثّل النادي المدرسة في المهرجان الجهوي وحصل على جائزة أفضل إخراج في فئة المرحلة الابتدائية.'
      },
      {
        emoji: '🎤',
        type: 'ورشة',
        date: 'أسبوعي',
        titre: 'ورشة الارتجال والتمثيل',
        description: 'جلسات تدريبية أسبوعية على تقنيات الارتجال، الإلقاء، والحركة على الخشبة المسرحية.'
      }
   */ ],
    photos: [
      { url: './images/masrah/masrah1.jpg', legende: ' ' },
      { url: './images/masrah/masrah2.jpg', legende: ' ' },
      { url: './images/masrah/masrah3.jpg', legende: ' ' },
      { url: './images/masrah/masrah4.jpg', legende: ' ' },
      { url: './images/masrah/masrah5.jpg', legende: ' ' },
      { url: './images/masrah/masrah6.jpg', legende: ' ' },
      { url: './images/masrah/masrah7.jpg', legende: ' ' },
      { url: './images/masrah/masrah8.jpg', legende: ' ' },
      { url: './images/masrah/masrah9.jpg', legende: ' ' },
      { url: './images/masrah/masrah10.jpg', legende: ' ' },
      { url: './images/masrah/masrah11.jpg', legende: ' ' },
    ],
    videos: [
     /*{ titre: 'مسرحية "حكاية من التراث" — كاملة', duree: '22:10', emoji: '🎭', bg: 'linear-gradient(135deg,#0d2a5e,#1a4d8f)' },
      { titre: 'كواليس التحضير للعرض', duree: '5:40', emoji: '📹', bg: 'linear-gradient(135deg,#1a4d8f,#2563c4)' },
   */ ]
  },

  /* ─────────────────────────────────────────
     4. نادي الروبوتيك
     ───────────────────────────────────────── */
  robotik: {
    id: 'robotik',
    nom: 'نادي الروبوتيك',
    emoji: '🤖',
    couleur: '#16a085',
    couleur2: '#0e6655',
    photo_url: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=700&q=80',
    description: 'يُعرّف التلاميذ بعالم الروبوتيكا والبرمجة من خلال تصميم وتركيب الروبوتات البسيطة واختبارها في تحديات وبطولات.',
    responsable: 'خليل الزناتي',
    membres: 20,
    annee: '2022',
    categorie: 'نادي ثقافي',
    evenements: [
     /* {
        emoji: '🤖',
        type: 'بطولة',
        date: 'فيفري 2025',
        titre: 'بطولة الروبوتيك الجهوية',
        description: 'شارك النادي في البطولة الجهوية للروبوتيك وبرمج روبوتاً قادراً على اجتياز حلبة العقبات بنجاح.'
      },
      {
        emoji: '💡',
        type: 'مسابقة',
        date: 'مارس 2025',
        titre: 'مسابقة Scratch — البرمجة الإبداعية',
        description: 'صمّم تلاميذ النادي ألعاباً تعليمية باستخدام Scratch وعرضوها على زملائهم في يوم مفتوح.'
      },
      {
        emoji: '🌍',
        type: 'زيارة',
        date: 'أبريل 2025',
        titre: 'زيارة مركز التكنولوجيا',
        description: 'رحلة إلى مركز تقني حيث اكتشف التلاميذ عالم الذكاء الاصطناعي والروبوتيكا الحديثة.'
      }
    */],
    photos: [
      { url: './images/robotic/robotic1.jpg', legende: 'تركيب الروبوت' },
      { url: './images/robotic/robotic2.jpg', legende: 'روبوت النادي' },
      { url: './images/robotic/robotic3.jpg', legende: 'برمجة وتقنية' },
      { url: './images/robotic/robotic4.jpg', legende: 'البطولة الجهوية' },
    ],
    videos: [
   /*   { titre: 'روبوتنا في البطولة الجهوية', duree: '3:55', emoji: '🤖', bg: 'linear-gradient(135deg,#0e6655,#16a085)' },
      { titre: 'ورشة البرمجة مع Scratch', duree: '4:20', emoji: '💻', bg: 'linear-gradient(135deg,#16a085,#1abc9c)' },
    */]
  },

  /* ─────────────────────────────────────────
     5. نادي المطالعة
     ───────────────────────────────────────── */
  mutalaah: {
    id: 'mutalaah',
    nom: 'نادي المطالعة',
    emoji: '📚',
    couleur: '#27ae60',
    couleur2: '#1e8449',
    photo_url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=700&q=80',
    description: 'يُشجّع على القراءة وحبّ الكتاب من خلال مناقشة الكتب، تنظيم قراءات مشتركة، وزيارة المكتبات لتكوين علاقة متينة مع المعرفة.',
    responsable: 'ليلى الأحمر',
    membres: 30,
    annee: '2022',
    categorie: 'نادي ثقافي',
    evenements: [
    /*  {
        emoji: '📖',
        type: 'نقاش',
        date: 'شهري',
        titre: 'نادي القراء — نقاش الكتب',
        description: 'لقاء شهري يناقش فيه الأعضاء كتاباً مختاراً مسبقاً، مع تبادل الآراء وتقديم ملخصات.'
      },
      {
        emoji: '🏫',
        type: 'زيارة',
        date: 'فيفري 2025',
        titre: 'زيارة المكتبة الوطنية',
        description: 'رحلة تربوية إلى المكتبة الوطنية اكتشف فيها التلاميذ ثروة الكتب والمخطوطات التونسية.'
      },
      {
        emoji: '✍️',
        type: 'مسابقة',
        date: 'أبريل 2025',
        titre: 'مسابقة الملخص الإبداعي',
        description: 'تنافس أعضاء النادي في كتابة أجمل ملخص لكتاب اختاروه وقدّمت النتائج في حفل توزيع جوائز.'
      }
    */],
    photos: [
      { url: 'images/lecture/lecture1.jpg', legende: ' ' },
      { url: 'images/lecture/lecture2.jpg', legende: ' ' },
      { url: 'images/lecture/lecture3.jpg', legende: ' ' },
    ],
    videos: [
     // { titre: 'زيارة المكتبة الوطنية', duree: '5:00', emoji: '📚', bg: 'linear-gradient(135deg,#1e8449,#27ae60)' },
    ]
  },

  /* ─────────────────────────────────────────
     6. نادي اليقظة الديمقراطية
     ───────────────────────────────────────── */
  yaqadha: {
    id: 'yaqadha',
    nom: 'نادي اليقظة الديمقراطية',
    emoji: '🗳️',
    couleur: '#e8a020',
    couleur2: '#d49018',
    photo_url: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=700&q=80',
    description: 'يُربّي التلاميذ على قيم المواطنة والمشاركة الديمقراطية والوعي بالحقوق والواجبات المدنية من خلال نقاشات ومحاكاة برلمانية.',
    responsable: 'وداد عمري',
    membres: "",
    annee: '2025',
    categorie: 'نادي تطوعي',
    evenements: [
     /* {
        emoji: '🗳️',
        type: 'محاكاة',
        date: 'مارس 2025',
        titre: 'محاكاة الانتخابات المدرسية',
        description: 'نظّم النادي انتخابات مدرسية محاكاة لتعليم التلاميذ آليات التصويت والترشح وقبول النتائج.'
      },
      {
        emoji: '🇹🇳',
        type: 'احتفالية',
        date: 'مارس 2025',
        titre: 'الاحتفال بيوم المرأة',
        description: 'نظّم النادي احتفالية بيوم المرأة التونسية شملت عروضاً تحسيسية حول المساواة وحقوق المرأة.'
      }
   */ ],
    photos: [
      { url: './images/yakadha/yakadha1.jpg', legende: 'محاكاة انتخابية' },
      { url: './images/yakadha/yakadha2.jpg', legende: 'ورشة المواطنة' },
      { url: './images/yakadha/yakadha3.jpg', legende: 'نقاش ديمقراطي' },
      { url: './images/yakadha/yakadha4.jpg', legende: 'نقاش ديمقراطي' },
    ],
    videos: [
      //{ titre: 'الانتخابات المدرسية المحاكاة', duree: '6:15', emoji: '🗳️', bg: 'linear-gradient(135deg,#d49018,#e8a020)' },
    ]
  },

  /* ─────────────────────────────────────────
     7. نادي أفلاطون
     ───────────────────────────────────────── */
  aflaton: {
    id: 'aflaton',
    nom: 'نادي أفلاطون',
    emoji: '🧠',
    couleur: '#2563c4',
    couleur2: '#1a4d8f',
    photo_url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=700&q=80',
    description: 'نادٍ فلسفي يُنمّي التفكير النقدي والحوار البنّاء لدى التلاميذ من خلال النقاشات الفلسفية التفاعلية ومقاربة الأسئلة الكبرى بعقول نيّرة.',
    responsable: 'شيماء بن سليمان',
    membres: 20,
    annee: '2026',
    categorie: 'نادي تطوعي',
    evenements: [
     /* {
        emoji: '💭',
        type: 'نقاش',
        date: 'أسبوعي',
        titre: 'جلسات الفلسفة للأطفال',
        description: 'نقاشات أسبوعية حول أسئلة كبرى مثل: ما العدالة؟ ما الصداقة؟ ما السعادة؟ بأسلوب مناسب للتلاميذ.'
      },
      {
        emoji: '🏆',
        type: 'مسابقة',
        date: 'أبريل 2025',
        titre: 'مسابقة الحجاج والتفكير النقدي',
        description: 'تنافس أعضاء النادي في تقديم أفضل حجة مدعومة بالأدلة حول قضية اجتماعية مطروحة.'
      }
    */],
    photos: [
     /* { url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400&q=75', legende: 'جلسة فلسفية' },
      { url: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=75', legende: 'نقاش الأفكار' },
      { url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=75', legende: 'فلسفة الأطفال' },
    */],
    videos: [
    //  { titre: 'جلسة أفلاطون — ما العدالة؟', duree: '7:30', emoji: '🧠', bg: 'linear-gradient(135deg,#1a4d8f,#2563c4)' },
    ]
  },

  /* ─────────────────────────────────────────
     8. نادي البصمة البيئية
     ───────────────────────────────────────── */
  bii2a: {
    id: 'bii2a',
    nom: 'نادي البصمة البيئية',
    emoji: '🌿',
    couleur: '#1e8449',
    couleur2: '#196f3d',
    photo_url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=700&q=80',
    description: 'يُعزّز الوعي البيئي من خلال أنشطة التشجير وإعادة التدوير وتقليل النفايات، ويُعلّم التلاميذ كيف يقلّلون بصمتهم الكربونية.',
    responsable: 'مريم عامر',
    membres: 20,
    annee: '2025',
    categorie: 'نادي تطوعي',
    evenements: [
     /* {
        emoji: '🌳',
        type: 'حملة',
        date: 'مارس 2025',
        titre: 'حملة التشجير — 50 شجرة',
        description: 'زرع النادي 50 شجرة في ساحة المدرسة والحديقة المجاورة بمناسبة اليوم العالمي للبيئة.'
      },
      {
        emoji: '♻️',
        type: 'ورشة',
        date: 'يناير 2025',
        titre: 'ورشة إعادة التدوير الإبداعي',
        description: 'صنع التلاميذ أدوات مدرسية وحلياً من مواد معاد تدويرها وعرضوها في سوق صغيرة داخل المدرسة.'
      },
      {
        emoji: '🏆',
        type: 'جائزة',
        date: 'يونيو 2025',
        titre: 'جائزة أفضل نادٍ بيئي الجهوية',
        description: 'حصل النادي على جائزة أفضل نادٍ بيئي على مستوى ولاية القيروان تقديراً لجهوده المتواصلة.'
      }
   */ ],
    photos: [
     /* { url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&q=75', legende: 'حملة التشجير' },
      { url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&q=75', legende: 'إعادة التدوير' },
      { url: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400&q=75', legende: 'الحديقة المدرسية' },
      { url: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=400&q=75', legende: 'جائزة البيئة' },
      { url: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=400&q=75', legende: 'تطوع بيئي' },
    */],
    videos: [
    /*  { titre: 'حملة التشجير — 50 شجرة', duree: '3:30', emoji: '🌿', bg: 'linear-gradient(135deg,#196f3d,#1e8449)' },
      { titre: 'تسلّم جائزة أفضل نادٍ بيئي', duree: '2:15', emoji: '🏆', bg: 'linear-gradient(135deg,#1e8449,#27ae60)' },
    */]
  },

  /* ─────────────────────────────────────────
     9. الإذاعة المدرسية
     ───────────────────────────────────────── */
  idhaa3a: {
    id: 'idhaa3a',
    nom: 'الإذاعة المدرسية',
    emoji: '📻',
    couleur: '#922b21',
    couleur2: '#7b241c',
    photo_url: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=700&q=80',
    description: 'تُدير الإذاعة الصباحية للمدرسة وتُعدّ البرامج والنشرات الإخبارية والفقرات التثقيفية اليومية، مع تنمية مهارات الإلقاء والتواصل لدى التلاميذ.',
    responsable: 'شيماء بن سليمان / ناهد الشرودي / أميرة حمودة',
    membres: "",
    annee: '2021',
    categorie: 'إذاعة مدرسية',
    evenements: [
     /* {
        emoji: '📻',
        type: 'يومي',
        date: 'يومياً — صباح كل يوم',
        titre: 'الإذاعة الصباحية اليومية',
        description: 'برنامج صباحي يومي يشمل: تلاوة قرآنية، نشيد وطني، نشرة أخبار المدرسة، وفقرة تثقيفية.'
      },
      {
        emoji: '🇹🇳',
        type: 'خاص',
        date: 'مارس 2025',
        titre: 'بث خاص — عيد الاستقلال',
        description: 'بث إذاعي استثنائي بمناسبة عيد الاستقلال تضمّن برنامجاً وطنياً متكاملاً وشهادات تلاميذ.'
      },
      {
        emoji: '🎙️',
        type: 'ورشة',
        date: 'يناير 2025',
        titre: 'ورشة تقنيات الإذاعة',
        description: 'تدريب عملي على تقنيات الإلقاء، ضبط الصوت، إعداد النصوص الإذاعية وإدارة البث المباشر.'
      }
  */  ],
    photos: [
     /* { url: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&q=75', legende: 'ركن الإذاعة' },
      { url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&q=75', legende: 'بث مباشر' },
      { url: 'https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?w=400&q=75', legende: 'إعداد البرامج' },
      { url: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&q=75', legende: 'تقنيات الصوت' },
    */],
    videos: [
    /*  { titre: 'الإذاعة الصباحية — عيد الاستقلال', duree: '12:00', emoji: '📻', bg: 'linear-gradient(135deg,#7b241c,#922b21)' },
      { titre: 'كواليس الإذاعة المدرسية', duree: '4:45', emoji: '🎙️', bg: 'linear-gradient(135deg,#922b21,#c0392b)' },
    */]
  },

};

/* ===== RENDER CLUBS ===== */
function renderClubs() {
  const grid = document.getElementById('clubs-grid');
  if (!grid) return;

  grid.innerHTML = Object.values(clubsData).map(c => `
    <div class="activity-card club-card" onclick="openClubModal('${c.id}')" style="cursor:pointer;">
      <div class="club-img-hover activity-img" style="background:linear-gradient(135deg,${c.couleur},${c.couleur2});padding:0;overflow:hidden;position:relative;height:150px;">
        ${c.photo_url ? `<img src="${c.photo_url}" alt="${c.nom}" loading="lazy"
          style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;transition:transform .4s;"
          onerror="this.style.display='none'">` : ''}
        <div style="position:absolute;inset:0;background:rgba(0,0,0,.38);display:flex;align-items:center;justify-content:center;font-size:3rem;z-index:1;">${c.emoji}</div>
        <div class="club-hover-overlay" style="z-index:2;">
          <span class="club-hover-text">اضغط للتفاصيل</span>
        </div>
      </div>
      <div class="activity-body">
        <div class="club-meta">
          <span class="club-badge">${c.categorie}</span>
          <span class="club-badge-year">منذ ${c.annee}</span>
        </div>
        <h3>${c.nom}</h3>
        <p>${c.description.substring(0, 80)}...</p>
        <div class="club-stats-row">
          <span>📅 ${c.evenements.length} أحداث</span>
          <span>📸 ${c.photos.length} صور</span>
          <span>🎬 ${c.videos.length} فيديو</span>
        </div>
        <button class="club-open-btn" onclick="openClubModal('${c.id}')">
          اكتشف النادي ←
        </button>
      </div>
    </div>`
  ).join('');
}

/* ===== MODAL ===== */
function openClubModal(clubKey) {
  const club = clubsData[clubKey];
  if (!club) return;

  const existing = document.getElementById('club-modal');
  if (existing) existing.remove();

  // Photo responsable
  const respNames = club.responsable.split('/').map(s => s.trim());
  const respPhotosHTML = respNames.map(name => {
    const photoUrl = RESP_PHOTOS[name];
    return `<div style="display:flex;align-items:center;gap:8px;margin-top:6px;">
      ${photoUrl
        ? `<img src="${photoUrl}" alt="${name}" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:2px solid rgba(255,255,255,.4);" onerror="this.style.display='none'">`
        : `<div style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:1rem;">👩‍🏫</div>`}
      <span style="font-size:.82rem;opacity:.9;">${name}</span>
    </div>`;
  }).join('');

  const modal = document.createElement('div');
  modal.id = 'club-modal';
  modal.className = 'club-modal-overlay';
  modal.innerHTML = `
    <div class="club-modal-box" role="dialog" aria-modal="true">

      <!-- HEADER avec photo club -->
      <div class="club-modal-header" style="background:linear-gradient(135deg,${club.couleur},${club.couleur2});position:relative;overflow:hidden;">
        ${club.photo_url ? `<img src="${club.photo_url}" alt="${club.nom}"
          style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.25;"
          onerror="this.style.display='none'">` : ''}
        <div class="club-modal-header-content" style="position:relative;z-index:1;">
          <div class="club-modal-emoji" style="font-size:3.5rem;">${club.emoji}</div>
          <div>
            <h2 class="club-modal-title">${club.nom}</h2>
            <div style="margin-top:4px;">
              ${respPhotosHTML}
            </div>
            <div class="club-modal-pills" style="margin-top:8px;">
              <span class="pill">👥 ${club.membres} عضو</span>
              <span class="pill">🗓 منذ ${club.annee}</span>
              <span class="pill">📅 ${club.evenements.length} أحداث</span>
              <span class="pill">📸 ${club.photos.length} صور</span>
            </div>
          </div>
        </div>
        <button class="club-modal-close" onclick="closeClubModal()">✕</button>
      </div>

      <!-- TABS -->
      <div class="club-modal-tabs">
        <button class="tab-btn active" onclick="switchTab(this,'tab-events')">📅 الأحداث</button>
        <button class="tab-btn" onclick="switchTab(this,'tab-photos')">📸 الصور</button>
        <button class="tab-btn" onclick="switchTab(this,'tab-videos')">🎬 الفيديوهات</button>
        <button class="tab-btn" onclick="switchTab(this,'tab-about')">ℹ️ عن النادي</button>
      </div>

      <!-- BODY -->
      <div class="club-modal-body">

        <!-- EVENTS -->
        <div id="tab-events" class="tab-content active">
          ${club.evenements.length ? `
          <div class="events-list">
            ${club.evenements.map((ev, i) => `
              <div class="event-card" style="animation-delay:${i*0.08}s">
                <div class="event-icon" style="background:linear-gradient(135deg,${club.couleur},${club.couleur2})">${ev.emoji}</div>
                <div class="event-body">
                  <div class="event-top">
                    <span class="event-type">${ev.type}</span>
                    <span class="event-date">📅 ${ev.date}</span>
                  </div>
                  <h4>${ev.titre}</h4>
                  <p>${ev.description}</p>
                </div>
              </div>`).join('')}
          </div>` : `<div style="text-align:center;padding:3rem;color:var(--text-light);">
            <div style="font-size:3rem;margin-bottom:1rem;">📅</div>
            <p>لا توجد أحداث مسجّلة بعد — ستُضاف قريباً</p></div>`}
        </div>

        <!-- PHOTOS -->
        <div id="tab-photos" class="tab-content">
          ${club.photos.length ? `
          <div class="photos-grid">
            ${club.photos.map((ph, i) => `
              <div class="photo-item" style="animation-delay:${i*0.07}s;padding:0;overflow:hidden;background:#1a3a6a;"
                onclick="openImgLightbox('${ph.url}','${ph.legende}')">
                <img src="${ph.url}" alt="${ph.legende}" loading="lazy"
                  style="width:100%;height:100%;object-fit:cover;transition:transform .3s;"
                  onmouseover="this.style.transform='scale(1.06)'"
                  onmouseout="this.style.transform='scale(1)'"
                  onerror="this.style.display='none'">
                <div class="photo-overlay"><span>${ph.legende}</span><span class="photo-zoom">🔍</span></div>
              </div>`).join('')}
          </div>` : `<div style="text-align:center;padding:3rem;color:var(--text-light);">
            <div style="font-size:3rem;margin-bottom:1rem;">📸</div>
            <p>لا توجد صور بعد — ستُضاف من قِبَل المسؤول</p></div>`}
        </div>

        <!-- VIDEOS -->
<div id="tab-videos" class="tab-content">
  ${club.videos.length ? `
  <div class="videos-list">
    ${club.videos.map((vid, i) => `
      <div class="video-card" style="animation-delay:${i*0.1}s">
        
        ${vid.src.includes("youtube.com") || vid.src.includes("youtu.be") ? `
  <iframe width="100%" height="250"
    src="https://www.youtube.com/embed/${getYoutubeId(vid.src)}"
    frameborder="0"
    allowfullscreen
    style="border-radius:12px;">
  </iframe>
` : `
  <video width="100%" controls style="border-radius:12px;">
    <source src="${vid.src}" type="video/mp4">
  </video>
`}

        <div class="video-info">
          <h4>${vid.titre}</h4>
        </div>

      </div>`).join('')}
  </div>` : `<div style="text-align:center;padding:3rem;color:var(--text-light);">
    <div style="font-size:3rem;margin-bottom:1rem;">🎬</div>
    <p>لا توجد فيديوهات بعد</p></div>`}
</div>

        <!-- ABOUT -->
        <div id="tab-about" class="tab-content">
          <div class="about-club-grid">
            <div class="about-club-desc">
              <h3>عن ${club.nom}</h3>
              <p>${club.description}</p>
              ${club.photo_url ? `<img src="${club.photo_url}" alt="${club.nom}"
                style="width:100%;border-radius:14px;margin-top:1rem;max-height:200px;object-fit:cover;"
                loading="lazy" onerror="this.style.display='none'">` : ''}
              <div class="about-club-stats">
                <div class="about-stat">
                  <div class="about-stat-num" style="color:${club.couleur}">${club.membres}</div>
                  <div class="about-stat-lbl">عضو نشيط</div>
                </div>
                <div class="about-stat">
                  <div class="about-stat-num" style="color:${club.couleur}">${club.evenements.length}</div>
                  <div class="about-stat-lbl">حدث منظَّم</div>
                </div>
                <div class="about-stat">
                  <div class="about-stat-num" style="color:${club.couleur}">${club.photos.length}</div>
                  <div class="about-stat-lbl">صورة</div>
                </div>
                <div class="about-stat">
                  <div class="about-stat-num" style="color:${club.couleur}">${club.videos.length}</div>
                  <div class="about-stat-lbl">فيديو</div>
                </div>
              </div>
            </div>
            <div class="about-club-info">
              <div class="info-row"><span>📅 تأسيس النادي</span><strong>${club.annee}</strong></div>
              <div class="info-row"><span>👥 عدد الأعضاء</span><strong>${club.membres} تلميذ</strong></div>
              <div class="info-row"><span>🏷 الفئة</span><strong>${club.categorie}</strong></div>
              <div class="info-row"><span>📌 الحالة</span><strong style="color:#27ae60">● نشيط</strong></div>
              <div style="margin-top:1rem;">
                <p style="font-size:.78rem;color:var(--text-light);font-weight:700;margin-bottom:.8rem;">👩‍🏫 المسؤول/ون</p>
                ${respNames.map(name => {
                  const photoUrl = RESP_PHOTOS[name];
                  return `<div style="display:flex;align-items:center;gap:10px;margin-bottom:.6rem;background:white;border-radius:10px;padding:.6rem;">
                    ${photoUrl ? `<img src="${photoUrl}" alt="${name}" style="width:40px;height:40px;border-radius:50%;object-fit:cover;" onerror="this.style.display='none'">` : '<div style="width:40px;height:40px;border-radius:50%;background:var(--soft-bg);display:flex;align-items:center;justify-content:center;font-size:1.2rem;">👩‍🏫</div>'}
                    <strong style="font-size:.88rem;">${name}</strong>
                  </div>`;
                }).join('')}
              </div>
              <div class="join-box" style="margin-top:.8rem;">
                <p>هل تريد الانضمام إلى النادي؟</p>
                <button class="join-btn" style="background:linear-gradient(135deg,${club.couleur},${club.couleur2})"
                  onclick="showToast('✅ تم تسجيل طلب الانضمام إلى ${club.nom}!')">
                  انضم الآن
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>`;

  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => modal.classList.add('open'));
  modal.addEventListener('click', e => { if (e.target === modal) closeClubModal(); });
}

function closeClubModal() {
  const modal = document.getElementById('club-modal');
  if (!modal) return;
  modal.classList.remove('open');
  setTimeout(() => { modal.remove(); document.body.style.overflow = ''; }, 350);
}

function switchTab(btn, tabId) {
  btn.closest('.club-modal-box').querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.closest('.club-modal-box').querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const target = document.getElementById(tabId);
  if (target) {
    target.classList.add('active');
    target.querySelectorAll('[style*="animation-delay"]').forEach(el => {
      el.style.animation = 'none'; el.offsetHeight; el.style.animation = '';
    });
  }
}

function openImgLightbox(url, legende) {
  const lb = document.createElement('div');
  lb.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;animation:fadeIn .2s ease;';
  const img = document.createElement('img');
  img.src = url; img.alt = legende;
  img.style.cssText = 'max-width:90vw;max-height:80vh;border-radius:14px;object-fit:contain;box-shadow:0 20px 60px rgba(0,0,0,.5);';
  const cap = document.createElement('p');
  cap.textContent = legende;
  cap.style.cssText = "color:rgba(255,255,255,.85);font-family:'Tajawal',sans-serif;font-size:1rem;";
  const btn = document.createElement('button');
  btn.textContent = '✕';
  btn.style.cssText = 'position:absolute;top:1.5rem;right:1.5rem;background:none;border:none;color:white;font-size:2rem;cursor:pointer;';
  btn.onclick = () => lb.remove();
  lb.appendChild(btn); lb.appendChild(img); lb.appendChild(cap);
  lb.onclick = e => { if (e.target === lb) lb.remove(); };
  document.body.appendChild(lb);
}

function playVideo(titre) { showToast('▶️ ' + titre); }

function getYoutubeId(url) {
  const regExp = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/;
  const match = url.match(regExp);
  return match ? match[1] : "";
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeClubModal(); });
document.addEventListener('DOMContentLoaded', renderClubs);
