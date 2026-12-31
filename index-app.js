/* ===== ПОДЕСУВАЊА / SETTINGS ===== */
const CH = {
  whatsapp: "38972686006",
  viber: "38972686006",
  instagram: "formify3dprint"
}; // телефонот е во меѓународен формат без +.
const STORYBOOK_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzTLaeNBS4lX6F6PSmyOjmYc8JGWojNFdC_1h1J4S4ZT87ZUghQudN2PahNOuUV3FIm/exec";
const STORYBOOK_DRIVE_FOLDER_ID = "1wr7l67BMxepS7j1_vub6O30Q8bng_opo";
const GTM_CONTAINER_ID = "GTM-P6RP5ZH5";
const ANALYTICS_CONSENT_KEY = "formify3d-analytics-consent-v1";
const LANGS = ["mk", "en", "sq"];
/* ===== ПРЕВОДИ / TRANSLATIONS ===== */
const T = {
  mk: {
    title: "3D печатење и персонализирани подароци | Formify 3D",
    desc: "3D печатење во Македонија, персонализирани сликовници, аудиокниги, анимации и подароци. Изработка по нарачка и достава низ Македонија.",
    navGuide: "Услуги",
    nav2: "Категории",
    nav3: "Каталог",
    navHome: "Почетна",
    navStoryStudio: "Story Studio",
    navReviews: "Рецензии",
    consentTitle: "Вашата приватност ни е важна 🍪",
    consentIntro: "Formify 3D користи колачиња за да обезбеди правилно функционирање на веб-сајтот, да го подобри вашето корисничко искуство и да разбере како посетителите ја користат нашата страница. Со ваша согласност, користиме аналитички колачиња (Google Analytics) за да ги анализираме посетите и да ги подобриме нашите производи и услуги.",
    consentChoiceIntro: "Можете да изберете кои колачиња ќе ги дозволите. Повеќе информации ќе најдете во нашата",
    consentPolicyLink: "Политика за колачиња",
    consentAccept: "Прифати ги сите",
    consentReject: "Одбиј ги необавезните",
    consentSettings: "Поставки",
    consentFooterSettings: "Поставки за колачиња",
    consentCustomizeTitle: "Прилагоди ги поставките",
    consentNecessary: "Неопходни",
    consentNecessaryDescription: "Потребни за основно функционирање на веб-сајтот.",
    consentAlwaysActive: "Секогаш активни",
    consentAnalytics: "Аналитички",
    consentAnalyticsDescription: "Ни помагаат да разбереме како посетителите го користат сајтот преку Google Analytics.",
    consentToggle: "Вклучи/исклучи",
    consentToggleAria: "Вклучи аналитички колачиња",
    consentSave: "Зачувај ги поставките",
    consentCancel: "Назад",
    consentError: "Изборот не можеше да се зачува. Аналитиката останува исклучена додека не успее да се зачува согласноста.",
    reviewQuickLink: "· Види рецензии",
    order: "Нарачај",
    fab: "💬 Нарачај",
    heroEye: "3D печатење · Сликовници · Анимации · Македонија",
    h1: "Персонализирани 3D подароци и сликовници",
    hp: "Избери производ или услуга и прати ни порака — ние го создаваме и го испраќаме до тебе.",
    browse: "Производи",
    hero3DProducts: "3D производи",
    heroStorybooks: "Сликовници",
    birthdayCatalog: "Преземи роденденски каталог",
    heroTagA1: "Bambu Lab A1 - 4 бои истовремено",
    heroTagPla: "Еколошки PLA материјали",
    guideCta: "Услуги",
    guideEye: "Услуги",
    guideOpenImage: "Отвори слика {n}",
    guidePrev: "Претходна слика",
    guideNext: "Следна слика",
    guideStep: "Слика",
    guideOf: "од",
    t1: "Персонализација",
    t2: "Испорака низ Македонија",
    t3: "Нарачка за 1 минута",
    storybookLaunch: "НОВО НА FORMIFY 3D · ПЕРСОНАЛИЗИРАНИ СЛИКОВНИЦИ",
    storybookPageTitle: "Персонализирани сликовници и анимации | Formify 3D",
    storybookPageDesc: "Персонализирани сликовници со детето како главен лик, македонски аудиокниги и анимации. 3D винил фигури и уникатни персонализирани подароци од Formify 3D.",
    storybookPackagesTitle: "Пакети и цени",
    storybookPackageBookTitle: "Персонализирана сликовница",
    storybookPackageBookText: "Печатена книга со тврд повез и приказна со детето како лик.",
    storybookPackageBookPrice: "1.000 ден.",
    storybookPackageAudioTitle: "Сликовница + аудиокнига",
    storybookPackageAudioText: "Печатена книга со професионална аудио-нарација на македонски.",
    storybookPackageAudioPrice: "1.500 ден.",
    storybookPackageVideoTitle: "Сликовница + аудио + видео",
    storybookPackageVideoText: "Книга, македонска аудио-нарација и анимиран филм од 1–2 минути.",
    storybookPackageVideoPrice: "2.000 ден.",
    storybookPackageDigitalTitle: "Само кратко видео",
    storybookPackageDigitalText: "Анимиран филм од 1–2 минути, испорачан дигитално.",
    storybookPackageDigitalPrice: "1.000 ден.",
    storybookPackageVinylTitle: "Vinyl фигура (3D печат)",
    storybookPackageVinylText: "Персонализирана 3D фигура и одличен роденденски подарок.",
    storybookPackageVinylPrice: "600 ден.",
    storybookDeliveryNote: "Доставата за физичките пакети се наплаќа дополнително; видео-пакетот се испорачува дигитално.",
    storybookFormEyebrow: "Нарачај персонализирана сликовница",
    storybookFormTitle: "Создајте магична приказна",
    storybookFormIntro: "Пополнете ги податоците и ќе го пресметаме првиот резултат за вас.",
    storybookRequired: "(задолжително)",
    storybookFormPackage: "Избери пакет",
    storybookOptionBook: "Сликовница",
    storybookOptionAudio: "Сликовница + Аудиокнига",
    storybookOptionVideo: "Сликовница + Аудио + Видео",
    storybookOptionDigital: "Само видео / цртан филм",
    storybookOptionVinyl: "Винил фигура (3D печат)",
    storybookFormChild: "Информации за детето",
    storybookChildName: "Име на детето",
    storybookChildAge: "Години на детето",
    storybookSelect: "Избери...",
    storybookMainCharacter: "Кој ќе биде главниот лик?",
    storybookCharacterChild: "Само моето дете",
    storybookCharacterSiblings: "Брат и сестра",
    storybookCharacterPet: "Моето дете и миленичето",
    storybookHobbies: "Кои се нивните омилени хобија или активности?",
    storybookFavorite: "Дали имаат омилено животно, играчка или лик?",
    storybookTheme: "Дали има специфична тема или приказна?",
    storybookDedication: "Персонализирана порака / посвета",
    storybookFormAddons: "Додатоци",
    storybookAddonIllustration: "Двострана илустрација",
    storybookAddonCharacter: "Уште еден карактер",
    storybookAddonColoring: "Персонализирана боенка",
    storybookAddonPuzzle: "Персонализирана сложувалка",
    storybookAddonEnvelope: "Персонализирано плико",
    storybookAddonPoster: "А3 ламиниран постер",
    storybookAddonStickers: "Стикери со ликовите — 3 листа",
    storybookFormPhoto: "Фотографија и родителска согласност",
    storybookPhoto: "Прикачи фотографија од детето (JPEG / PNG)",
    storybookPhotoHint: "Препорачана е јасна фотографија без силни филтри.",
    storybookConsent: "Потврдувам дека сум родител или законски старател и имам право да ја доставам фотографијата.",
    storybookFormContact: "Контакт податоци",
    storybookEmail: "Вашиот е-маил за контакт",
    storybookPhone: "Телефонски број за контакт",
    storybookAddress: "Адреса за достава (опционално)",
    storybookEstimate: "Проценета сума:",
    storybookEstimateNote: "Пакет + додатоци. Доставата се пресметува дополнително.",
    storybookSubmit: "Испрати нарачка",
    storybookSubmitting: "Се испраќа...",
    storybookSubmitSuccess: "Нарачката е испратена успешно. Ќе ве контактираме наскоро.",
    storybookSubmitError: "Нарачката не беше испратена. Проверете ја врската или обидете се повторно.",
    storybookOrder: "Нарачај сликовница",
    storybookEyebrow: "Персонализирана сликовница",
    storybookTitle: "Трансформирајте ги соништата на вашето дете во персонализирана сликовница",
    storybookText: "Една фотографија. Една цела приказна. Спомен што не бледнее. 💛📖\n\nОд печатена сликовница со тврд повез, преку македонска аудио-нарација и анимиран цртан филм, па сѐ до 3D винил фигура — ти го бираш форматот, ние ја создаваме магијата.",
    storybookStep1Title: "1. Избери пакет",
    storybookStep1Text: "Сликовница, аудио, видео или подарок со фигура.",
    storybookStep2Title: "2. Испрати детали",
    storybookStep2Text: "Испрати име, возраст и фотографија.",
    storybookStep3Title: "3. Потврди нарачка",
    storybookStep3Text: "Ја добиваш доставата со плаќање при прием.",
    storybookProductionEyebrow: "Од идеја до готов подарок",
    storybookProductionTitle: "Како ја создаваме приказната?",
    storybookProductionText: "Погледни како фотографијата станува лик, а потоа дел од персонализирана приказна.",
    storybookVisual1Title: "Од фотографија до книга",
    storybookVisual1Text: "Го претвораме детето во лик и го сместуваме во илустрирана приказна.",
    storybookVisual2Title: "Процес на изработка",
    storybookVisual2Text: "Ја подготвуваме приказната, ликот, илустрациите и готовиот производ.",
    storybookVisual3Title: "Од идеја до нарачка",
    storybookVisual3Text: "Избираш тема и пакет, ни ги испраќаш потребните податоци и ја потврдуваш нарачката.",
    storybookFaqEyebrow: "Информации пред нарачка",
    storybookFaqTitle: "Најчесто поставувани прашања",
    storybookFaqPhotoQ: "Како го претвораме детето во главен лик?",
    storybookFaqPhotoA: "Потребни се јасни фотографии без силни филтри — најдобро анфас и профил — според кои се гради конзистентен карактер за целата приказна.",
    storybookFaqDetailsQ: "Кои детали се користат при пишувањето?",
    storybookFaqDetailsA: "Се користат името, возраста, полот, омилените хобија, миленичињата или играчките, темата на авантурата и посветата што сакате да стои во книгата.",
    storybookFaqCharacterQ: "Може ли да има уште некој лик покрај детето?",
    storybookFaqCharacterA: "Да. Може да се додаде брат/сестра, милениче или друг карактер со доплата од +500 денари.",
    storybookFaqPagesQ: "Колку страници има сликовницата?",
    storybookFaqPagesA: "Стандардното издание е 24 страници. Книгата е со двострани илустрации, а по желба може да се изберат и тврди корици како дополнителна опција",
    storybookFaqTimeQ: "Колку време трае изработката и доставата?",
    storybookFaqTimeA: "Рокот зависи од избраниот пакет и евентуалните додатоци, особено ако има аудио-нарација, видео или винил фигура. Точниот термин се потврдува по приемот на нарачката.",
    storybookFaqPriceQ: "Колку чинат пакетите?",
    storybookFaqPriceA: "Сликовницата е 1.000 ден., Сликовница + Аудиокнига е 1.500 ден., Сликовница + Аудио + Видео е 2.000 ден., Само видео / цртан филм е 1.000 ден., а Винил фигурата е 600 ден.",
    storybookFaqDimensionsQ: "Кои се димензиите и што е вклучено во нарачката?",
    storybookFaqDimensionsA: "Форматот и содржината зависат од избраниот пакет.",
    storybookFaqPaymentQ: "Како функционира плаќањето?",
    storybookFaqPaymentA: "Начинот на плаќање се договара при потврда на нарачката — при подигнување или достава.",
    storybookFaqDeliveryQ: "Дали доставата е вклучена во цената?",
    storybookFaqDeliveryA: "Не. Доставата се пресметува дополнително и зависи од локацијата и начинот на испорака.",
    catEye: "Shop by category",
    catH: "Категории",
    allEye: "Full catalog",
    allH: "Сите производи",
    customerReviewsEyebrow: "Искуства од купувачи",
    customerReviewsTitle: "Што велат купувачите",
    customerReviewsSubtitle: "Реални искуства од персонализирани 3D подароци, изработени и испорачани низ Македонија.",
    customerReviewsBadge: "{average} · {count} рецензии",
    customerReviewsLoadError: "Рецензиите не можеа да се освежат. Прикажани се претходно внесените впечатоци.",
    customerReviewRating: "Оценка: {rating} од 5",
    customerReview1Text: "Сликата на светло изгледа многу чисто и детално — подарокот помина одлично, а стигна точно како што се договоривме.",
    customerReview1Product: "Lithophane слика",
    customerReview1Color: "Бела",
    customerReview1Initial: "В",
    customerReview1Name: "Владимир",
    customerReview1Date: "15.12.2026",
    customerReview1City: "Скопје",
    customerReview2Text: "Името излезе прецизно, без груби рабови, и бојата е иста како на сликите. Нарачката преку Viber траеше буквално минута.",
    customerReview2Product: "Персонализирано кутивче за накит",
    customerReview2Color: "Розова",
    customerReview2Initial: "Н",
    customerReview2Name: "Николче",
    customerReview2Date: "05.12.2026",
    customerReview2City: "Битола",
    customerReview3Text: "Приврзоците и таговите со имињата на ќерките излегоа преубави, многу убаво изработени. Од новогодишните елки и ѕвончиња сме презадоволни — сè е толку прецизно, а плус нè изненадивте и со подарок. Фала ви многу!",
    customerReview3Product: "Приврзоци, тагови, елки и ѕвончиња",
    customerReview3Initial: "Д",
    customerReview3Name: "Далибор",
    customerReview3Date: "17.12.2026",
    customerReview3City: "Скопје",
    search: "Пребарај производ...",
    all: "Сите",
    catalogError: "Не можевме да ги вчитаме новите производи од серверот:",
    catalogLoading: "Се вчитуваат производите...",
    footerDesc: "Персонализирани 3D производи и подароци, изработени по нарачка.",
    copy: "© 2026 Formify 3D. Сите права се задржани.",
    lblColor: "Боја",
    lblNote: "Персонализација / детали",
    notePh: "Име, датум, големина...",
    close: "Затвори",
    colors: ["Не е битно", "Црна", "Бела", "Црвена", "Сина", "Розова", "Зелена", "Друга – договор"],
    details: "Детали",
    empty: "Нема производи за ова пребарување.",
    pickH: "Како сакаш да нарачаш?",
    pickSub: "Избери апликација — пораката со производот е веќе подготвена.",
    pickNote: "За Viber и Instagram пораката се копира автоматски — само залепи ја во разговорот.",
    toast: "Пораката е копирана — залепи ја во разговорот.",
    msgGeneral: "Здраво Formify 3D! Сакам да нарачам.",
    msgOrder: "Здраво Formify 3D! Сакам да нарачам: {n}.",
    msgPrice: "\nЦена: {price}",
    msgCode: "\nШифра: {code}.",
    msgLink: "\nЛинк до производот: {link}",
    msgColor: " Боја: {c}.",
    msgNote: " Детали: {d}.",
    msgEnd: " Ве молам потврдете достапност и испорака."
  },
  en: {
    title: "3D printing & personalized gifts | Formify 3D",
    desc: "3D printing in North Macedonia, personalized storybooks, audiobooks, animations and gifts. Made to order and delivered across North Macedonia.",
    navGuide: "Services",
    nav2: "Categories",
    nav3: "Catalog",
    navHome: "Home",
    navStoryStudio: "Story Studio",
    navReviews: "Reviews",
    consentTitle: "Your privacy matters to us 🍪",
    consentIntro: "Formify 3D uses cookies to ensure the website works properly, improve your user experience, and understand how visitors use our site. With your consent, we use analytics cookies (Google Analytics) to analyze visits and improve our products and services.",
    consentChoiceIntro: "You can choose which cookies to allow. Find more information in our",
    consentPolicyLink: "Cookie Policy",
    consentAccept: "Accept all",
    consentReject: "Reject optional",
    consentSettings: "Settings",
    consentFooterSettings: "Cookie settings",
    consentCustomizeTitle: "Customize your settings",
    consentNecessary: "Necessary",
    consentNecessaryDescription: "Required for the website's basic functionality.",
    consentAlwaysActive: "Always active",
    consentAnalytics: "Analytics",
    consentAnalyticsDescription: "Help us understand how visitors use the site through Google Analytics.",
    consentToggle: "Enable/disable",
    consentToggleAria: "Enable analytics cookies",
    consentSave: "Save settings",
    consentCancel: "Back",
    consentError: "Your choice could not be saved. Analytics remains off until your consent can be saved.",
    reviewQuickLink: "· Read reviews",
    order: "Order",
    fab: "💬 Order",
    heroEye: "3D printing · Storybooks · Animation · North Macedonia",
    h1: "Personalized 3D gifts and storybooks",
    hp: "Choose a product or service and send us a message — we create it and ship it to you.",
    browse: "Products",
    hero3DProducts: "3D products",
    heroStorybooks: "Storybooks",
    birthdayCatalog: "Download birthday catalog",
    heroTagA1: "Bambu Lab A1 - 4 colors simultaneously",
    heroTagPla: "Eco-friendly PLA materials",
    guideCta: "Services",
    guideEye: "Services",
    guideOpenImage: "Open image {n}",
    guidePrev: "Previous image",
    guideNext: "Next image",
    guideStep: "Image",
    guideOf: "of",
    t1: "Personalization",
    t2: "Delivery across North Macedonia",
    t3: "Order in 1 minute",
    storybookLaunch: "NEW ON FORMIFY 3D · PERSONALIZED STORYBOOKS",
    storybookPageTitle: "Personalized storybooks & animations | Formify 3D",
    storybookPageDesc: "Personalized storybooks starring your child, Macedonian audiobooks and animations. 3D vinyl figures and unique personalized gifts from Formify 3D.",
    storybookPackagesTitle: "Packages & prices",
    storybookPackageBookTitle: "Personalized storybook",
    storybookPackageBookText: "Printed hardcover book with a story starring your child.",
    storybookPackageBookPrice: "1,000 MKD",
    storybookPackageAudioTitle: "Storybook + audiobook",
    storybookPackageAudioText: "Printed book with professional narration in Macedonian.",
    storybookPackageAudioPrice: "1,500 MKD",
    storybookPackageVideoTitle: "Storybook + audio + video",
    storybookPackageVideoText: "Printed book, Macedonian narration and a 1–2 minute animated film.",
    storybookPackageVideoPrice: "2,000 MKD",
    storybookPackageDigitalTitle: "Short video only",
    storybookPackageDigitalText: "A 1–2 minute animated film, delivered digitally.",
    storybookPackageDigitalPrice: "1,000 MKD",
    storybookPackageVinylTitle: "Vinyl figure (3D printed)",
    storybookPackageVinylText: "A personalized 3D figure and a great birthday gift.",
    storybookPackageVinylPrice: "600 MKD",
    storybookDeliveryNote: "Delivery for physical packages is charged separately; the video-only package is delivered digitally.",
    storybookFormEyebrow: "Order a personalized storybook",
    storybookFormTitle: "Create a magical story",
    storybookFormIntro: "Fill in the details and we will calculate your first estimate.",
    storybookRequired: "(required)",
    storybookFormPackage: "Choose a package",
    storybookOptionBook: "Personalized storybook",
    storybookOptionAudio: "Storybook + Audiobook",
    storybookOptionVideo: "Storybook + Audio + Video",
    storybookOptionDigital: "Video / animated cartoon only",
    storybookOptionVinyl: "Vinyl figure (3D print)",
    storybookFormChild: "Child information",
    storybookChildName: "Child's name",
    storybookChildAge: "Child's age",
    storybookSelect: "Choose...",
    storybookMainCharacter: "Who will be the main character?",
    storybookCharacterChild: "My child only",
    storybookCharacterSiblings: "Brother and sister",
    storybookCharacterPet: "My child and their pet",
    storybookHobbies: "Favorite hobbies or activities",
    storybookFavorite: "Favorite animal, toy or character",
    storybookTheme: "Specific theme or story",
    storybookDedication: "Personal message / dedication",
    storybookFormAddons: "Add-ons",
    storybookAddonIllustration: "Double-sided illustration",
    storybookAddonCharacter: "One additional character",
    storybookAddonColoring: "Personalized coloring book",
    storybookAddonPuzzle: "Personalized puzzle",
    storybookAddonEnvelope: "Personalized envelope",
    storybookAddonPoster: "A3 laminated poster",
    storybookAddonStickers: "Character stickers — 3 sheets",
    storybookFormPhoto: "Photo and parent consent",
    storybookPhoto: "Upload a photo of the child (JPEG / PNG)",
    storybookPhotoHint: "A clear photo without strong filters is recommended.",
    storybookConsent: "I confirm that I am the parent or legal guardian and have the right to provide this photo.",
    storybookFormContact: "Contact details",
    storybookEmail: "Your email",
    storybookPhone: "Phone number",
    storybookAddress: "Delivery address (optional)",
    storybookEstimate: "Estimated total:",
    storybookEstimateNote: "Package + add-ons. Delivery is calculated separately.",
    storybookSubmit: "Send order",
    storybookSubmitting: "Sending...",
    storybookSubmitSuccess: "Your order was sent successfully. We will contact you soon.",
    storybookSubmitError: "The order could not be sent. Please check the connection and try again.",
    storybookOrder: "Order a storybook",
    storybookEyebrow: "Personalized storybook",
    storybookTitle: "Turn your child's dreams into a personalized storybook",
    storybookText: "One photo. One complete story. A memory that never fades. 💛📖\n\nFrom a printed hardcover storybook, through Macedonian audio narration and an animated cartoon, to a 3D vinyl figure — you choose the format, we create the magic.",
    storybookStep1Title: "1. Choose a package",
    storybookStep1Text: "Storybook, audio, video or a figure gift.",
    storybookStep2Title: "2. Send the details",
    storybookStep2Text: "Enter the name, age and photo.",
    storybookStep3Title: "3. Confirm the order",
    storybookStep3Text: "Receive it with payment on delivery.",
    storybookProductionEyebrow: "From idea to finished gift",
    storybookProductionTitle: "How do we create the story?",
    storybookProductionText: "See how a photo becomes a character and then part of a personalized story.",
    storybookVisual1Title: "From photo to book",
    storybookVisual1Text: "We turn your child into a character in an illustrated story.",
    storybookVisual2Title: "How it is made",
    storybookVisual2Text: "We prepare the story, character, illustrations and finished product.",
    storybookVisual3Title: "From idea to order",
    storybookVisual3Text: "Choose a theme and package, send the details and confirm the order.",
    storybookFaqEyebrow: "Before ordering",
    storybookFaqTitle: "Frequently asked questions",
    storybookFaqPhotoQ: "How do you turn the child into the main character?",
    storybookFaqPhotoA: "Clear photos without strong filters are needed, ideally a front and profile view, so we can build a consistent character throughout the story.",
    storybookFaqDetailsQ: "Which details are used when writing?",
    storybookFaqDetailsA: "We use the child's name, age, gender, hobbies, pets or toys, adventure theme and the dedication you want in the book.",
    storybookFaqCharacterQ: "Can another character appear alongside the child?",
    storybookFaqCharacterA: "Yes. You can add a sibling, pet or another character for an additional 500 MKD.",
    storybookFaqPagesQ: "How many pages does the storybook have?",
    storybookFaqPagesA: "The standard edition has 16 pages. Double-sided illustration can be added as an extra.",
    storybookFaqTimeQ: "How long do production and delivery take?",
    storybookFaqTimeA: "The timeline depends on the selected package and add-ons, especially audiobook, video or vinyl figure packages. The exact deadline is confirmed after we receive the order.",
    storybookFaqPriceQ: "How much do the packages cost?",
    storybookFaqPriceA: "The storybook is 1,000 MKD, storybook + audiobook is 1,500 MKD, storybook + audio + video is 2,000 MKD, video-only is 1,000 MKD, and the vinyl figure is 600 MKD.",
    storybookFaqDimensionsQ: "What are the dimensions and what is included?",
    storybookFaqDimensionsA: "The format and contents depend on the selected package.",
    storybookFaqPaymentQ: "How does payment work?",
    storybookFaqPaymentA: "The payment method is agreed when the order is confirmed, at pickup or delivery.",
    storybookFaqDeliveryQ: "Is delivery included in the price?",
    storybookFaqDeliveryA: "No. Delivery is calculated separately based on the location and shipping method.",
    catEye: "Shop by category",
    catH: "Categories",
    allEye: "Full catalog",
    allH: "All products",
    customerReviewsEyebrow: "Customer experiences",
    customerReviewsTitle: "What customers say",
    customerReviewsSubtitle: "Real experiences with personalized 3D gifts, made and delivered across North Macedonia.",
    customerReviewsBadge: "{average} · {count} reviews",
    customerReviewsLoadError: "Reviews could not be refreshed. Previously added reviews are still shown.",
    customerReviewRating: "Rating: {rating} out of 5",
    customerReview1Text: "The image looks crisp and detailed when lit — it made a wonderful gift and arrived exactly as agreed.",
    customerReview1Product: "Lithophane light picture",
    customerReview1Color: "White",
    customerReview1Initial: "V",
    customerReview1Name: "Vladimir",
    customerReview1Date: "15.12.2026",
    customerReview1City: "Skopje",
    customerReview2Text: "The name came out precise, without rough edges, and the color matches the photos. Ordering through Viber literally took a minute.",
    customerReview2Product: "Personalized jewelry box",
    customerReview2Color: "Pink",
    customerReview2Initial: "N",
    customerReview2Name: "Nikolche",
    customerReview2Date: "05.12.2026",
    customerReview2City: "Bitola",
    customerReview3Text: "The keychains and tags with our daughters' names turned out beautiful and were very nicely made. We are delighted with the Christmas trees and bells — everything is so precise, and you even surprised us with a gift. Thank you so much!",
    customerReview3Product: "Name keychains, tags, trees & bells",
    customerReview3Initial: "D",
    customerReview3Name: "Dalibor",
    customerReview3Date: "17.12.2026",
    customerReview3City: "Skopje",
    search: "Search products...",
    all: "All",
    catalogError: "Could not load new products from the server:",
    catalogLoading: "Loading products...",
    footerDesc: "Personalized 3D products and gifts, made to order.",
    copy: "© 2026 Formify 3D. All rights reserved.",
    lblColor: "Color",
    lblNote: "Personalization / details",
    notePh: "Name, date, size...",
    close: "Close",
    colors: ["Any", "Black", "White", "Red", "Blue", "Pink", "Green", "Other – let's talk"],
    details: "Details",
    empty: "No products match your search.",
    pickH: "How would you like to order?",
    pickSub: "Choose an app — the message with your product is already prepared.",
    pickNote: "For Viber and Instagram the message is copied automatically — just paste it into the chat.",
    toast: "Message copied — paste it into the chat.",
    msgGeneral: "Hello Formify 3D! I would like to place an order.",
    msgOrder: "Hello Formify 3D! I would like to order: {n}.",
    msgPrice: "\nPrice: {price}",
    msgCode: "\nProduct code: {code}.",
    msgLink: "\nProduct link: {link}",
    msgColor: " Color: {c}.",
    msgNote: " Details: {d}.",
    msgEnd: " Please confirm availability and delivery."
  },
  sq: {
    title: "Printim 3D dhe dhurata të personalizuara | Formify 3D",
    desc: "Printim 3D në Maqedoninë e Veriut, libra të personalizuar për fëmijë, audiolibra, animacione dhe dhurata. Punime me porosi dhe dërgesë në gjithë vendin.",
    navGuide: "Shërbime",
    nav2: "Kategoritë",
    nav3: "Katalogu",
    navHome: "Kryefaqja",
    navStoryStudio: "Story Studio",
    navReviews: "Vlerësime",
    consentTitle: "Privatësia jote është e rëndësishme për ne 🍪",
    consentIntro: "Formify 3D përdor cookies për të siguruar funksionimin e duhur të faqes, për të përmirësuar përvojën tënde dhe për të kuptuar si e përdorin vizitorët faqen tonë. Me pëlqimin tënd, përdorim cookies analitike (Google Analytics) për të analizuar vizitat dhe për të përmirësuar produktet dhe shërbimet tona.",
    consentChoiceIntro: "Mund të zgjedhësh cilat cookies të lejosh. Më shumë informacion gjen te",
    consentPolicyLink: "Politika e cookies",
    consentAccept: "Prano të gjitha",
    consentReject: "Refuzo opsionalet",
    consentSettings: "Cilësimet",
    consentFooterSettings: "Cilësimet e cookies",
    consentCustomizeTitle: "Personalizo cilësimet",
    consentNecessary: "Të domosdoshme",
    consentNecessaryDescription: "Të nevojshme për funksionimin bazë të faqes.",
    consentAlwaysActive: "Gjithmonë aktive",
    consentAnalytics: "Analitike",
    consentAnalyticsDescription: "Na ndihmojnë të kuptojmë si e përdorin vizitorët faqen përmes Google Analytics.",
    consentToggle: "Aktivizo/çaktivizo",
    consentToggleAria: "Aktivizo cookies analitike",
    consentSave: "Ruaj cilësimet",
    consentCancel: "Kthehu",
    consentError: "Zgjedhja nuk mund të ruhej. Analitika mbetet e çaktivizuar derisa pëlqimi yt të ruhet.",
    reviewQuickLink: "· Shiko vlerësimet",
    order: "Porosit",
    fab: "💬 Porosit",
    heroEye: "Printim 3D · Libra për fëmijë · Animacione · Maqedoni",
    h1: "Dhurata 3D të personalizuara dhe libra për fëmijë",
    hp: "Zgjidh një produkt ose shërbim dhe na dërgo një mesazh — ne e krijojmë dhe e dërgojmë te ti.",
    browse: "Produktet",
    hero3DProducts: "Produkte 3D",
    heroStorybooks: "Libra për fëmijë",
    birthdayCatalog: "Shkarko katalogun e ditëlindjes",
    heroTagA1: "Bambu Lab A1 - 4 ngjyra njëkohësisht",
    heroTagPla: "Materiale ekologjike PLA",
    guideCta: "Shërbime",
    guideEye: "Shërbime",
    guideOpenImage: "Hap imazhin {n}",
    guidePrev: "Imazhi i mëparshëm",
    guideNext: "Imazhi tjetër",
    guideStep: "Imazhi",
    guideOf: "nga",
    t1: "Personalizim",
    t2: "Dërgesë në të gjithë Maqedoninë",
    t3: "Porosi për 1 minutë",
    storybookLaunch: "E RE NË FORMIFY 3D · LIBRA TË PERSONALIZUAR",
    storybookPageTitle: "Libra të personalizuar dhe animacione | Formify 3D",
    storybookPageDesc: "Libra të personalizuar ku fëmija yt është personazhi kryesor, audiolibra në maqedonisht dhe animacione. Figura 3D vinyl dhe dhurata unike të personalizuara nga Formify 3D.",
    storybookPackagesTitle: "Paketat dhe çmimet",
    storybookPackageBookTitle: "Libër i personalizuar",
    storybookPackageBookText: "Libër i shtypur me kopertinë të fortë, ku fëmija është personazhi kryesor.",
    storybookPackageBookPrice: "1.000 MKD",
    storybookPackageAudioTitle: "Libër + audiolibër",
    storybookPackageAudioText: "Libër i shtypur me rrëfim profesional audio në maqedonisht.",
    storybookPackageAudioPrice: "1.500 MKD",
    storybookPackageVideoTitle: "Libër + audio + video",
    storybookPackageVideoText: "Libër i shtypur, rrëfim në maqedonisht dhe film i animuar 1–2 minuta.",
    storybookPackageVideoPrice: "2.000 MKD",
    storybookPackageDigitalTitle: "Vetëm video e shkurtër",
    storybookPackageDigitalText: "Film i animuar 1–2 minuta, i dërguar në mënyrë digjitale.",
    storybookPackageDigitalPrice: "1.000 MKD",
    storybookPackageVinylTitle: "Figurë Vinyl (printim 3D)",
    storybookPackageVinylText: "Figurë 3D e personalizuar, dhuratë e bukur për ditëlindje.",
    storybookPackageVinylPrice: "600 MKD",
    storybookDeliveryNote: "Dërgesa për paketat fizike paguhet veçmas; paketa vetëm me video dërgohet në mënyrë digjitale.",
    storybookFormEyebrow: "Porosit një libër të personalizuar",
    storybookFormTitle: "Krijo një histori magjike",
    storybookFormIntro: "Plotëso të dhënat dhe do të llogarisim paraprakisht çmimin.",
    storybookRequired: "(e detyrueshme)",
    storybookFormPackage: "Zgjidh një paketë",
    storybookOptionBook: "Libër i personalizuar",
    storybookOptionAudio: "Libër + Audiolibër",
    storybookOptionVideo: "Libër + Audio + Video",
    storybookOptionDigital: "Vetëm video / film i animuar",
    storybookOptionVinyl: "Figurë Vinyl (printim 3D)",
    storybookFormChild: "Të dhënat e fëmijës",
    storybookChildName: "Emri i fëmijës",
    storybookChildAge: "Mosha e fëmijës",
    storybookSelect: "Zgjidh...",
    storybookMainCharacter: "Kush do të jetë personazhi kryesor?",
    storybookCharacterChild: "Vetëm fëmija im",
    storybookCharacterSiblings: "Vëllai dhe motra",
    storybookCharacterPet: "Fëmija im dhe kafsha e tij/saj",
    storybookHobbies: "Hobitë ose aktivitetet e preferuara",
    storybookFavorite: "Kafsha, lodra ose personazhi i preferuar",
    storybookTheme: "Temë ose histori specifike",
    storybookDedication: "Mesazh / përkushtim i personalizuar",
    storybookFormAddons: "Shtesa",
    storybookAddonIllustration: "Ilustrim i dyanshëm",
    storybookAddonCharacter: "Një personazh shtesë",
    storybookAddonColoring: "Libër ngjyrosje i personalizuar",
    storybookAddonPuzzle: "Puzzle i personalizuar",
    storybookAddonEnvelope: "Zarf i personalizuar",
    storybookAddonPoster: "Poster laminuar A3",
    storybookAddonStickers: "Ngjitëse me personazhet — 3 fletë",
    storybookFormPhoto: "Fotografia dhe pëlqimi prindëror",
    storybookPhoto: "Ngarko fotografinë e fëmijës (JPEG / PNG)",
    storybookPhotoHint: "Rekomandohet një fotografi e qartë pa filtra të fortë.",
    storybookConsent: "Konfirmoj se jam prind ose kujdestar ligjor dhe kam të drejtë ta dërgoj këtë fotografi.",
    storybookFormContact: "Të dhënat e kontaktit",
    storybookEmail: "Email-i juaj",
    storybookPhone: "Numri i telefonit",
    storybookAddress: "Adresa e dërgesës (opsionale)",
    storybookEstimate: "Shuma e parashikuar:",
    storybookEstimateNote: "Paketa + shtesat. Dërgesa llogaritet veçmas.",
    storybookSubmit: "Dërgo porosinë",
    storybookSubmitting: "Po dërgohet...",
    storybookSubmitSuccess: "Porosia u dërgua me sukses. Do të lidhemi me ju së shpejti.",
    storybookSubmitError: "Porosia nuk u dërgua. Kontrolloni lidhjen dhe provoni përsëri.",
    storybookOrder: "Porosit një libër",
    storybookEyebrow: "Libër i personalizuar",
    storybookTitle: "Ktheji ëndrrat e fëmijës tënd në një libër të personalizuar",
    storybookText: "Një fotografi. Një histori e plotë. Një kujtim që nuk zbehet. 💛📖\n\nNga një libër i shtypur me kopertinë të fortë, përmes rrëfimit audio në maqedonisht dhe një filmi të animuar, deri te një figurë 3D vinyl — ti zgjedh formatin, ne krijojmë magjinë.",
    storybookStep1Title: "1. Zgjidh një paketë",
    storybookStep1Text: "Libër, audio, video ose figurë.",
    storybookStep2Title: "2. Dërgo të dhënat",
    storybookStep2Text: "Vendos emrin, moshën dhe fotografinë.",
    storybookStep3Title: "3. Konfirmo porosinë",
    storybookStep3Text: "Merr dërgesën me pagesë në dorëzim.",
    storybookProductionEyebrow: "Nga ideja te dhurata e gatshme",
    storybookProductionTitle: "Si e krijojmë historinë?",
    storybookProductionText: "Shiko si fotografia bëhet personazh dhe më pas pjesë e një historie të personalizuar.",
    storybookVisual1Title: "Nga fotografia te libri",
    storybookVisual1Text: "E kthejmë fëmijën në personazh të një historie të ilustruar.",
    storybookVisual2Title: "Procesi i krijimit",
    storybookVisual2Text: "Përgatisim historinë, personazhin, ilustrimet dhe produktin e përfunduar.",
    storybookVisual3Title: "Nga ideja te porosia",
    storybookVisual3Text: "Zgjidh temën dhe paketën, dërgo të dhënat dhe konfirmo porosinë.",
    storybookFaqEyebrow: "Informacion para porosisë",
    storybookFaqTitle: "Pyetjet më të shpeshta",
    storybookFaqPhotoQ: "Si e kthejmë fëmijën në personazh kryesor?",
    storybookFaqPhotoA: "Duhen fotografi të qarta pa filtra të fortë, idealisht nga para dhe profil, për të krijuar një personazh të qëndrueshëm në të gjithë historinë.",
    storybookFaqDetailsQ: "Cilat detaje përdoren gjatë shkrimit?",
    storybookFaqDetailsA: "Përdorim emrin, moshën, gjininë, hobitë e preferuara, kafshët ose lodrat dhe temën e aventurës së përzgjedhur.",
    storybookFaqCharacterQ: "A mund të ketë edhe një personazh tjetër pranë fëmijës?",
    storybookFaqCharacterA: "Po. Mund të shtohet një vëlla/motra, kafshë ose personazh tjetër me shtesë 500 MKD.",
    storybookFaqPagesQ: "Sa faqe ka libri?",
    storybookFaqPagesA: "Edicioni standard ka 16 faqe. Ilustrimi i dyanshëm mund të shtohet si opsion shtesë.",
    storybookFaqTimeQ: "Sa zgjat përgatitja dhe dërgesa?",
    storybookFaqTimeA: "Afati varet nga paketa dhe shtesat e zgjedhura, veçanërisht audiolibri, videoja ose figura 3D. Termini konfirmohet pasi të pranohet porosia.",
    storybookFaqPriceQ: "Sa kushtojnë paketat?",
    storybookFaqPriceA: "Libri kushton 1.000 MKD, libri + audiolibri 1.500 MKD, libri + audio + video 2.000 MKD, vetëm videoja 1.000 MKD, dhe figura 3D 600 MKD.",
    storybookFaqDimensionsQ: "Cilat janë dimensionet dhe çfarë përfshihet?",
    storybookFaqDimensionsA: "Formati dhe përmbajtja varen nga paketa e zgjedhur.",
    storybookFaqPaymentQ: "Si funksionon pagesa?",
    storybookFaqPaymentA: "Mënyra e pagesës rregullohet kur konfirmohet porosia, në marrje ose dërgesë.",
    storybookFaqDeliveryQ: "A përfshihet dërgesa në çmim?",
    storybookFaqDeliveryA: "Jo. Dërgesa llogaritet veçmas sipas vendndodhjes dhe mënyrës së transportit.",
    catEye: "Sipas kategorisë",
    catH: "Kategoritë",
    allEye: "Katalogu i plotë",
    allH: "Të gjitha produktet",
    customerReviewsEyebrow: "Përvoja të klientëve",
    customerReviewsTitle: "Çfarë thonë klientët",
    customerReviewsSubtitle: "Përvoja reale me dhurata 3D të personalizuara, të punuara dhe të dërguara në gjithë Maqedoninë e Veriut.",
    customerReviewsBadge: "{average} · {count} vlerësime",
    customerReviewsLoadError: "Vlerësimet nuk mund të rifreskohen. Po shfaqen përshtypjet e shtuara më parë.",
    customerReviewRating: "Vlerësimi: {rating} nga 5",
    customerReview1Text: "Kur ndriçohet, fotografia duket shumë e pastër dhe me detaje — dhurata u prit shumë mirë dhe mbërriti pikërisht siç ramë dakord.",
    customerReview1Product: "Fotografi Lithophane",
    customerReview1Color: "E bardhë",
    customerReview1Initial: "V",
    customerReview1Name: "Vladimir",
    customerReview1Date: "15.12.2026",
    customerReview1City: "Shkup",
    customerReview2Text: "Emri doli i saktë, pa skaje të ashpra, dhe ngjyra është si në fotografi. Porosia përmes Viber zgjati fjalë për fjalë një minutë.",
    customerReview2Product: "Kuti bizhuterish e personalizuar",
    customerReview2Color: "Rozë",
    customerReview2Initial: "N",
    customerReview2Name: "Nikolche",
    customerReview2Date: "05.12.2026",
    customerReview2City: "Manastir",
    customerReview3Text: "Varëset dhe etiketat me emrat e vajzave dolën shumë të bukura dhe të punuara me shumë kujdes. Jemi shumë të kënaqur me bredhat e Vitit të Ri dhe këmbanat — gjithçka është kaq e saktë, dhe na surprizuat edhe me një dhuratë. Ju faleminderit shumë!",
    customerReview3Product: "Varëse me emra, etiketa, bredha dhe këmbana",
    customerReview3Initial: "D",
    customerReview3Name: "Dalibor",
    customerReview3Date: "17.12.2026",
    customerReview3City: "Shkup",
    search: "Kërko produkt...",
    all: "Të gjitha",
    catalogError: "Produktet e reja nuk mund të ngarkoheshin nga serveri:",
    catalogLoading: "Produktet po ngarkohen...",
    footerDesc: "Produkte dhe dhurata 3D të personalizuara, të bëra me porosi.",
    copy: "© 2026 Formify 3D. Të gjitha të drejtat e rezervuara.",
    lblColor: "Ngjyra",
    lblNote: "Personalizimi / detaje",
    notePh: "Emri, data, madhësia...",
    close: "Mbyll",
    colors: ["Nuk ka rëndësi", "E zezë", "E bardhë", "E kuqe", "Blu", "Rozë", "E gjelbër", "Tjetër – bisedojmë"],
    details: "Detaje",
    empty: "Nuk ka produkte për këtë kërkim.",
    pickH: "Si dëshiron të porosisësh?",
    pickSub: "Zgjidh aplikacionin — mesazhi me produktin është gati.",
    pickNote: "Për Viber dhe Instagram mesazhi kopjohet automatikisht — thjesht ngjite në bisedë.",
    toast: "Mesazhi u kopjua — ngjite në bisedë.",
    msgGeneral: "Përshëndetje Formify 3D! Dua të bëj një porosi.",
    msgOrder: "Përshëndetje Formify 3D! Dua të porosis: {n}.",
    msgPrice: "\nÇmimi: {price}",
    msgCode: "\nKodi i produktit: {code}.",
    msgLink: "\nLidhja e produktit: {link}",
    msgColor: " Ngjyra: {c}.",
    msgNote: " Detaje: {d}.",
    msgEnd: " Ju lutem konfirmoni disponueshmërinë dhe dërgesën."
  }
};
const ORDER_GUIDE = [{
  image: "images/IMG_6800.JPG",
  title: [
    "6 работи што треба да ги знаеш пред нарачка",
    "6 things to know before ordering",
    "6 gjëra që duhen ditur para porosisë"
  ]
}, {
  image: "images/IMG_6801.JPG",
  title: [
    "Можности за изработка",
    "What we can make",
    "Çfarë mund të krijojmë"
  ]
}, {
  image: "images/IMG_6798.JPG",
  title: [
    "Големина и детали",
    "Size and detail",
    "Madhësia dhe detajet"
  ]
}, {
  image: "images/IMG_6795.JPG",
  title: [
    "Бои и материјали",
    "Colors and materials",
    "Ngjyrat dhe materialet"
  ]
}, {
  image: "images/IMG_6799.JPG",
  title: [
    "Завршна обработка",
    "Finishing",
    "Përfundimi"
  ]
}, {
  image: "images/IMG_6796.JPG",
  title: [
    "Како се формира цената",
    "How pricing works",
    "Si përcaktohet çmimi"
  ]
}, {
  image: "images/IMG_6797.jpg",
  title: [
    "Достава низ Македонија",
    "Delivery across North Macedonia",
    "Dërgesa në gjithë Maqedoninë e Veriut"
  ]
}];
/* ===== ПОДАТОЦИ / DATA — n,d,s = [MK, EN, SQ] ===== */
/* За фотографија додади img:"images/ime.jpg" / To use a photo add img:"images/name.jpg" */
const categories = [{
  id: "holiday",
  e: "🎄",
  bg: "#285848",
  n: ["Новогодишни украси", "Holiday ornaments", "Dekorime festive"],
  s: ["Празнични украси", "Festive decorations", "Dekorime për festat"]
}, {
  id: "gifts",
  e: "🎁",
  bg: "#784a54",
  n: ["Персонализирани подароци", "Personalized gifts", "Dhurata të personalizuara"],
  s: ["Со име и датум", "With name and date", "Me emër dhe datë"]
}, {
  id: "fidget",
  e: "🌀",
  bg: "#4d3b77",
  n: ["Fidget Toys", "Fidget Toys", "Fidget Toys"],
  s: ["Играчки за раце", "Toys for your hands", "Lodra për duar"]
}, {
  id: "home",
  e: "🪩",
  bg: "#653c62",
  n: ["Дом и декорација", "Home & decor", "Shtëpi dhe dekor"],
  s: ["Вазни и организери", "Vases and organizers", "Vazo dhe organizues"]
}, {
  id: "pets",
  e: "🐾",
  bg: "#315b4b",
  n: ["Pets & Accessories", "Pets & Accessories", "Kafshë & aksesorë"],
  s: ["Садови и NFC ознаки", "Bowls and NFC tags", "Enë dhe etiketa NFC"]
}, {
  id: "kids",
  e: "🧩",
  bg: "#31546d",
  n: ["Деца и играчки", "Kids & toys", "Fëmijë dhe lodra"],
  s: ["Мали играчки", "Small toys", "Lodra të vogla"]
}];
function legacyStaticProductCode(product, index) {
  const filename = product.img?.split("/").pop()?.replace(/\.[^.]+$/, "");
  const identifier = filename?.toUpperCase().replace(/[^A-Z0-9]+/g, "-").replace(/^-|-$/g, "");
  return identifier ? `F3D-${identifier}` : `F3D-STATIC-${String(index + 1).padStart(4, "0")}`;
}
function staticProductCode(index) {
  return `F3D-${String(index + 1).padStart(3, "0")}`;
}
function productCodeFromId(id) {
  const identifier = String(id ?? "").replace(/-/g, "").slice(0, 16).toUpperCase();
  if (!identifier) throw new Error("Cannot identify a product without its database ID.");
  return `F3D-${identifier}`;
}
const staticProducts = window.FORMIFY_STATIC_PRODUCTS.map((product, index) => ({
  ...product,
  code: product.code || staticProductCode(index),
  legacyCode: legacyStaticProductCode(product, index)
}));
let products = [];
let liveSupabaseClient = null;
let catalogLoading = true;
let liveCustomerReviews = null;
/* ===== КОД / CODE ===== */
const $ = id => document.getElementById(id);
const isStoryStudioPage = document.body.dataset.page === "story-studio";
const isCookiePolicyPage = document.body.dataset.page === "cookie-policy";
let lang = "mk";
try {
  lang = localStorage.getItem("f3d_lang") || "mk"
} catch (e) {}
if (isStoryStudioPage || isCookiePolicyPage || !LANGS.includes(lang)) {
  lang = "mk"
}
let filterNow = "all",
  selected = null,
  guideLightboxIndex = 0,
  guideLightboxTrigger = null,
  pending = "";
