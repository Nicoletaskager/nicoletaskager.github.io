
/* =====================================
   NICOLETAS KAGER - JAVASCRIPT
===================================== */


/* =====================================
   1. DARK MODE
===================================== */

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    const isDarkMode = document.body.classList.contains("dark-mode");

    updateThemeButton(isDarkMode);
});

let currentLanguage = "da";

function updateThemeButton(isDarkMode) {
    const labels = {
        da: isDarkMode ? "☀️ Lys tilstand" : "🌙 Mørk tilstand",
        en: isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode",
        de: isDarkMode ? "☀️ Heller Modus" : "🌙 Dunkler Modus",
        ro: isDarkMode ? "☀️ Mod luminos" : "🌙 Mod întunecat"
    };

    themeToggle.textContent = labels[currentLanguage];
}


/* =====================================
   2. MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

const navigationLinks = navLinks.querySelectorAll("a");

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});


/* =====================================
   3. WEBSITE TRANSLATIONS
===================================== */

const translations = {

    da: {
        nav: ["Forside", "Mine kager", "Om mig", "Kagegalleri", "Bestil kage"],
        heroLabel: "♡ Hjemmelavet med kærlighed ♡",
        heroTitle: "Søde øjeblikke",
        heroSubtitle: "starter med kage",
        heroText: "Velkommen til Nicoletas Kager! Her finder du hjemmelavede kager, bagt med kærlighed og sans for detaljer. Perfekt til fødselsdage, fester og livets små særlige øjeblikke.",
        heroButton: "Se mine kager ♡",

        servicesLabel: "♡ BAGT MED KÆRLIGHED",
        servicesTitle: "Mine kager",
        servicesIntro: "Hjemmelavede kager til livets små og store øjeblikke.",
        birthday: "Fødselsdagskager",
        birthdayText: "Smukke og lækre fødselsdagskager, lavet specielt til din store dag.",
        cupcakes: "Cupcakes",
        cupcakesText: "Søde, luftige cupcakes med lækker creme og fine detaljer.",
        party: "Festkager",
        partyText: "Personlige kager til festlige anledninger og særlige øjeblikke.",

        aboutLabel: "♡OM NICOLETAS KAGER",
        aboutTitle: "Hjemmebag med kærlighed og sans for detaljer.",
        aboutText1: "Velkommen til Nicoletas Kager! Her elsker jeg at skabe lækre, hjemmelavede kager, der gør særlige øjeblikke endnu mere mindeværdige.",
        aboutText2: "Hver kage laves med omtanke, kreativitet og kærlighed. Jeg ønsker at skabe noget helt særligt til netop din anledning.",
        aboutButton: "Bestil din kage♡",
        aboutHighlight: "Bagt med kærlighed.",
        aboutHighlightText: "Små detaljer, søde øjeblikke og kager lavet med hjertet.",

        galleryLabel: "♡LIDT SØDT TIL ØJET",
        galleryTitle: "Mit kagegalleri",
        galleryIntro: "Find inspiration til din næste kage og se de forskellige muligheder.",
        sweetMoments: "SØDE ØJEBLIKKE",
        littleTreats: "SMÅ FRISTELSER",
        specialOccasions: "SÆRLIGE ANLEDNINGER",
        galleryBirthdayText: "Personlige fødselsdagskager med smukke detaljer og lækre smage.",
        galleryCupcakeText: "Lækre cupcakes med blød creme, fine farver og søde detaljer.",
        galleryPartyText: "Smukke kager til fester, fejring og særlige øjeblikke.",
        orderBirthday: "Bestil en fødselsdagskage ♡",
        orderCupcakes: "♡ Bestil cupcakes og meget mere ♡",
        orderParty: "♡Bestil en festkage♡",

        orderingLabel: "♡GODT AT VIDE",
        orderingTitle: "Sådan bestiller du",
        orderingIntro: "Det skal være nemt at bestille noget sødt til din særlige dag.",
        orderEarly: "Bestil i god tid",
        orderEarlyText: "Bestil mindst 14 dage før din ønskede afhentningsdato.",
        orderWishes: "Fortæl om dine ønsker",
        orderWishesText: "Beskriv hvilken kage du ønsker, og hvilke farver og detaljer du drømmer om.",
        orderDetails: "Vi aftaler detaljerne",
        orderDetailsText: "Din bestilling er først bekræftet, når vi har aftalt alle detaljerne.",

        contactLabel: "♡ LAD OS SKABE NOGET SØDT ♡",
        contactTitle: "Bestil din kage",
        contactIntro: "Har du en særlig anledning? Send mig dine ønsker, så finder vi den perfekte kage til dig.",
        name: "Dit navn",
        email: "Din e-mail",
        phone: "Telefonnummer",
        cakeQuestion: "Hvilken kage ønsker du?",
        chooseCake: "Vælg en kage",
        people: "Hvor mange personer?",
        date: "Ønsket afhentningsdato",
        allergies: "Allergier eller særlige hensyn",
        message: "Fortæl om dine ønsker",
        namePlaceholder: "Skriv dit navn",
        emailPlaceholder: "Skriv din e-mail",
        phonePlaceholder: "Skriv dit telefonnummer",
        peoplePlaceholder: "F.eks. 12",
        allergiesPlaceholder: "Skriv hvis der er allergier",
        messagePlaceholder: "Beskriv gerne smag, farver, pynt og andre ønsker...",
        other: "Andet",
        submit: "Send bestillingsforespørgsel ♡",
        sending: "Sender din forespørgsel...",
        success: "Tak for din forespørgsel! Jeg vender tilbage til dig hurtigst muligt ♡",
        error: "Noget gik galt. Prøv venligst igen.",
        networkError: "Kunne ikke sende forespørgslen. Prøv igen senere.",

        footer: "© 2026 Nicoletas Kager. Alle rettigheder forbeholdes.",
        footerText: "Hjemmelavede kager med kærlighed."
    },

    en: {
        nav: ["Home", "My cakes", "About me", "Cake gallery", "Order a cake"],
        heroLabel: "♡ Homemade with love ♡",
        heroTitle: "Sweet moments",
        heroSubtitle: "start with cake",
        heroText: "Welcome to Nicoletas Kager! Here you'll find homemade cakes, baked with love and attention to detail. Perfect for birthdays, parties and life's special moments.",
        heroButton: "See my cakes ♡",

        servicesLabel: "♡ BAKED WITH LOVE",
        servicesTitle: "My cakes",
        servicesIntro: "Homemade cakes for life's little and big moments.",
        birthday: "Birthday cakes",
        birthdayText: "Beautiful and delicious birthday cakes, made especially for your special day.",
        cupcakes: "Cupcakes",
        cupcakesText: "Sweet, fluffy cupcakes with delicious frosting and lovely details.",
        party: "Celebration cakes",
        partyText: "Personal cakes for celebrations and special occasions.",

        aboutLabel: "♡ ABOUT NICOLETAS KAGER",
        aboutTitle: "Homemade baking with love and attention to detail.",
        aboutText1: "Welcome to Nicoletas Kager! I love creating delicious homemade cakes that make special moments even more memorable.",
        aboutText2: "Every cake is made with care, creativity and love. I want to create something special for your occasion.",
        aboutButton: "Order your cake ♡",
        aboutHighlight: "Baked with love.",
        aboutHighlightText: "Little details, sweet moments and cakes made with heart.",

        galleryLabel: "♡ A LITTLE SOMETHING SWEET",
        galleryTitle: "My cake gallery",
        galleryIntro: "Find inspiration for your next cake and explore the possibilities.",
        sweetMoments: "SWEET MOMENTS",
        littleTreats: "LITTLE TREATS",
        specialOccasions: "SPECIAL OCCASIONS",
        galleryBirthdayText: "Personal birthday cakes with beautiful details and delicious flavours.",
        galleryCupcakeText: "Delicious cupcakes with soft frosting, lovely colours and sweet details.",
        galleryPartyText: "Beautiful cakes for parties, celebrations and special moments.",
        orderBirthday: "Order a birthday cake ♡",
        orderCupcakes: "♡ Order cupcakes and more ♡",
        orderParty: "♡ Order a celebration cake ♡",

        orderingLabel: "♡ GOOD TO KNOW",
        orderingTitle: "How to order",
        orderingIntro: "Ordering something sweet for your special day should be easy.",
        orderEarly: "Order in advance",
        orderEarlyText: "Please order at least 14 days before your requested collection date.",
        orderWishes: "Tell me what you would like",
        orderWishesText: "Describe the cake you want and the colours and details you dream of.",
        orderDetails: "We agree on the details",
        orderDetailsText: "Your order is only confirmed once we have agreed on all the details.",

        contactLabel: "♡ LET'S CREATE SOMETHING SWEET ♡",
        contactTitle: "Order your cake",
        contactIntro: "Have a special occasion coming up? Send me your wishes and we'll find the perfect cake for you.",
        name: "Your name",
        email: "Your email",
        phone: "Phone number",
        cakeQuestion: "Which cake would you like?",
        chooseCake: "Choose a cake",
        people: "How many people?",
        date: "Requested collection date",
        allergies: "Allergies or special requirements",
        message: "Tell me what you have in mind",
        namePlaceholder: "Enter your name",
        emailPlaceholder: "Enter your email",
        phonePlaceholder: "Enter your phone number",
        peoplePlaceholder: "E.g. 12",
        allergiesPlaceholder: "Please mention any allergies",
        messagePlaceholder: "Describe your preferred flavours, colours, decorations and other wishes...",
        other: "Other",
        submit: "Send cake enquiry ♡",
        sending: "Sending your enquiry...",
        success: "Thank you for your enquiry! I'll get back to you as soon as possible ♡",
        error: "Something went wrong. Please try again.",
        networkError: "Could not send your enquiry. Please try again later.",

        footer: "© 2026 Nicoletas Kager. All rights reserved.",
        footerText: "Homemade cakes made with love."
    },

    de: {
        nav: ["Startseite", "Meine Kuchen", "Über mich", "Kuchengalerie", "Kuchen bestellen"],
        heroLabel: "♡ Hausgemacht mit Liebe ♡",
        heroTitle: "Süße Momente",
        heroSubtitle: "beginnen mit Kuchen",
        heroText: "Willkommen bei Nicoletas Kager! Hier findest du hausgemachte Kuchen, mit Liebe und viel Liebe zum Detail gebacken. Perfekt für Geburtstage, Feiern und besondere Momente im Leben.",
        heroButton: "Meine Kuchen ansehen ♡",

        servicesLabel: "♡ MIT LIEBE GEBACKEN",
        servicesTitle: "Meine Kuchen",
        servicesIntro: "Hausgemachte Kuchen für die kleinen und großen Momente des Lebens.",
        birthday: "Geburtstagskuchen",
        birthdayText: "Wunderschöne und leckere Geburtstagskuchen, speziell für deinen besonderen Tag.",
        cupcakes: "Cupcakes",
        cupcakesText: "Süße, luftige Cupcakes mit köstlicher Creme und liebevollen Details.",
        party: "Festliche Kuchen",
        partyText: "Persönliche Kuchen für Feiern und besondere Anlässe.",

        aboutLabel: "♡ ÜBER NICOLETAS KAGER",
        aboutTitle: "Hausgemachtes Backen mit Liebe und Liebe zum Detail.",
        aboutText1: "Willkommen bei Nicoletas Kager! Ich liebe es, köstliche hausgemachte Kuchen zu kreieren, die besondere Momente noch unvergesslicher machen.",
        aboutText2: "Jeder Kuchen wird mit Sorgfalt, Kreativität und Liebe hergestellt. Ich möchte etwas ganz Besonderes für deinen Anlass schaffen.",
        aboutButton: "Deinen Kuchen bestellen ♡",
        aboutHighlight: "Mit Liebe gebacken.",
        aboutHighlightText: "Kleine Details, süße Momente und Kuchen mit Herz.",

        galleryLabel: "♡ ETWAS SÜSSES FÜRS AUGE",
        galleryTitle: "Meine Kuchengalerie",
        galleryIntro: "Finde Inspiration für deinen nächsten Kuchen und entdecke die Möglichkeiten.",
        sweetMoments: "SÜSSE MOMENTE",
        littleTreats: "KLEINE LECKEREIEN",
        specialOccasions: "BESONDERE ANLÄSSE",
        galleryBirthdayText: "Persönliche Geburtstagskuchen mit schönen Details und köstlichen Geschmacksrichtungen.",
        galleryCupcakeText: "Leckere Cupcakes mit zarter Creme, schönen Farben und süßen Details.",
        galleryPartyText: "Wunderschöne Kuchen für Feste, Feiern und besondere Momente.",
        orderBirthday: "Geburtstagskuchen bestellen ♡",
        orderCupcakes: "♡ Cupcakes und mehr bestellen ♡",
        orderParty: "♡ Festlichen Kuchen bestellen ♡",

        orderingLabel: "♡ GUT ZU WISSEN",
        orderingTitle: "So bestellst du",
        orderingIntro: "Es soll einfach sein, etwas Süßes für deinen besonderen Tag zu bestellen.",
        orderEarly: "Rechtzeitig bestellen",
        orderEarlyText: "Bitte bestelle mindestens 14 Tage vor deinem gewünschten Abholtermin.",
        orderWishes: "Erzähl mir deine Wünsche",
        orderWishesText: "Beschreibe deinen Wunschkuchen sowie die Farben und Details, die du dir vorstellst.",
        orderDetails: "Wir vereinbaren die Details",
        orderDetailsText: "Deine Bestellung ist erst bestätigt, wenn wir alle Details vereinbart haben.",

        contactLabel: "♡ LASS UNS ETWAS SÜSSES KREIEREN ♡",
        contactTitle: "Deinen Kuchen bestellen",
        contactIntro: "Steht ein besonderer Anlass bevor? Teile mir deine Wünsche mit und wir finden den perfekten Kuchen für dich.",
        name: "Dein Name",
        email: "Deine E-Mail",
        phone: "Telefonnummer",
        cakeQuestion: "Welchen Kuchen möchtest du?",
        chooseCake: "Kuchen auswählen",
        people: "Für wie viele Personen?",
        date: "Gewünschter Abholtermin",
        allergies: "Allergien oder besondere Anforderungen",
        message: "Erzähl mir von deinen Wünschen",
        namePlaceholder: "Deinen Namen eingeben",
        emailPlaceholder: "Deine E-Mail eingeben",
        phonePlaceholder: "Deine Telefonnummer eingeben",
        peoplePlaceholder: "Z. B. 12",
        allergiesPlaceholder: "Bitte Allergien angeben",
        messagePlaceholder: "Beschreibe gerne Geschmack, Farben, Dekoration und weitere Wünsche...",
        other: "Andere",
        submit: "Anfrage senden ♡",
        sending: "Deine Anfrage wird gesendet...",
        success: "Vielen Dank für deine Anfrage! Ich melde mich so bald wie möglich ♡",
        error: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
        networkError: "Die Anfrage konnte nicht gesendet werden. Bitte versuche es später erneut.",

        footer: "© 2026 Nicoletas Kager. Alle Rechte vorbehalten.",
        footerText: "Hausgemachte Kuchen mit Liebe."
    },

    ro: {
        nav: ["Acasă", "Prăjiturile mele", "Despre mine", "Galerie", "Comandă un tort"],
        heroLabel: "♡ Făcute de casă cu dragoste ♡",
        heroTitle: "Momente dulci",
        heroSubtitle: "încep cu o prăjitură",
        heroText: "Bine ai venit la Nicoletas Kager! Aici găsești prăjituri de casă, pregătite cu dragoste și atenție la detalii. Perfecte pentru zile de naștere, petreceri și momente speciale din viață.",
        heroButton: "Vezi prăjiturile mele ♡",

        servicesLabel: "♡ COPT CU DRAGOSTE",
        servicesTitle: "Prăjiturile mele",
        servicesIntro: "Prăjituri de casă pentru momentele mici și mari ale vieții.",
        birthday: "Torturi aniversare",
        birthdayText: "Torturi aniversare frumoase și delicioase, pregătite special pentru ziua ta.",
        cupcakes: "Brioșe",
        cupcakesText: "Brioșe dulci și pufoase, cu cremă delicioasă și detalii delicate.",
        party: "Torturi festive",
        partyText: "Torturi personalizate pentru sărbători și ocazii speciale.",

        aboutLabel: "♡ DESPRE NICOLETAS KAGER",
        aboutTitle: "Prăjituri de casă făcute cu dragoste și atenție la detalii.",
        aboutText1: "Bine ai venit la Nicoletas Kager! Îmi place să creez prăjituri delicioase de casă, care fac momentele speciale și mai memorabile.",
        aboutText2: "Fiecare prăjitură este pregătită cu grijă, creativitate și dragoste. Îmi doresc să creez ceva special pentru ocazia ta.",
        aboutButton: "Comandă prăjitura ta ♡",
        aboutHighlight: "Copt cu dragoste.",
        aboutHighlightText: "Detalii mici, momente dulci și prăjituri făcute din suflet.",

        galleryLabel: "♡ CEVA DULCE PENTRU PRIVIT",
        galleryTitle: "Galeria mea de prăjituri",
        galleryIntro: "Găsește inspirație pentru următoarea ta prăjitură și descoperă posibilitățile.",
        sweetMoments: "MOMENTE DULCI",
        littleTreats: "MICI DELICII",
        specialOccasions: "OCAZII SPECIALE",
        galleryBirthdayText: "Torturi aniversare personalizate, cu detalii frumoase și arome delicioase.",
        galleryCupcakeText: "Brioșe delicioase cu cremă fină, culori frumoase și detalii dulci.",
        galleryPartyText: "Torturi frumoase pentru petreceri, sărbători și momente speciale.",
        orderBirthday: "Comandă un tort aniversar ♡",
        orderCupcakes: "♡ Comandă brioșe și multe altele ♡",
        orderParty: "♡ Comandă un tort festiv ♡",

        orderingLabel: "♡ BINE DE ȘTIUT",
        orderingTitle: "Cum comanzi",
        orderingIntro: "Este ușor să comanzi ceva dulce pentru ziua ta specială.",
        orderEarly: "Comandă din timp",
        orderEarlyText: "Te rugăm să comanzi cu cel puțin 14 zile înainte de data dorită pentru ridicare.",
        orderWishes: "Spune-mi ce îți dorești",
        orderWishesText: "Descrie prăjitura dorită, culorile și detaliile la care visezi.",
        orderDetails: "Stabilim detaliile",
        orderDetailsText: "Comanda este confirmată numai după ce stabilim toate detaliile.",

        contactLabel: "♡ HAI SĂ CREĂM CEVA DULCE ♡",
        contactTitle: "Comandă prăjitura ta",
        contactIntro: "Ai o ocazie specială? Trimite-mi dorințele tale și vom găsi prăjitura perfectă pentru tine.",
        name: "Numele tău",
        email: "Adresa ta de e-mail",
        phone: "Număr de telefon",
        cakeQuestion: "Ce fel de prăjitură dorești?",
        chooseCake: "Alege o prăjitură",
        people: "Pentru câte persoane?",
        date: "Data dorită pentru ridicare",
        allergies: "Alergii sau cerințe speciale",
        message: "Spune-mi ce îți dorești",
        namePlaceholder: "Scrie numele tău",
        emailPlaceholder: "Scrie adresa ta de e-mail",
        phonePlaceholder: "Scrie numărul tău de telefon",
        peoplePlaceholder: "De exemplu, 12",
        allergiesPlaceholder: "Menționează dacă există alergii",
        messagePlaceholder: "Descrie aromele, culorile, decorul și alte preferințe...",
        other: "Altceva",
        submit: "Trimite cererea de comandă ♡",
        sending: "Cererea ta se trimite...",
        success: "Îți mulțumesc pentru cerere! Îți voi răspunde cât mai curând ♡",
        error: "Ceva nu a funcționat. Te rugăm să încerci din nou.",
        networkError: "Cererea nu a putut fi trimisă. Te rugăm să încerci mai târziu.",

        footer: "© 2026 Nicoletas Kager. Toate drepturile rezervate.",
        footerText: "Prăjituri de casă făcute cu dragoste."
    }
};