const t = k => T[lang][k],
  li = () => LANGS.indexOf(lang);
const catName = id => categories.find(c => c.id === id)?.n[li()] || id;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char])
}

function formatPrice(value) {
  if (value === null || value === undefined || value === "") return "";
  const amount = Number(value);
  if (!Number.isSafeInteger(amount) || amount < 0) {
    throw new Error("Product price must be a non-negative whole number of denars.");
  }
  return `${new Intl.NumberFormat("mk-MK").format(amount)} ден.`;
}

function vis(o, alt) {
  return o.img ? `<img src="${escapeHtml(window.publicImage(o.img))}" alt="${escapeHtml(alt)}" loading="lazy">` : `<span class="symbol">${escapeHtml(o.e)}</span>`
}

function card(p) {
  const i = products.indexOf(p),
    n = p.n[li()],
    label = p.l ? `<span class="flag">${escapeHtml(p.l)}</span>` : "",
    price = formatPrice(p.price),
    priceBadge = price ? `<span class="price-badge">${escapeHtml(price)}</span>` : "";
  return `<article class="product"><div class="visual" style="--tone:${p.bg}" data-open-product="${i}">${label}${vis(p,n)}${priceBadge}</div><div class="pbody"><div class="pcat">${escapeHtml(catName(p.c))}</div><h3>${escapeHtml(n)}</h3><div class="pact"><button class="btn btn-order" data-order-product="${i}">${t("order")}</button><button class="btn btn-ghost detail" data-open-product="${i}">${t("details")}</button></div></div></article>`
}

function showCatalogError(error) {
  const notice = $("catalogStatus");
  notice.textContent = `${t("catalogError")} ${error.message || String(error)}`;
  notice.hidden = false;
  console.error("Supabase catalog error:", error)
}

async function refreshLiveProducts() {
  const [productsResult, categoriesResult] = await Promise.all([
    liveSupabaseClient
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
    liveSupabaseClient
      .from("categories")
      .select("id, name_mk, name_en, name_sq, icon, color, sort_order")
      .order("sort_order", { ascending: true })
      .order("id", { ascending: true })
  ]);
  if (productsResult.error) throw productsResult.error;
  if (categoriesResult.error && categoriesResult.error.code !== "PGRST205") throw categoriesResult.error;
  if (categoriesResult.error) {
    console.warn("Supabase categories table is unavailable; using built-in categories.", categoriesResult.error);
  }

  const data = productsResult.data;
  if (!categoriesResult.error) {
    categories.splice(0, categories.length, ...categoriesResult.data.map(category => ({
      id: category.id,
      e: category.icon,
      bg: category.color,
      n: [category.name_mk, category.name_en, category.name_sq],
      s: ["", "", ""]
    })));
  }
  const categoriesById = new Map(categories.map(category => [category.id, category]));
  products = data.map(product => {
    const category = categoriesById.get(product.category);
    return {
      id: product.id,
      c: product.category,
      e: category?.e || "📦",
      code: product.product_code || productCodeFromId(product.id),
      img: product.image_path || "",
      bg: category?.bg || "#4d3b77",
      l: product.label || "",
      price: product.price ?? null,
      n: [product.name_mk, product.name_en, product.name_sq],
      d: [product.description_mk, product.description_en, product.description_sq]
    };
  });
  catalogLoading = false;
  $("catalogStatus").hidden = true;
  renderCatalog()
}