/* =====================================
   4. CHANGE WEBSITE LANGUAGE
===================================== */

const languageSelect = document.getElementById("language-select");

function setText(selector, text) {
    const element = document.querySelector(selector);
    if (element) element.textContent = text;
}

function setPlaceholder(selector, text) {
    const element = document.querySelector(selector);
    if (element) element.placeholder = text;
}

function translateWebsite(language) {
    const t = translations[language];

    if (!t) return;

    currentLanguage = language;
    document.documentElement.lang = language;

    // Navigation
    navigationLinks.forEach(function(link, index) {
        link.textContent = t.nav[index];
    });

    // Homepage
    setText(".hero-label", t.heroLabel);
    setText(".hero h1", t.heroTitle);
    setText(".hero h1 span", t.heroSubtitle);
    setText(".hero-description", t.heroText);
    setText(".hero-button", t.heroButton);

    // My cakes
    setText("#services .section-heading > p:first-child", t.servicesLabel);
    setText("#services h2", t.servicesTitle);
    setText("#services .section-heading > p:last-child", t.servicesIntro);

    const serviceCards = document.querySelectorAll("#services .service-card");
    const serviceTitles = [t.birthday, t.cupcakes, t.party];
    const serviceTexts = [t.birthdayText, t.cupcakesText, t.partyText];

    serviceCards.forEach(function(card, index) {
        setText.call(null, "#services .service-card:nth-child(" + (index + 1) + ") h3", serviceTitles[index]);
        const paragraph = card.querySelector("p");
        if (paragraph) paragraph.textContent = serviceTexts[index];
    });

    // About
    setText(".about-label", t.aboutLabel);
    setText(".about-content h2", t.aboutTitle);

    const aboutParagraphs = document.querySelectorAll(".about-content > p:not(.about-label)");
    if (aboutParagraphs[0]) aboutParagraphs[0].textContent = t.aboutText1;
    if (aboutParagraphs[1]) aboutParagraphs[1].textContent = t.aboutText2;

    setText(".about-button", t.aboutButton);
    setText(".about-highlight h3", t.aboutHighlight);
    setText(".about-highlight p", t.aboutHighlightText);

    // Gallery
    setText("#projects .section-heading > p:first-child", t.galleryLabel);
    setText("#projects h2", t.galleryTitle);
    setText("#projects .section-heading > p:last-child", t.galleryIntro);

    const projectCards = document.querySelectorAll(".project-card");

    const galleryCategories = [t.sweetMoments, t.littleTreats, t.specialOccasions];
    const galleryTitles = [t.birthday, t.cupcakes, t.party];
    const galleryTexts = [t.galleryBirthdayText, t.galleryCupcakeText, t.galleryPartyText];
    const galleryLinks = [t.orderBirthday, t.orderCupcakes, t.orderParty];

    projectCards.forEach(function(card, index) {
        setText.call(null, ".project-card:nth-child(" + (index + 1) + ") .project-visual span",
            [t.birthday + " 🎂", t.cupcakes + " 🧁", t.party + " 💜"][index]);

        const category = card.querySelector(".project-category");
        const heading = card.querySelector("h3");
        const paragraphs = card.querySelectorAll("p");
        const link = card.querySelector(".project-link");

        if (category) category.textContent = galleryCategories[index];
        if (heading) heading.textContent = galleryTitles[index];
        if (paragraphs[1]) paragraphs[1].textContent = galleryTexts[index];
        if (link) link.textContent = galleryLinks[index];
    });

    // Ordering information
    setText("#ordering-info .section-heading > p:first-child", t.orderingLabel);
    setText("#ordering-info h2", t.orderingTitle);
    setText("#ordering-info .section-heading > p:last-child", t.orderingIntro);

    const orderingCards = document.querySelectorAll("#ordering-info .service-card");
    const orderingTitles = [t.orderEarly, t.orderWishes, t.orderDetails];
    const orderingTexts = [t.orderEarlyText, t.orderWishesText, t.orderDetailsText];

    orderingCards.forEach(function(card, index) {
        const heading = card.querySelector("h3");
        const paragraph = card.querySelector("p");

        if (heading) heading.textContent = orderingTitles[index];
        if (paragraph) paragraph.textContent = orderingTexts[index];
    });

    // Contact form
    setText("#contact .section-heading > p:first-child", t.contactLabel);
    setText("#contact h2", t.contactTitle);
    setText("#contact .section-heading > p:last-child", t.contactIntro);

    const labelTexts = {
        name: t.name,
        email: t.email,
        phone: t.phone,
        cake: t.cakeQuestion,
        people: t.people,
        date: t.date,
        allergies: t.allergies,
        message: t.message
    };

    Object.keys(labelTexts).forEach(function(id) {
        const label = document.querySelector('label[for="' + id + '"]');
        if (label) label.textContent = labelTexts[id];
    });

    setPlaceholder("#name", t.namePlaceholder);
    setPlaceholder("#email", t.emailPlaceholder);
    setPlaceholder("#phone", t.phonePlaceholder);
    setPlaceholder("#people", t.peoplePlaceholder);
    setPlaceholder("#allergies", t.allergiesPlaceholder);
    setPlaceholder("#message", t.messagePlaceholder);

    const cakeSelect = document.getElementById("cake");

    if (cakeSelect) {
        cakeSelect.options[0].textContent = t.chooseCake;
        cakeSelect.options[1].textContent = t.birthday;
        cakeSelect.options[2].textContent = t.cupcakes;
        cakeSelect.options[3].textContent = t.party;
        cakeSelect.options[4].textContent = t.other;
    }

    setText('#contact-form button[type="submit"]', t.submit);

    // Footer
    const footerParagraphs = document.querySelectorAll("footer p");
    if (footerParagraphs[0]) footerParagraphs[0].textContent = t.footer;
    if (footerParagraphs[1]) footerParagraphs[1].textContent = t.footerText;

    // Theme button
    updateThemeButton(document.body.classList.contains("dark-mode"));
}

// Remember the selected language

languageSelect.addEventListener("change", function() {
    const selectedLanguage = languageSelect.value;

    localStorage.setItem("nicoletas-language", selectedLanguage);

    translateWebsite(selectedLanguage);
});


// Load the saved language when the website opens

const savedLanguage = localStorage.getItem("nicoletas-language") || "da";

languageSelect.value = savedLanguage;

translateWebsite(savedLanguage);


/* =====================================
   5. CAKE ORDER FORM
===================================== */

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const t = translations[currentLanguage];

    formStatus.textContent = t.sending;

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {
            formStatus.textContent = t.success;
            contactForm.reset();
        } else {
            formStatus.textContent = t.error;
        }

    } catch (error) {
        formStatus.textContent = t.networkError;
    }
});