async function initializeLiveCatalog() {
  try {
    liveSupabaseClient = window.createFormifySupabaseClient();
    if (!liveSupabaseClient) {
      products = [...staticProducts];
      catalogLoading = false;
      renderCatalog();
      openProductFromHash();
      return;
    }

    await refreshLiveProducts();
    openProductFromHash();
    liveSupabaseClient
      .channel("formify-live-products")
      .on("postgres_changes", {
        event: "*",
        schema: "public",
        table: "products"
      }, () => refreshLiveProducts().catch(showCatalogError))
      .on("postgres_changes", {
        event: "*",
        schema: "public",
        table: "categories"
      }, () => refreshLiveProducts().catch(showCatalogError))
      .subscribe(status => {
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          showCatalogError(new Error(`Realtime connection ${status.toLowerCase()}.`))
        }
      })
  } catch (error) {
    catalogLoading = false;
    renderCatalog();
    showCatalogError(error)
  }
}

function updateCustomerReviewSummary(ratings) {
  const count = ratings.length;
  const average = count
    ? (ratings.reduce((sum, rating) => sum + rating, 0) / count).toFixed(1)
    : "0.0";
  const averageLabel = `${average}/5`;
  const summary = t("customerReviewsBadge")
    .replace("{average}", averageLabel)
    .replace("{count}", String(count));
  document.querySelectorAll("[data-review-average]").forEach(element => {
    element.textContent = averageLabel;
  });
  document.querySelectorAll("[data-review-summary]").forEach(element => {
    element.textContent = summary;
  });
}

function renderCustomerReviews(reviews) {
  const section = $("recenzii");
  const grid = $("customerReviewGrid");
  const navLinks = document.querySelectorAll(".nav-reviews, .review-quick-link");
  const status = $("customerReviewStatus");
  updateCustomerReviewSummary(reviews.map(review => Number(review.rating)));
  if (!reviews.length) {
    section.hidden = true;
    navLinks.forEach(link => link.hidden = true);
    grid.replaceChildren();
    return;
  }

  section.hidden = false;
  navLinks.forEach(link => link.hidden = false);
  status.hidden = true;
  grid.replaceChildren(...reviews.map(review => {
    const card = document.createElement("article");
    card.className = "customer-review-card";

    const header = document.createElement("header");
    header.className = "customer-review-header";
    const avatar = document.createElement("span");
    avatar.className = "customer-review-avatar";
    avatar.setAttribute("aria-hidden", "true");
    const avatarInitial = document.createElement("span");
    avatarInitial.textContent = String(review.display_name || "?").trim().slice(0, 1).toLocaleUpperCase(lang);
    avatar.append(avatarInitial);

    const profile = document.createElement("div");
    profile.className = "customer-review-profile";
    const name = document.createElement("strong");
    name.textContent = review.display_name;
    profile.append(name);
    const instagramUsername = String(review.instagram_username || "").trim().replace(/^@/, "");
    if (/^[A-Za-z0-9._]{1,30}$/.test(instagramUsername)) {
      const handle = document.createElement("a");
      handle.className = "customer-review-handle";
      handle.href = `https://www.instagram.com/${encodeURIComponent(instagramUsername)}/`;
      handle.target = "_blank";
      handle.rel = "noopener noreferrer";
      handle.textContent = `@${instagramUsername}`;
      profile.append(handle);
    }

    const rawDate = String(review.review_date || "");
    const dateParts = rawDate.split("-");
    const reviewDate = document.createElement("time");
    reviewDate.className = "customer-review-date";
    reviewDate.dateTime = rawDate;
    reviewDate.textContent = dateParts.length === 3 ? `${dateParts[2]}.${dateParts[1]}.${dateParts[0]}` : rawDate;
    header.append(avatar, profile, reviewDate);

    const rating = Number(review.rating);
    const ratingDisplay = document.createElement("div");
    ratingDisplay.className = "customer-review-rating";
    ratingDisplay.setAttribute("role", "img");
    ratingDisplay.setAttribute("aria-label", t("customerReviewRating").replace("{rating}", String(rating)));
    const stars = document.createElement("span");
    stars.setAttribute("aria-hidden", "true");
    stars.textContent = "★".repeat(rating) + "☆".repeat(5 - rating);
    const ratingText = document.createElement("span");
    ratingText.setAttribute("aria-hidden", "true");
    ratingText.textContent = `${rating}/5`;
    ratingDisplay.append(stars, ratingText);

    const quote = document.createElement("blockquote");
    const quoteText = document.createElement("p");
    quoteText.textContent = review[`review_text_${lang}`] || review.review_text_mk;
    quote.append(quoteText);

    const purchase = document.createElement("div");
    purchase.className = "customer-review-purchase";
    const productName = document.createElement("strong");
    productName.textContent = review[`product_name_${lang}`] || review.product_name_mk;
    purchase.append(productName);
    const productColor = review[`product_color_${lang}`] || review.product_color_mk;
    if (productColor) {
      const color = document.createElement("span");
      color.textContent = productColor;
      purchase.append(color);
    }

    card.append(header, ratingDisplay, quote, purchase);
    const cityName = review[`city_${lang}`] || review.city_mk;
    if (cityName) {
      const author = document.createElement("div");
      author.className = "customer-review-author";
      const city = document.createElement("span");
      city.textContent = cityName;
      author.append(city);
      card.append(author);
    }
    return card;
  }));
}

async function initializeCustomerReviews() {
  try {
    const supabaseClient = window.createFormifySupabaseClient();
    if (!supabaseClient) return;

    const { data, error } = await supabaseClient
      .from("customer_reviews")
      .select("display_name, instagram_username, rating, review_date, review_text_mk, review_text_en, review_text_sq, product_name_mk, product_name_en, product_name_sq, product_color_mk, product_color_en, product_color_sq, city_mk, city_en, city_sq")
      .eq("is_published", true)
      .eq("consent_to_publish", true)
      .order("review_date", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) throw error;

    liveCustomerReviews = data || [];
    renderCustomerReviews(liveCustomerReviews);
  } catch (error) {
    console.error("Could not load published customer reviews:", error);
    const status = $("customerReviewStatus");
    status.dataset.i18n = "customerReviewsLoadError";
    status.textContent = t("customerReviewsLoadError");
    status.hidden = false;
  }
}

function renderCatalog() {
  const q = $("search").value.toLowerCase(),
    L = li();
  const l = products.filter(p => (filterNow === "all" || p.c === filterNow) && (p.n[L] + " " + p.d[L] + " " + catName(p.c)).toLowerCase().includes(q));
  $("products").innerHTML = l.length ? l.map(card).join("") : `<div class="empty">${catalogLoading ? t("catalogLoading") : t("empty")}</div>`
}

function renderFilters() {
  $("filters").innerHTML = [
    ["all", t("all")], ...categories.map(c => [c.id, c.n[li()]])
  ].map(([id, n]) => `<button class="filter${id===filterNow?" active":""}" data-filter="${escapeHtml(id)}">${escapeHtml(n)}</button>`).join("")
}

function setFilter(f) {
  filterNow = f;
  renderFilters();
  renderCatalog()
}

function openProduct(i) {
  selected = products[i];
  const s = selected;
  $("mvisual").style.background = s.bg;
  $("mvisual").innerHTML = s.img ? `<img src="${escapeHtml(window.publicImage(s.img))}" alt="${escapeHtml(s.n[li()])}">` : escapeHtml(s.e);
  $("mcat").textContent = catName(s.c);
  $("mtitle").textContent = s.n[li()];
  const price = formatPrice(s.price);
  $("mprice").textContent = price;
  $("mprice").hidden = !price;
  $("mdesc").textContent = s.d[li()];
  modal.classList.add("show")
}

function openProductFromHash() {
  if (!$("products") || !$("modal")) return;
  const code = new URLSearchParams(location.hash.slice(1)).get("product");
  if (!code) return;
  const index = products.findIndex(product =>
    product.code === code ||
    product.legacyCode === code ||
    (product.id && productCodeFromId(product.id) === code)
  );
  if (index >= 0) openProduct(index)
}

window.addEventListener("hashchange", openProductFromHash);

function closeModal() {
  $("modal")?.classList.remove("show")
}

function pick(m) {
  pending = m;
  picker.classList.add("show")
}

function closePicker() {
  picker.classList.remove("show")
}

function toast(m) {
  const e = $("toast");
  e.textContent = m;
  e.style.display = "block";
  setTimeout(() => e.style.display = "none", 4500)
}

function orderProduct(p, color, note) {
  let m = t("msgOrder").replace("{n}", p.n[li()]);
  const price = formatPrice(p.price);
  if (price) m += t("msgPrice").replace("{price}", price);
  if (color) m += t("msgColor").replace("{c}", color);
  if (note) m += t("msgNote").replace("{d}", note);
  m += t("msgEnd");
  const productUrl = new URL("https://formify3d.org/");
  productUrl.hash = `product=${encodeURIComponent(p.code)}`;
  m += t("msgCode").replace("{code}", p.code);
  m += t("msgLink").replace("{link}", productUrl.href);
  closeModal();
  pick(m)
}

function sendOrder(c) {
  const m = pending,
    q = encodeURIComponent(m);
  if (c === "whatsapp") {
    window.open(`https://wa.me/${CH.whatsapp}?text=${q}`, "_blank", "noopener,noreferrer")
  } else {
    try {
      navigator.clipboard.writeText(m)
    } catch (e) {}
    toast(t("toast"));
    if (c === "viber") location.href = `viber://chat?number=%2B${CH.viber}`;
    else window.open(`https://ig.me/m/${CH.instagram}`, "_blank", "noopener,noreferrer")
  }
  closePicker()
}

function setLang(l) {
  lang = l;
  try {
    localStorage.setItem("f3d_lang", l)
  } catch (e) {}
  closeModal();
  apply()
}

function renderOrderGuide() {
  $("guideStrip").innerHTML = ORDER_GUIDE.map((step, index) => {
    const title = step.title[li()];
    const label = `${t("guideOpenImage").replace("{n}", index + 1)}: ${title}`;
    return `<button class="guide-thumb" type="button" data-guide-open="${index}" aria-label="${escapeHtml(label)}"><img src="${escapeHtml(window.publicImage(step.image))}" alt="" loading="lazy" decoding="async"></button>`;
  }).join("");
}

function renderGuideLightbox() {
  const step = ORDER_GUIDE[guideLightboxIndex];
  $("guideLightboxImage").src = window.publicImage(step.image);
  $("guideLightboxImage").alt = step.title[li()];
  $("guideLightboxCounter").textContent = `${t("guideStep")} ${guideLightboxIndex + 1} ${t("guideOf")} ${ORDER_GUIDE.length}`;
}

function openGuideLightbox(index, trigger) {
  guideLightboxIndex = index;
  guideLightboxTrigger = trigger;
  renderGuideLightbox();
  $("guideLightbox").showModal();
  $("guideLightboxClose").focus()
}

function moveGuideLightbox(offset) {
  guideLightboxIndex = (guideLightboxIndex + offset + ORDER_GUIDE.length) % ORDER_GUIDE.length;
  renderGuideLightbox()
}

function initializeStorybookSlideshow() {
  const slideshow = $("storybookSlideshow");
  if (!slideshow) return;

  const slides = [...slideshow.querySelectorAll(".storybook-slides img")];
  const dots = [...slideshow.parentElement.querySelectorAll("[data-story-slide]")];
  let current = 0;
  let timer;

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => slide.classList.toggle("active", slideIndex === current));
    dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === current));
  }

  function start() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.clearInterval(timer);
    timer = window.setInterval(() => show(current + 1), 5000);
  }

  dots.forEach((dot, index) => dot.addEventListener("click", () => {
    show(index);
    start();
  }));
  slideshow.addEventListener("mouseenter", () => window.clearInterval(timer));
  slideshow.addEventListener("mouseleave", start);
  slideshow.addEventListener("focusin", () => window.clearInterval(timer));
  slideshow.addEventListener("focusout", start);
  show(0);
  start();
}

function formatStorybookEstimate(total) {
  if (lang === "en") return `${total.toLocaleString("en-US")} MKD`;
  if (lang === "sq") return `${total.toLocaleString("en-US").replace(/,/g, ".")} MKD`;
  return `${total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} ден.`;
}

function updateStorybookEstimate() {
  const form = $("storybookOrderForm");
  const estimate = $("storybookEstimate");
  if (!form || !estimate) return;
  const packageInput = form.querySelector('input[name="storybookPackage"]:checked');
  let total = packageInput ? Number(packageInput.dataset.price) : 0;
  form.querySelectorAll('input[name="addon"]:checked').forEach(addon => {
    total += Number(addon.dataset.price)
  });
  estimate.textContent = formatStorybookEstimate(total)
}

async function submitStorybookOrder(event) {
  event.preventDefault();
  const form = $("storybookOrderForm");
  if (!form) return;
  if (!form.checkValidity()) {
    form.reportValidity();
    return
  }

  const data = new FormData(form);
  const packageInput = form.querySelector('input[name="storybookPackage"]:checked');
  const addons = [...form.querySelectorAll('input[name="addon"]:checked')].map(addon => addon.value);
  const photo = form.querySelector('input[name="photo"]').files[0];
  const total = packageInput
    ? Number(packageInput.dataset.price) + [...form.querySelectorAll('input[name="addon"]:checked')]
      .reduce((sum, addon) => sum + Number(addon.dataset.price), 0)
    : 0;
  if (!photo) {
    form.reportValidity();
    return
  }

  const submitButton = $("storybookSubmit");
  const status = $("storybookFormStatus");
  submitButton.disabled = true;
  submitButton.textContent = t("storybookSubmitting");
  if (status) {
    status.hidden = true;
    status.className = "storybook-form-status"
  }

  try {
    const photoBase64 = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(",")[1] || "");
      reader.onerror = () => reject(new Error("Photo read failed"));
      reader.readAsDataURL(photo)
    });

    const payload = {
      driveFolderId: STORYBOOK_DRIVE_FOLDER_ID,
      language: lang,
      package: packageInput?.value || "",
      packagePrice: packageInput ? Number(packageInput.dataset.price) : 0,
      addons,
      estimatedTotal: total,
      childName: data.get("childName") || "",
      childAge: data.get("childAge") || "",
      mainCharacter: data.get("mainCharacter") || "",
      hobbies: data.get("hobbies") || "",
      favorite: data.get("favorite") || "",
      theme: data.get("theme") || "",
      dedication: data.get("dedication") || "",
      email: data.get("email") || "",
      phone: data.get("phone") || "",
      address: data.get("address") || "",
      consent: form.querySelector('input[name="consent"]').checked,
      photoName: photo.name,
      photoMimeType: photo.type,
      photoBase64
    };

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30000);
    const response = await fetch(STORYBOOK_APPS_SCRIPT_URL, {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    window.clearTimeout(timeout);

    let result = {};
    try {
      result = await response.json()
    } catch (error) {
      if (response.ok) result = { success: true }
    }

    if (!response.ok || result.success === false) throw new Error(result.error || "Submission failed");

    if (status) {
      status.hidden = false;
      status.className = "storybook-form-status success";
      status.textContent = t("storybookSubmitSuccess")
    }
    form.reset();
    updateStorybookEstimate()
  } catch (error) {
    if (status) {
      status.hidden = false;
      status.className = "storybook-form-status error";
      status.textContent = t("storybookSubmitError")
    }
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = t("storybookSubmit")
  }
}

function initializeAnalyticsConsent() {
  const banner = $("analyticsConsent");
  const settingsButton = $("analyticsConsentSettings");
  const acceptButton = $("analyticsConsentAccept");
  const rejectButton = $("analyticsConsentReject");
  const openSettingsButton = $("analyticsConsentOpenSettings");
  const actions = $("analyticsConsentActions");
  const preferences = $("analyticsConsentPreferences");
  const analyticsToggle = $("analyticsConsentToggle");
  const savePreferencesButton = $("analyticsConsentSave");
  const cancelPreferencesButton = $("analyticsConsentCancel");
  const status = $("analyticsConsentStatus");
  if (!banner || !settingsButton || !acceptButton || !rejectButton || !openSettingsButton ||
      !actions || !preferences || !analyticsToggle || !savePreferencesButton ||
      !cancelPreferencesButton || !status) return;

  let choice = null;
  try {
    const savedChoice = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    if (savedChoice === "granted" || savedChoice === "denied") choice = savedChoice;
  } catch (error) {
    console.error("Could not read analytics consent preference.", error);
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });

  let gtmScript = null;
  function updateConsent(analyticsStorage) {
    window.gtag("consent", "update", {
      analytics_storage: analyticsStorage,
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
  }

  function loadTagManager() {
    if (gtmScript) return;
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    gtmScript = document.createElement("script");
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`;
    gtmScript.addEventListener("error", () => {
      gtmScript = null;
      console.error("Google Tag Manager failed to load after analytics consent.");
    }, { once: true });
    document.head.append(gtmScript);
  }

  function clearAnalyticsCookies() {
    const cookieDomain = window.location.hostname.split(".").slice(-2).join(".");
    document.cookie.split(";").forEach(cookie => {
      const name = cookie.split("=")[0].trim();
      if (name !== "_ga" && name !== "_gid" && name !== "_gat" &&
          !name.startsWith("_ga_") && !name.startsWith("_gat_") && !name.startsWith("_gac_")) return;
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${cookieDomain}; SameSite=Lax`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${cookieDomain}; SameSite=Lax`;
    });
  }

  function saveChoice(value) {
    try {
      window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
      choice = value;
      return true;
    } catch (error) {
      console.error("Could not save analytics consent preference.", error);
      status.hidden = false;
      return false;
    }
  }

  function showBanner(showPreferences = false, moveFocus = false) {
    status.hidden = true;
    banner.hidden = false;
    settingsButton.hidden = true;
    actions.hidden = showPreferences;
    preferences.hidden = !showPreferences;
    analyticsToggle.checked = choice === "granted";
    openSettingsButton.setAttribute("aria-expanded", String(showPreferences));
    if (moveFocus) (showPreferences ? savePreferencesButton : rejectButton).focus();
  }

  function closeBanner() {
    status.hidden = true;
    banner.hidden = true;
    settingsButton.hidden = false;
    openSettingsButton.setAttribute("aria-expanded", "false");
    settingsButton.focus();
  }

  function commitChoice(value) {
    if (value === "denied") {
      updateConsent("denied");
      clearAnalyticsCookies();
    }
    if (!saveChoice(value)) return;
    if (value === "granted") {
      updateConsent("granted");
      loadTagManager();
    }
    closeBanner();
  }

  acceptButton.addEventListener("click", () => commitChoice("granted"));
  rejectButton.addEventListener("click", () => commitChoice("denied"));
  savePreferencesButton.addEventListener("click", () => {
    commitChoice(analyticsToggle.checked ? "granted" : "denied");
  });
  openSettingsButton.addEventListener("click", () => showBanner(true, true));
  cancelPreferencesButton.addEventListener("click", () => showBanner(false, true));
  settingsButton.addEventListener("click", () => showBanner(true, true));
  document.querySelectorAll("[data-analytics-settings]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      showBanner(true, true);
    });
  });

  if (choice === "granted") {
    updateConsent("granted");
    loadTagManager();
    settingsButton.hidden = false;
  } else if (choice === "denied") {
    clearAnalyticsCookies();
    settingsButton.hidden = false;
  } else {
    showBanner();
  }
}

function apply() {
  document.documentElement.lang = lang;
  if (!isCookiePolicyPage) {
    document.title = t(isStoryStudioPage ? "storybookPageTitle" : "title");
    const metaDesc = $("metaDesc");
    if (metaDesc) metaDesc.content = t(isStoryStudioPage ? "storybookPageDesc" : "desc");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = document.title;
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = t(isStoryStudioPage ? "storybookPageDesc" : "desc");
  }
  document.querySelectorAll("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  document.querySelectorAll("[data-i18n-ph]").forEach(e => e.placeholder = t(e.dataset.i18nPh));
  document.querySelectorAll("[data-i18n-aria]").forEach(e => {
    let label = t(e.dataset.i18nAria);
    if (label.includes("{rating}")) {
      const rating = e.querySelector(".customer-review-rating span:last-child")?.textContent.split("/")[0] || "5";
      label = label.replace("{rating}", rating);
    }
    e.setAttribute("aria-label", label);
  });
  const color = $("color");
  if (color) color.innerHTML = t("colors").map(c => `<option>${c}</option>`).join("");
  const languagePicker = $("lang");
  if (languagePicker) languagePicker.innerHTML = LANGS.map(l => `<button class="${l===lang?"on":""}" data-language="${l}" aria-label="${l.toUpperCase()}">${l.toUpperCase()}</button>`).join("");
  $("guideLightboxClose")?.setAttribute("aria-label", t("close"));
  $("guideLightboxPrev")?.setAttribute("aria-label", t("guidePrev"));
  $("guideLightboxNext")?.setAttribute("aria-label", t("guideNext"));
  if ($("guideStrip")) renderOrderGuide();
  if ($("filters")) renderFilters();
  if ($("products")) renderCatalog();
  if (liveCustomerReviews !== null) {
    renderCustomerReviews(liveCustomerReviews);
  } else if ($("customerReviewGrid")) {
    const ratings = [...document.querySelectorAll(".customer-review-rating span:last-child")]
      .map(element => Number(element.textContent.split("/")[0]))
      .filter(Number.isFinite);
    updateCustomerReviewSummary(ratings);
  }
}
document.querySelectorAll("[data-order]").forEach(a => a.addEventListener("click", event => {
  event.preventDefault();
  pick(t("msgGeneral"))
}));
document.querySelectorAll("[data-ch]").forEach(a => {
  const channel = a.dataset.ch;
  if (channel === "instagram") a.href = `https://instagram.com/${CH.instagram}`;
  else if (channel === "whatsapp") a.href = `https://wa.me/${CH.whatsapp}`;
  else if (channel === "viber") a.href = `viber://chat?number=%2B${CH.viber}`
});
$("search")?.addEventListener("input", renderCatalog);
$("modal")?.addEventListener("click", event => {
  if (event.target === event.currentTarget) closeModal();
});
$("picker")?.addEventListener("click", event => {
  if (event.target === event.currentTarget) closePicker();
});
const guideLightbox = $("guideLightbox");
if (guideLightbox) {
  guideLightbox.addEventListener("close", () => {
    if (guideLightboxTrigger?.isConnected) guideLightboxTrigger.focus();
    guideLightboxTrigger = null
  });
  guideLightbox.addEventListener("click", event => {
    if (event.target === event.currentTarget) guideLightbox.close()
  });
  guideLightbox.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      guideLightbox.close()
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveGuideLightbox(-1)
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveGuideLightbox(1)
    }
  })
}
document.addEventListener("click", event => {
  const target = event.target.closest("[data-guide-open], [data-guide-lightbox-prev], [data-guide-lightbox-next], [data-guide-lightbox-close], [data-action], [data-open-product], [data-order-product], [data-filter], [data-language], [data-send-channel]");
  if (!target) return;

  if (target.dataset.guideOpen !== undefined) openGuideLightbox(Number(target.dataset.guideOpen), target);
  else if (target.hasAttribute("data-guide-lightbox-prev")) moveGuideLightbox(-1);
  else if (target.hasAttribute("data-guide-lightbox-next")) moveGuideLightbox(1);
  else if (target.hasAttribute("data-guide-lightbox-close")) guideLightbox.close();
  else if (target.dataset.action === "close-modal") closeModal();
  else if (target.dataset.action === "close-picker") closePicker();
  else if (target.dataset.action === "order-selected") orderProduct(selected, $("color").value, $("note").value);
  else if (target.dataset.openProduct !== undefined) openProduct(Number(target.dataset.openProduct));
  else if (target.dataset.orderProduct !== undefined) orderProduct(products[Number(target.dataset.orderProduct)]);
  else if (target.dataset.filter !== undefined) setFilter(target.dataset.filter);
  else if (target.dataset.language) setLang(target.dataset.language);
  else if (target.dataset.sendChannel) sendOrder(target.dataset.sendChannel);
});
apply();
initializeAnalyticsConsent();
if (!isCookiePolicyPage) initializeStorybookSlideshow();
const storybookOrderForm = $("storybookOrderForm");
if (storybookOrderForm) {
  storybookOrderForm.addEventListener("input", updateStorybookEstimate);
  storybookOrderForm.addEventListener("change", updateStorybookEstimate);
  storybookOrderForm.addEventListener("submit", submitStorybookOrder);
  storybookOrderForm.querySelector('input[name="photo"]')?.addEventListener("change", event => {
    const file = event.target.files[0];
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type) || file.size > 10 * 1024 * 1024) {
      event.target.value = "";
      toast(lang === "en"
        ? "Please use a JPEG or PNG photo smaller than 10 MB."
        : lang === "sq"
          ? "Ju lutem përdorni një fotografi JPEG ose PNG më të vogël se 10 MB."
          : "Користете JPEG или PNG фотографија помала од 10 MB.");
    }
  });
  updateStorybookEstimate()
}
if ($("products")) initializeLiveCatalog();
if ($("customerReviewGrid")) initializeCustomerReviews();
