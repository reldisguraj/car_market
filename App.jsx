import { useState, useEffect, useRef, useCallback } from "react";

// ─── TRANSLATIONS ───────────────────────────────────────────────────────────
const T = {
  sq: {
    slogan: "Çdo rrotë takon rrugën e Ballkanit",
    search: "Kërko mjetin tënd",
    allBrands: "Të gjitha markat",
    allModels: "Të gjitha modelet",
    location: "Qyteti / Kodi Postar",
    maxPrice: "Çmimi max (€)",
    searchBtn: "Kërko",
    featuredTitle: "Ofertat kryesore",
    popularBrands: "Markat e preferuara",
    popularModels: "Modelet e preferuara",
    popularUsed: "Makinat e preferuara të përdorura",
    regional: "Rajonale",
    dealersTitle: "Tregtarët tanë",
    vehicles: "Automjete",
    dealers: "Tregtarë",
    satisfaction: "Kënaqësi klientësh",
    signIn: "Hyr",
    register: "Regjistrohu",
    signOut: "Dilni",
    dashboard: "Paneli",
    favorites: "Të preferuarat",
    compare: "Krahaso",
    found: "automjete gjetur",
    filters: "Filtrat",
    fuel: "Karburanti",
    body: "Karroseria",
    transmission: "Marshet",
    condition: "Gjendja",
    priceRange: "Çmimi (€)",
    yearRange: "Viti i prodhimit",
    maxMileage: "Km maksimale",
    color: "Ngjyra",
    resetFilters: "Fshi filtrat",
    sortBy: "Rendit sipas",
    relevance: "Relevanës",
    priceAsc: "Çmimi: ulët → lart",
    priceDesc: "Çmimi: lart → ulët",
    mileageSort: "Kilometrazhi",
    newest: "Më të rejat",
    oldest: "Më të vjetrat",
    new: "I ri",
    used: "I përdorur",
    year: "Viti",
    mileage: "Km",
    power: "Fuqi",
    location2: "Vendndodhja",
    contact: "Kontakto tregtarin",
    call: "Telefono",
    testDrive: "Kërko provë",
    requestSent: "Kërkesa u dërgua!",
    dealerContact: "Tregtari do të kontaktojë së shpejti.",
    share: "Shpërndaj",
    report: "Raporto",
    similarCars: "Automjete të ngjashme",
    financing: "Kalkulatori i financimit",
    monthlyRate: "Kësti mujor (rreth)",
    perMonth: "/muaj",
    duration: "Kohëzgjatja",
    months: "muaj",
    interestRate: "Norma e interesit",
    specs: "Të dhënat teknike",
    features: "Pajisjet",
    description: "Përshkrimi",
    noResults: "Asnjë automjet nuk u gjet",
    tryDifferent: "Provoni kritere të tjera filtrimi",
    discoverVehicles: "Zbuloni automjete",
    loginTitle: "Hyr në llogari",
    welcomeBack: "Mirë se u kthyet në Rrokolo",
    email: "Email",
    password: "Fjalëkalimi",
    wrongCredentials: "Email ose fjalëkalim i gabuar.",
    demoAccounts: "Llogaritë demo:",
    createAccount: "Krijo llogari",
    alreadyHave: "Keni llogari?",
    noAccount: "Nuk keni llogari?",
    buyer: "Blerës",
    seller: "Tregtarë",
    name: "Emri",
    company: "Emri i firmës",
    vat: "Nr. TVSH",
    address: "Adresa",
    phone: "Telefoni",
    regSuccess: "Regjistrimi u krye!",
    dealerPending: "Llogaria juaj e tregtarit do të verifikohet nga administratori.",
    canLogin: "Tani mund të hyni.",
    toLogin: "Drejt hyrjes →",
    overview: "Pasqyra",
    listings: "Njoftimet",
    addListing: "Shto njoftim",
    inquiries: "Kërkesat",
    analytics: "Analitika",
    activeListing: "Njoftime aktive",
    weeklyViews: "Shikime javore",
    newInquiries: "Kërkesa të reja",
    avgPrice: "Çmimi mesatar",
    active: "Aktiv",
    pending: "Në pritje",
    view: "Shiko",
    delete: "Fshi",
    publishListing: "Publiko njoftimin",
    cancel: "Anulo",
    required: "Fushë e detyrueshme",
    listingTitle: "Titulli i njoftimit",
    enterDesc: "Shkruani përshkrimin e automjetit...",
    uploadImages: "Ngarko fotografi (min. 3)",
    imgFormats: "PNG, JPG deri 10MB",
    listingCreated: "Njoftimi u krijua me sukses!",
    dealerDashboard: "Paneli i Tregtarit",
    adminPanel: "Paneli i Administratorit",
    allListings: "Të gjitha njoftimet",
    users: "Përdoruesit",
    dealersMenu: "Tregtarët",
    moderation: "Moderimi",
    totalListings: "Njoftime gjithsej",
    totalUsers: "Përdorues",
    totalDealers: "Tregtarë",
    pendingApproval: "Në pritje miratimi",
    pendingDealers: "Tregtarë që presin miratim",
    noPending: "Asnjë kërkesë në pritje",
    approve: "Mirato",
    reject: "Refuzo",
    ban: "Blloko",
    remove: "Hiq",
    since: "Prej",
    approved: "Miratuar",
    noContent: "Asnjë përmbajtje për moderim",
    contentReviewed: "Të gjitha raportimet janë shqyrtuar.",
    myAccount: "Llogaria ime",
    memberSince: "Anëtar që prej",
    quickAccess: "Qasje e shpejtë",
    myFavs: "Të preferuarat e mia",
    startSearch: "Fillo kërkimin",
    favsTitle: "Të preferuarat",
    noFavs: "Asnjë automjet i preferuar",
    compareTitle: "Krahaso automjetet",
    min2Cars: "Zgjidhni të paktën 2 automjete për krahasim",
    selectVehicles: "Zgjidhni automjete",
    ourDealers: "Tregtarët tanë",
    seeListings: "Shiko njoftimet",
    priceInsights: "Analizat e çmimeve",
    avgMarket: "Çmimi mesatar i tregut",
    belowMarket: "nën çmimin e tregut",
    aboveMarket: "mbi çmimin e tregut",
    fairPrice: "Çmim i drejtë",
    goodDeal: "Marrëveshje e mirë",
    highPrice: "Çmim i lartë",
    savedSearches: "Kërkimet e ruajtura",
    saveSearch: "Ruaj kërkimin",
    savedSearchesTitle: "Kërkimet e mia të ruajtura",
    noSavedSearches: "Asnjë kërkim i ruajtur",
    chatWith: "Bisedo me tregtarin",
    sendMessage: "Dërgo mesazh",
    typeMessage: "Shkruani mesazhin...",
    verifiedDealer: "Tregtar i verifikuar",
    notVerified: "Nuk është verifikuar",
    aboutUs: "Rreth nesh",
    buying: "Blerja",
    selling: "Shitja",
    privacy: "Privatësia",
    contactUs: "Na kontaktoni",
    aboutText: "Rrokolo është platforma kryesore e automjeteve në Ballkan. Ne lidhim blerësit dhe shitësit me transparencë dhe besim.",
    buyingText: "Gjeni automjetin tuaj të ëndrrave nga mijëra oferta. Filtro, krahaso dhe kontakto tregtarin direkt.",
    sellingText: "Shisni automjetin tuaj shpejt dhe lehtë. Krijimi i njoftimit është falas dhe arrin mijëra blerës potencialë.",
    privacyText: "Privatësia juaj është prioriteti ynë. Të dhënat tuaja mbrohen sipas standardeve europiane GDPR.",
    contactText: "Na shkruani në info@rrokolo.com ose telefononi +355 69 XXX XXXX. Jemi këtu çdo ditë 08:00–20:00.",
    heroStats1: "Automjete",
    heroStats2: "Tregtarë",
    heroStats3: "Kënaqësi",
    bodyCategories: "Kategoritë e automjeteve",
    forSale: "në shitje",
  },
  en: {
    slogan: "Where every wheel meets the road of the Balkans",
    search: "Find your vehicle",
    allBrands: "All brands",
    allModels: "All models",
    location: "City / ZIP",
    maxPrice: "Max price (€)",
    searchBtn: "Search",
    featuredTitle: "Top offers",
    popularBrands: "Popular brands",
    popularModels: "Popular models",
    popularUsed: "Popular used cars",
    regional: "Regional",
    dealersTitle: "Our dealers",
    vehicles: "Vehicles",
    dealers: "Dealers",
    satisfaction: "Customer satisfaction",
    signIn: "Sign in",
    register: "Register",
    signOut: "Sign out",
    dashboard: "Dashboard",
    favorites: "Favorites",
    compare: "Compare",
    found: "vehicles found",
    filters: "Filters",
    fuel: "Fuel",
    body: "Body type",
    transmission: "Transmission",
    condition: "Condition",
    priceRange: "Price (€)",
    yearRange: "Year",
    maxMileage: "Max mileage",
    color: "Color",
    resetFilters: "Reset filters",
    sortBy: "Sort by",
    relevance: "Relevance",
    priceAsc: "Price: low → high",
    priceDesc: "Price: high → low",
    mileageSort: "Mileage",
    newest: "Newest first",
    oldest: "Oldest first",
    new: "New",
    used: "Used",
    year: "Year",
    mileage: "Mileage",
    power: "Power",
    location2: "Location",
    contact: "Contact dealer",
    call: "Call",
    testDrive: "Request test drive",
    requestSent: "Request sent!",
    dealerContact: "The dealer will contact you shortly.",
    share: "Share",
    report: "Report",
    similarCars: "Similar vehicles",
    financing: "Financing calculator",
    monthlyRate: "Monthly rate (approx.)",
    perMonth: "/month",
    duration: "Duration",
    months: "months",
    interestRate: "Interest rate",
    specs: "Specifications",
    features: "Features",
    description: "Description",
    noResults: "No vehicles found",
    tryDifferent: "Try different filter criteria",
    discoverVehicles: "Discover vehicles",
    loginTitle: "Sign in",
    welcomeBack: "Welcome back to Rrokolo",
    email: "Email",
    password: "Password",
    wrongCredentials: "Wrong email or password.",
    demoAccounts: "Demo accounts:",
    createAccount: "Create account",
    alreadyHave: "Already have an account?",
    noAccount: "No account?",
    buyer: "Buyer",
    seller: "Dealer",
    name: "Name",
    company: "Company name",
    vat: "VAT number",
    address: "Address",
    phone: "Phone",
    regSuccess: "Registration complete!",
    dealerPending: "Your dealer account will be verified by the admin.",
    canLogin: "You can now sign in.",
    toLogin: "Go to sign in →",
    overview: "Overview",
    listings: "Listings",
    addListing: "Add listing",
    inquiries: "Inquiries",
    analytics: "Analytics",
    activeListing: "Active listings",
    weeklyViews: "Weekly views",
    newInquiries: "New inquiries",
    avgPrice: "Average price",
    active: "Active",
    pending: "Pending",
    view: "View",
    delete: "Delete",
    publishListing: "Publish listing",
    cancel: "Cancel",
    required: "Required field",
    listingTitle: "Listing title",
    enterDesc: "Enter vehicle description...",
    uploadImages: "Upload images (min. 3)",
    imgFormats: "PNG, JPG up to 10MB",
    listingCreated: "Listing created successfully!",
    dealerDashboard: "Dealer Dashboard",
    adminPanel: "Admin Panel",
    allListings: "All listings",
    users: "Users",
    dealersMenu: "Dealers",
    moderation: "Moderation",
    totalListings: "Total listings",
    totalUsers: "Users",
    totalDealers: "Dealers",
    pendingApproval: "Pending approval",
    pendingDealers: "Dealers awaiting approval",
    noPending: "No pending requests",
    approve: "Approve",
    reject: "Reject",
    ban: "Ban",
    remove: "Remove",
    since: "Since",
    approved: "Approved",
    noContent: "No content to moderate",
    contentReviewed: "All reports have been reviewed.",
    myAccount: "My account",
    memberSince: "Member since",
    quickAccess: "Quick access",
    myFavs: "My favorites",
    startSearch: "Start search",
    favsTitle: "Favorites",
    noFavs: "No saved favorites",
    compareTitle: "Compare vehicles",
    min2Cars: "Select at least 2 vehicles to compare",
    selectVehicles: "Select vehicles",
    ourDealers: "Our dealers",
    seeListings: "View listings",
    priceInsights: "Price insights",
    avgMarket: "Average market price",
    belowMarket: "below market price",
    aboveMarket: "above market price",
    fairPrice: "Fair price",
    goodDeal: "Good deal",
    highPrice: "High price",
    savedSearches: "Saved searches",
    saveSearch: "Save search",
    savedSearchesTitle: "My saved searches",
    noSavedSearches: "No saved searches",
    chatWith: "Chat with dealer",
    sendMessage: "Send message",
    typeMessage: "Type a message...",
    verifiedDealer: "Verified dealer",
    notVerified: "Not verified",
    aboutUs: "About us",
    buying: "Buying",
    selling: "Selling",
    privacy: "Privacy",
    contactUs: "Contact",
    aboutText: "Rrokolo is the Balkans' leading vehicle marketplace. We connect buyers and sellers with transparency and trust.",
    buyingText: "Find your dream car from thousands of listings. Filter, compare and contact dealers directly.",
    sellingText: "Sell your vehicle fast and easy. Creating a listing is free and reaches thousands of potential buyers.",
    privacyText: "Your privacy is our priority. Your data is protected according to European GDPR standards.",
    contactText: "Write to us at info@rrokolo.com or call +355 69 XXX XXXX. We're here every day 08:00–20:00.",
    heroStats1: "Vehicles",
    heroStats2: "Dealers",
    heroStats3: "Satisfaction",
    bodyCategories: "Vehicle categories",
    forSale: "for sale",
  },
  sr: {
    slogan: "Gde svaki točak sreće put Balkana",
    search: "Pronađite svoje vozilo",
    allBrands: "Sve marke",
    allModels: "Svi modeli",
    location: "Grad / Poštanski broj",
    maxPrice: "Maks. cena (€)",
    searchBtn: "Pretraži",
    featuredTitle: "Top ponude",
    popularBrands: "Popularne marke",
    popularModels: "Popularni modeli",
    popularUsed: "Popularna polovna vozila",
    regional: "Regionalno",
    dealersTitle: "Naši dileri",
    vehicles: "Vozila",
    dealers: "Dileri",
    satisfaction: "Zadovoljstvo kupaca",
    signIn: "Prijavi se",
    register: "Registruj se",
    signOut: "Odjavi se",
    dashboard: "Kontrolna tabla",
    favorites: "Omiljeni",
    compare: "Uporedi",
    found: "vozila pronađena",
    filters: "Filteri",
    fuel: "Gorivo",
    body: "Tip karoserije",
    transmission: "Menjač",
    condition: "Stanje",
    priceRange: "Cena (€)",
    yearRange: "Godište",
    maxMileage: "Maks. kilometraža",
    color: "Boja",
    resetFilters: "Resetuj filtere",
    sortBy: "Sortiraj po",
    relevance: "Relevantnosti",
    priceAsc: "Cena: niža → viša",
    priceDesc: "Cena: viša → niža",
    mileageSort: "Kilometraža",
    newest: "Najnoviji",
    oldest: "Najstariji",
    new: "Novo",
    used: "Polovno",
    year: "Godina",
    mileage: "Kilometraža",
    power: "Snaga",
    location2: "Lokacija",
    contact: "Kontaktiraj dilera",
    call: "Pozovi",
    testDrive: "Zatraži test vožnju",
    requestSent: "Zahtev je poslat!",
    dealerContact: "Diler će vas uskoro kontaktirati.",
    share: "Podeli",
    report: "Prijavi",
    similarCars: "Slična vozila",
    financing: "Kalkulator finansiranja",
    monthlyRate: "Mesečna rata (otprilike)",
    perMonth: "/mesec",
    duration: "Trajanje",
    months: "meseci",
    interestRate: "Kamatna stopa",
    specs: "Tehnički podaci",
    features: "Oprema",
    description: "Opis",
    noResults: "Nije pronađeno nijedno vozilo",
    tryDifferent: "Pokušajte sa drugačijim kriterijumima",
    discoverVehicles: "Otkrijte vozila",
    loginTitle: "Prijava",
    welcomeBack: "Dobrodošli nazad na Rrokolo",
    email: "Email",
    password: "Lozinka",
    wrongCredentials: "Pogrešan email ili lozinka.",
    demoAccounts: "Demo nalozi:",
    createAccount: "Kreiraj nalog",
    alreadyHave: "Već imate nalog?",
    noAccount: "Nemate nalog?",
    buyer: "Kupac",
    seller: "Diler",
    name: "Ime",
    company: "Naziv firme",
    vat: "PIB broj",
    address: "Adresa",
    phone: "Telefon",
    regSuccess: "Registracija je uspešna!",
    dealerPending: "Vaš dilerski nalog će biti verifikovan od strane administratora.",
    canLogin: "Sada se možete prijaviti.",
    toLogin: "Idi na prijavu →",
    overview: "Pregled",
    listings: "Oglasi",
    addListing: "Dodaj oglas",
    inquiries: "Upiti",
    analytics: "Analitika",
    activeListing: "Aktivni oglasi",
    weeklyViews: "Nedeljni pregledi",
    newInquiries: "Novi upiti",
    avgPrice: "Prosečna cena",
    active: "Aktivan",
    pending: "Na čekanju",
    view: "Pogledaj",
    delete: "Obriši",
    publishListing: "Objavi oglas",
    cancel: "Otkaži",
    required: "Obavezno polje",
    listingTitle: "Naslov oglasa",
    enterDesc: "Unesite opis vozila...",
    uploadImages: "Otpremi fotografije (min. 3)",
    imgFormats: "PNG, JPG do 10MB",
    listingCreated: "Oglas je uspešno kreiran!",
    dealerDashboard: "Dilerska kontrolna tabla",
    adminPanel: "Admin panel",
    allListings: "Svi oglasi",
    users: "Korisnici",
    dealersMenu: "Dileri",
    moderation: "Moderacija",
    totalListings: "Ukupno oglasa",
    totalUsers: "Korisnici",
    totalDealers: "Dileri",
    pendingApproval: "Na čekanju odobrenja",
    pendingDealers: "Dileri koji čekaju odobrenje",
    noPending: "Nema zahteva na čekanju",
    approve: "Odobri",
    reject: "Odbij",
    ban: "Blokiraj",
    remove: "Ukloni",
    since: "Od",
    approved: "Odobren",
    noContent: "Nema sadržaja za moderaciju",
    contentReviewed: "Sve prijave su pregledane.",
    myAccount: "Moj nalog",
    memberSince: "Član od",
    quickAccess: "Brzi pristup",
    myFavs: "Moji omiljeni",
    startSearch: "Započni pretragu",
    favsTitle: "Omiljeni",
    noFavs: "Nema sačuvanih omiljenih",
    compareTitle: "Uporedi vozila",
    min2Cars: "Izaberite najmanje 2 vozila za poređenje",
    selectVehicles: "Izaberite vozila",
    ourDealers: "Naši dileri",
    seeListings: "Pogledaj oglase",
    priceInsights: "Analiza cena",
    avgMarket: "Prosečna tržišna cena",
    belowMarket: "ispod tržišne cene",
    aboveMarket: "iznad tržišne cene",
    fairPrice: "Fer cena",
    goodDeal: "Dobra ponuda",
    highPrice: "Visoka cena",
    savedSearches: "Sačuvane pretrage",
    saveSearch: "Sačuvaj pretragu",
    savedSearchesTitle: "Moje sačuvane pretrage",
    noSavedSearches: "Nema sačuvanih pretraga",
    chatWith: "Razgovaraj sa dilerom",
    sendMessage: "Pošalji poruku",
    typeMessage: "Unesite poruku...",
    verifiedDealer: "Verifikovani diler",
    notVerified: "Nije verifikovan",
    aboutUs: "O nama",
    buying: "Kupovina",
    selling: "Prodaja",
    privacy: "Privatnost",
    contactUs: "Kontakt",
    aboutText: "Rrokolo je vodeći tržišni portal za vozila na Balkanu. Povezujemo kupce i prodavce sa transparentnošću i poverenjem.",
    buyingText: "Pronađite vozilo snova iz hiljada oglasa. Filtrirajte, poredite i kontaktirajte dilere direktno.",
    sellingText: "Prodajte vozilo brzo i lako. Kreiranje oglasa je besplatno i dostiže hiljade potencijalnih kupaca.",
    privacyText: "Vaša privatnost je naš prioritet. Vaši podaci su zaštićeni prema evropskim GDPR standardima.",
    contactText: "Pišite nam na info@rrokolo.com ili pozovite +355 69 XXX XXXX. Tu smo svaki dan 08:00–20:00.",
    heroStats1: "Vozila",
    heroStats2: "Dileri",
    heroStats3: "Zadovoljstvo",
    bodyCategories: "Kategorije vozila",
    forSale: "na prodaju",
  }
};

// ─── DATA ───────────────────────────────────────────────────────────────────
const BRANDS = ["Audi","BMW","Mercedes-Benz","Volkswagen","Ford","Toyota","Renault","Opel","Peugeot","Skoda","Seat","Hyundai","Kia","Nissan","Mazda","Volvo","Porsche","Tesla","Alfa Romeo","Fiat"];
const BRAND_LOGOS = {
  "Audi":"https://www.carlogos.org/car-logos/audi-logo.png",
  "BMW":"https://www.carlogos.org/car-logos/bmw-logo.png",
  "Mercedes-Benz":"https://www.carlogos.org/car-logos/mercedes-benz-logo.png",
  "Volkswagen":"https://www.carlogos.org/car-logos/volkswagen-logo.png",
  "Ford":"https://www.carlogos.org/car-logos/ford-logo.png",
  "Toyota":"https://www.carlogos.org/car-logos/toyota-logo.png",
  "Renault":"https://www.carlogos.org/car-logos/renault-logo.png",
  "Opel":"https://www.carlogos.org/car-logos/opel-logo.png",
  "Peugeot":"https://www.carlogos.org/car-logos/peugeot-logo.png",
  "Skoda":"https://www.carlogos.org/car-logos/skoda-logo.png",
  "Seat":"https://www.carlogos.org/car-logos/seat-logo.png",
  "Hyundai":"https://www.carlogos.org/car-logos/hyundai-logo.png",
  "Kia":"https://www.carlogos.org/car-logos/kia-logo.png",
  "Nissan":"https://www.carlogos.org/car-logos/nissan-logo.png",
  "Mazda":"https://www.carlogos.org/car-logos/mazda-logo.png",
  "Volvo":"https://www.carlogos.org/car-logos/volvo-logo.png",
  "Porsche":"https://www.carlogos.org/car-logos/porsche-logo.png",
  "Tesla":"https://www.carlogos.org/car-logos/tesla-logo.png",
  "Alfa Romeo":"https://www.carlogos.org/car-logos/alfa-romeo-logo.png",
  "Fiat":"https://www.carlogos.org/car-logos/fiat-logo.png",
};

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1400&q=90",
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1400&q=90",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=90",
  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1400&q=90",
  "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1400&q=90",
  "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1400&q=90",
];

const BODY_CATEGORIES = [
  { key:"SUV", icon:"🚙", label:"SUV & Pick-up", count:312 },
  { key:"Limousine", icon:"🚗", label:"Limousine", count:489 },
  { key:"Kombi", icon:"🚐", label:"Kombi", count:201 },
  { key:"Kleinwagen", icon:"🚘", label:"Kleinwagen", count:378 },
  { key:"Van", icon:"🚌", label:"Van & Kleinbus", count:95 },
  { key:"Coupe", icon:"🏎️", label:"Coupé", count:143 },
  { key:"Cabrio", icon:"🛻", label:"Cabrio", count:67 },
  { key:"Transporter", icon:"🚛", label:"Transporter", count:88 },
];

const POPULAR_MODELS = [
  { brand:"Volkswagen", model:"Golf", img:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300&q=80", count:234 },
  { brand:"BMW", model:"3er", img:"https://images.unsplash.com/photo-1617469767054-7870c1c3d7a7?w=300&q=80", count:187 },
  { brand:"Audi", model:"A4", img:"https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=300&q=80", count:156 },
  { brand:"Mercedes-Benz", model:"C-Klasse", img:"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=300&q=80", count:143 },
  { brand:"Toyota", model:"Corolla", img:"https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=300&q=80", count:121 },
  { brand:"Renault", model:"Clio", img:"https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=300&q=80", count:98 },
];

const MODELS_MAP = {
  "Audi":["A3","A4","A6","Q3","Q5","Q7","TT"],
  "BMW":["1er","3er","5er","X1","X3","X5","M3"],
  "Mercedes-Benz":["A-Klasse","C-Klasse","E-Klasse","GLC","GLE"],
  "Volkswagen":["Golf","Polo","Passat","Tiguan","T-Roc","ID.4"],
  "Ford":["Fiesta","Focus","Mustang","Puma","Kuga"],
  "Toyota":["Yaris","Corolla","RAV4","Land Cruiser","Prius"],
  "Tesla":["Model 3","Model S","Model Y","Cybertruck"],
  "Renault":["Clio","Megane","Kadjar","Duster","Zoe"],
};

const FUEL_TYPES = ["Benzin","Diesel","Elektro","Hybrid","Plug-in Hybrid","LPG"];
const TRANSMISSIONS = ["Schaltgetriebe","Automatik","Halbautomatik"];
const CONDITIONS = ["Neu","Gebraucht","Jahreswagen","Vorführfahrzeug"];
const COLORS_LIST = ["Schwarz","Weiß","Silber","Grau","Blau","Rot","Grün","Braun","Gelb","Orange"];
const REGIONS = ["Tiranë","Durrës","Shkodër","Vlorë","Elbasan","Korçë","Fier","Berat","Pristina","Sarajevo","Beograd","Skopje"];

let globalCars = [
  {id:1,title:"BMW M3 Competition xDrive",brand:"BMW",model:"3er",price:89900,year:2023,mileage:12000,fuel:"Benzin",transmission:"Automatik",power:510,body:"Limousine",condition:"Gebraucht",location:"Tiranë",color:"Blau",dealer:"Premium Motors SH.A.",dealerId:1,images:["https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80"],features:["Panoramadach","Sportsitze","Navigation","Klimaanlage"],description:"Top gepflegter BMW M3. Vollausstattung.",status:"active",doors:4,seats:5,emissionClass:"Euro 6",marketAvg:95000,verified:true},
  {id:2,title:"Audi Q5 40 TDI quattro S-line",brand:"Audi",model:"Q5",price:52400,year:2022,mileage:31000,fuel:"Diesel",transmission:"Automatik",power:204,body:"SUV",condition:"Gebraucht",location:"Durrës",color:"Schwarz",dealer:"Autohaus Ballkani",dealerId:2,images:["https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80"],features:["Schiebedach","Standheizung","LED","Leder"],description:"Unfallfreier Audi Q5 mit kompletter Ausstattung.",status:"active",doors:5,seats:5,emissionClass:"Euro 6",marketAvg:55000,verified:true},
  {id:3,title:"Mercedes-Benz GLC 300 4MATIC",brand:"Mercedes-Benz",model:"GLC",price:67800,year:2023,mileage:8500,fuel:"Benzin",transmission:"Automatik",power:258,body:"SUV",condition:"Gebraucht",location:"Tiranë",color:"Weiß",dealer:"Star Auto Tiranë",dealerId:3,images:["https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80"],features:["360° Kamera","Sitzheizung","Ambient Lighting"],description:"Fast neuwertiger GLC mit Top-Ausstattung.",status:"active",doors:5,seats:5,emissionClass:"Euro 6",marketAvg:65000,verified:true},
  {id:4,title:"Tesla Model 3 Long Range AWD",brand:"Tesla",model:"Model 3",price:43990,year:2022,mileage:28000,fuel:"Elektro",transmission:"Automatik",power:358,body:"Limousine",condition:"Gebraucht",location:"Pristina",color:"Rot",dealer:"Electric Balkans",dealerId:4,images:["https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80"],features:["Autopilot","Glasdach","Touchscreen"],description:"Elektroauto der Superlative.",status:"active",doors:4,seats:5,emissionClass:"Elektro",electricRange:580,marketAvg:47000,verified:false},
  {id:5,title:"Volkswagen Golf GTI Clubsport",brand:"Volkswagen",model:"Golf",price:38500,year:2023,mileage:5200,fuel:"Benzin",transmission:"Automatik",power:300,body:"Kleinwagen",condition:"Neu",location:"Sarajevo",color:"Weiß",dealer:"VW Centar Sarajevo",dealerId:5,images:["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80"],features:["Sportfahrwerk","Recaro Sitze","DCC"],description:"Der sportlichste Golf.",status:"active",doors:3,seats:4,emissionClass:"Euro 6",marketAvg:40000,verified:true},
  {id:6,title:"Toyota RAV4 Plug-in Hybrid",brand:"Toyota",model:"RAV4",price:48700,year:2023,mileage:3100,fuel:"Plug-in Hybrid",transmission:"Automatik",power:306,body:"SUV",condition:"Neu",location:"Beograd",color:"Silber",dealer:"Toyota Beograd",dealerId:6,images:["https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80"],features:["JBL Audio","Safety Sense","Digital Cockpit"],description:"Hybridtechnik der neuesten Generation.",status:"active",doors:5,seats:5,emissionClass:"Plug-in",electricRange:75,marketAvg:50000,verified:true},
  {id:7,title:"Renault Clio RS Line 1.0 TCe",brand:"Renault",model:"Clio",price:16900,year:2022,mileage:19000,fuel:"Benzin",transmission:"Schaltgetriebe",power:100,body:"Kleinwagen",condition:"Gebraucht",location:"Shkodër",color:"Grau",dealer:"Auto Shkodra",dealerId:7,images:["https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80"],features:["Navigation","Klimaanlage","Sitzheizung"],description:"Zuverlässiger Alltags-Clio.",status:"active",doors:5,seats:5,emissionClass:"Euro 6",marketAvg:15500,verified:false},
  {id:8,title:"BMW X5 xDrive40d M Sport",brand:"BMW",model:"X5",price:72000,year:2021,mileage:42000,fuel:"Diesel",transmission:"Automatik",power:340,body:"SUV",condition:"Gebraucht",location:"Skopje",color:"Schwarz",dealer:"Premium Macedonia",dealerId:8,images:["https://images.unsplash.com/photo-1617469767054-7870c1c3d7a7?w=800&q=80"],features:["Panorama","HUD","Harman Kardon","Laserlight"],description:"Top ausgestatteter X5.",status:"active",doors:5,seats:7,emissionClass:"Euro 6",marketAvg:75000,verified:true},
];

let globalFavorites = [];
let globalCompare = [];
let globalSavedSearches = [];

const USERS = [
  {id:1,name:"Andi Kelmendi",email:"user@test.com",password:"test",role:"user",favorites:[],createdAt:"2024-01-15"},
  {id:2,name:"Mirel Gashi",email:"dealer@test.com",password:"test",role:"dealer",dealerId:1,createdAt:"2023-06-10"},
  {id:3,name:"Admin Rrokolo",email:"admin@test.com",password:"test",role:"admin",createdAt:"2022-01-01"},
];

const DEALERS = [
  {id:1,companyName:"Premium Motors SH.A.",logo:"PM",address:"Rr. Elbasanit 12, Tiranë",phone:"+355 69 123456",approved:true,rating:4.8,listings:23,since:"2018",verified:true,description:"Tregtar i specializuar BMW dhe Audi."},
  {id:2,companyName:"Autohaus Ballkani",logo:"AB",address:"Bulevardi Dëshmorët, Durrës",phone:"+355 68 654321",approved:true,rating:4.5,listings:47,since:"2015",verified:true,description:"Automjete gjermane me garanci."},
  {id:3,companyName:"Star Auto Tiranë",logo:"SA",address:"Rr. Kavajës 88, Tiranë",phone:"+355 69 888777",approved:true,rating:4.9,listings:31,since:"2012",verified:true,description:"Mercedes dhe Porsche dealer zyrtar."},
  {id:4,companyName:"Electric Balkans",logo:"EB",address:"Rr. UÇK 5, Pristina",phone:"+383 44 777888",approved:true,rating:4.2,listings:12,since:"2021",verified:false,description:"Specializuar në automjete elektrike."},
];

const CHAT_INIT = [
  {from:"dealer",text:"Mirë se erdhët! Si mund t'ju ndihmoj?",time:"09:41"},
];

// ─── HELPERS ────────────────────────────────────────────────────────────────
const fmtPrice = p => new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(p);
const fmtKm = m => new Intl.NumberFormat("de-DE").format(m)+" km";

// ─── DESIGN TOKENS ──────────────────────────────────────────────────────────
const C = {
  red:"#E03131",
  redDark:"#C92A2A",
  redLight:"#fff5f5",
  dark:"#0f1117",
  darker:"#080a0f",
  mid:"#1c2030",
  card:"#ffffff",
  border:"#e9ecef",
  borderDark:"#dee2e6",
  text:"#1a1a2e",
  muted:"#6c757d",
  light:"#f8f9fa",
  gold:"#f59f00",
  green:"#2f9e44",
  blue:"#1971c2",
};

// ─── TINY COMPONENTS ────────────────────────────────────────────────────────
const Btn = ({children,onClick,v="primary",sz="md",style:s={}})=>{
  const base={cursor:"pointer",border:"none",borderRadius:6,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all 0.15s",display:"inline-flex",alignItems:"center",gap:6,letterSpacing:"0.01em"};
  const sizes={sm:{padding:"6px 14px",fontSize:12},md:{padding:"10px 20px",fontSize:14},lg:{padding:"13px 28px",fontSize:15}};
  const vars={primary:{background:C.red,color:"#fff"},outline:{background:"transparent",color:C.red,border:`1.5px solid ${C.red}`},ghost:{background:"transparent",color:C.muted,border:`1px solid ${C.border}`},dark:{background:C.dark,color:"#fff"},green:{background:C.green,color:"#fff"},white:{background:"rgba(255,255,255,0.15)",color:"#fff",border:"1.5px solid rgba(255,255,255,0.3)",backdropFilter:"blur(8px)"}};
  return <button onClick={onClick} style={{...base,...sizes[sz],...vars[v],...s}}>{children}</button>;
};

const Inp = ({label,value,onChange,type="text",placeholder,err,style:s={}})=>(
  <div style={{display:"flex",flexDirection:"column",gap:4}}>
    {label&&<label style={{fontSize:12,color:C.muted,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",textTransform:"uppercase",letterSpacing:"0.05em"}}>{label}</label>}
    <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
      style={{padding:"9px 12px",border:`1.5px solid ${err?C.red:C.border}`,borderRadius:6,fontSize:14,fontFamily:"'Plus Jakarta Sans',sans-serif",outline:"none",background:"#fff",color:C.text,...s}} />
    {err&&<span style={{fontSize:11,color:C.red,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{err}</span>}
  </div>
);

const Sel = ({label,value,onChange,options,placeholder})=>(
  <div style={{display:"flex",flexDirection:"column",gap:4}}>
    {label&&<label style={{fontSize:11,color:C.muted,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",textTransform:"uppercase",letterSpacing:"0.05em"}}>{label}</label>}
    <select value={value} onChange={e=>onChange(e.target.value)} style={{padding:"9px 12px",border:`1.5px solid ${C.border}`,borderRadius:6,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",background:"#fff",color:C.text,cursor:"pointer",outline:"none"}}>
      <option value="">{placeholder||"—"}</option>
      {options.map(o=><option key={o.value||o} value={o.value||o}>{o.label||o}</option>)}
    </select>
  </div>
);

const Badge = ({children,color=C.red,bg})=>(
  <span style={{background:bg||color+"18",color,fontSize:11,fontWeight:700,padding:"3px 8px",borderRadius:20,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"0.03em"}}>{children}</span>
);

const Stars = ({rating})=>(
  <span style={{color:C.gold,fontSize:13}}>
    {"★".repeat(Math.floor(rating))}{"☆".repeat(5-Math.floor(rating))}
    <span style={{color:C.muted,fontSize:12,marginLeft:4,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{rating}</span>
  </span>
);

// ─── PRICE INSIGHT BADGE ─────────────────────────────────────────────────────
const PriceInsight = ({car,t})=>{
  if(!car.marketAvg) return null;
  const diff = car.price - car.marketAvg;
  const pct = Math.abs(Math.round(diff/car.marketAvg*100));
  if(diff < -2000) return <Badge color={C.green} bg={C.green+"15"}>💚 {pct}% {t.belowMarket}</Badge>;
  if(diff > 3000)  return <Badge color={C.red} bg={C.red+"15"}>⬆ {pct}% {t.aboveMarket}</Badge>;
  return <Badge color={C.blue} bg={C.blue+"15"}>✓ {t.fairPrice}</Badge>;
};

// ─── CAR CARD ────────────────────────────────────────────────────────────────
const CarCard = ({car,onFav,isFav,onView,onCompare,inCompare,t})=>{
  const [imgErr,setImgErr]=useState(false);
  return (
    <div onClick={()=>onView(car)} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,overflow:"hidden",cursor:"pointer",transition:"box-shadow 0.2s,transform 0.2s",boxShadow:"0 1px 6px rgba(0,0,0,0.07)"}}
      onMouseEnter={e=>{e.currentTarget.style.boxShadow="0 8px 28px rgba(0,0,0,0.13)";e.currentTarget.style.transform="translateY(-3px)"}}
      onMouseLeave={e=>{e.currentTarget.style.boxShadow="0 1px 6px rgba(0,0,0,0.07)";e.currentTarget.style.transform="translateY(0)"}}>
      <div style={{position:"relative",height:196,overflow:"hidden",background:C.light}}>
        {!imgErr
          ?<img src={car.images[0]} alt={car.title} onError={()=>setImgErr(true)} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
          :<div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100%",fontSize:48}}>🚗</div>}
        <div style={{position:"absolute",top:10,left:10,display:"flex",gap:5,flexWrap:"wrap"}}>
          <Badge color={car.condition==="Neu"?C.green:C.muted}>{car.condition}</Badge>
          {car.verified&&<Badge color={C.blue}>✓ Verified</Badge>}
        </div>
        <button onClick={e=>{e.stopPropagation();onFav(car.id)}} style={{position:"absolute",top:10,right:10,background:"rgba(255,255,255,0.92)",border:"none",borderRadius:"50%",width:34,height:34,cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.15)"}}>
          {isFav?"❤️":"🤍"}
        </button>
        <div style={{position:"absolute",bottom:10,left:10}}><PriceInsight car={car} t={t}/></div>
      </div>
      <div style={{padding:"14px 16px"}}>
        <div style={{fontSize:20,fontWeight:800,color:C.red,marginBottom:2,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-0.5px"}}>{fmtPrice(car.price)}</div>
        <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:8,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{car.title}</div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10}}>
          {[["📅",car.year],["🛣️",fmtKm(car.mileage)],["⛽",car.fuel],["⚙️",car.transmission]].map(([i,v],k)=>(
            <span key={k} style={{fontSize:11,color:C.muted,display:"flex",alignItems:"center",gap:3,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{i} {v}</span>
          ))}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:`1px solid ${C.border}`,paddingTop:10}}>
          <span style={{fontSize:11,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:160}}>📍 {car.location} · {car.dealer}</span>
          <button onClick={e=>{e.stopPropagation();onCompare(car)}} style={{background:inCompare?C.red+"18":"transparent",border:`1px solid ${inCompare?C.red:C.border}`,borderRadius:4,padding:"3px 8px",fontSize:11,cursor:"pointer",color:inCompare?C.red:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:600,flexShrink:0}}>
            {inCompare?"✓":"+"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── HERO SLIDER ────────────────────────────────────────────────────────────
const HeroSlider = ()=>{
  const [idx,setIdx]=useState(0);
  useEffect(()=>{const t=setInterval(()=>setIdx(i=>(i+1)%HERO_IMAGES.length),5000);return()=>clearInterval(t);},[]);
  return (
    <div style={{position:"absolute",inset:0,zIndex:0}}>
      {HERO_IMAGES.map((src,i)=>(
        <div key={i} style={{position:"absolute",inset:0,transition:"opacity 1.8s ease-in-out",opacity:i===idx?1:0}}>
          <img src={src} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} onError={()=>{}}/>
        </div>
      ))}
      <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom, rgba(10,10,20,0.72) 0%, rgba(10,10,20,0.55) 50%, rgba(10,10,20,0.8) 100%)"}}/>
    </div>
  );
};

// ─── SEARCH BAR ─────────────────────────────────────────────────────────────
const SearchBar = ({onSearch,t})=>{
  const [brand,setBrand]=useState("");
  const [model,setModel]=useState("");
  const [loc,setLoc]=useState("");
  const [pmax,setPmax]=useState("");
  return (
    <div style={{background:"rgba(255,255,255,0.96)",backdropFilter:"blur(16px)",borderRadius:14,padding:"20px 24px",boxShadow:"0 20px 60px rgba(0,0,0,0.3)"}}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr auto",gap:12,alignItems:"end"}}>
        <Sel label={t.allBrands} value={brand} onChange={setBrand} options={BRANDS} placeholder={t.allBrands}/>
        <Sel label={t.allModels} value={model} onChange={setModel} options={brand&&MODELS_MAP[brand]?MODELS_MAP[brand]:[]} placeholder={t.allModels}/>
        <Inp label={t.location} value={loc} onChange={setLoc} placeholder="Tiranë, Durrës..."/>
        <Inp label={t.maxPrice} value={pmax} onChange={setPmax} placeholder="50 000" type="number"/>
        <Btn sz="lg" onClick={()=>onSearch({brand,model,location:loc,priceMax:pmax})}>🔍 {t.searchBtn}</Btn>
      </div>
    </div>
  );
};

// ─── FILTER SIDEBAR ──────────────────────────────────────────────────────────
const FilterSidebar = ({filters,onChange,t})=>{
  const u=(k,v)=>onChange({...filters,[k]:v});
  return (
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20,position:"sticky",top:72}}>
      <div style={{fontSize:14,fontWeight:800,color:C.text,marginBottom:16,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-0.3px"}}>{t.filters}</div>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <Sel label={t.allBrands} value={filters.brand||""} onChange={v=>u("brand",v)} options={BRANDS}/>
        <Sel label={t.fuel} value={filters.fuel||""} onChange={v=>u("fuel",v)} options={FUEL_TYPES}/>
        <Sel label={t.body} value={filters.body||""} onChange={v=>u("body",v)} options={BODY_CATEGORIES.map(b=>b.key)}/>
        <Sel label={t.transmission} value={filters.transmission||""} onChange={v=>u("transmission",v)} options={TRANSMISSIONS}/>
        <Sel label={t.condition} value={filters.condition||""} onChange={v=>u("condition",v)} options={CONDITIONS}/>
        <div>
          <label style={{fontSize:11,color:C.muted,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",textTransform:"uppercase",letterSpacing:"0.05em"}}>{t.priceRange}</label>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:6}}>
            <input type="number" placeholder="Min" value={filters.priceMin||""} onChange={e=>u("priceMin",e.target.value)} style={{padding:"8px 10px",border:`1.5px solid ${C.border}`,borderRadius:6,fontSize:12,fontFamily:"'Plus Jakarta Sans',sans-serif",outline:"none"}}/>
            <input type="number" placeholder="Max" value={filters.priceMax||""} onChange={e=>u("priceMax",e.target.value)} style={{padding:"8px 10px",border:`1.5px solid ${C.border}`,borderRadius:6,fontSize:12,fontFamily:"'Plus Jakarta Sans',sans-serif",outline:"none"}}/>
          </div>
        </div>
        <div>
          <label style={{fontSize:11,color:C.muted,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",textTransform:"uppercase",letterSpacing:"0.05em"}}>{t.yearRange}</label>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:6}}>
            <input type="number" placeholder="Von" value={filters.yearMin||""} onChange={e=>u("yearMin",e.target.value)} style={{padding:"8px 10px",border:`1.5px solid ${C.border}`,borderRadius:6,fontSize:12,fontFamily:"'Plus Jakarta Sans',sans-serif",outline:"none"}}/>
            <input type="number" placeholder="Bis" value={filters.yearMax||""} onChange={e=>u("yearMax",e.target.value)} style={{padding:"8px 10px",border:`1.5px solid ${C.border}`,borderRadius:6,fontSize:12,fontFamily:"'Plus Jakarta Sans',sans-serif",outline:"none"}}/>
          </div>
        </div>
        <Sel label={t.color} value={filters.color||""} onChange={v=>u("color",v)} options={COLORS_LIST}/>
        <Btn v="ghost" sz="sm" onClick={()=>onChange({})}>✕ {t.resetFilters}</Btn>
      </div>
    </div>
  );
};

// ─── CHAT WIDGET ─────────────────────────────────────────────────────────────
const ChatWidget = ({dealer,onClose,t,lang})=>{
  const [msgs,setMsgs]=useState(CHAT_INIT);
  const [input,setInput]=useState("");
  const endRef=useRef();
  useEffect(()=>endRef.current?.scrollIntoView({behavior:"smooth"}),[msgs]);
  const send=()=>{
    if(!input.trim())return;
    const userMsg={from:"user",text:input,time:new Date().toLocaleTimeString("sq-AL",{hour:"2-digit",minute:"2-digit"})};
    setMsgs(m=>[...m,userMsg]);
    setInput("");
    setTimeout(()=>{
      setMsgs(m=>[...m,{from:"dealer",text:lang==="sq"?"Faleminderit për mesazhin! Do ju kthejmë përgjigje sa më shpejt.":lang==="sr"?"Hvala na poruci! Odgovorićemo vam što pre.":"Thank you for your message! We'll get back to you shortly.",time:new Date().toLocaleTimeString("sq-AL",{hour:"2-digit",minute:"2-digit"})}]);
    },900);
  };
  return (
    <div style={{position:"fixed",bottom:24,right:24,width:340,background:"#fff",border:`1.5px solid ${C.border}`,borderRadius:16,boxShadow:"0 20px 60px rgba(0,0,0,0.2)",zIndex:300,overflow:"hidden"}}>
      <div style={{background:C.dark,padding:"14px 18px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <div style={{color:"#fff",fontWeight:700,fontSize:14,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.chatWith}</div>
          <div style={{color:"rgba(255,255,255,0.6)",fontSize:11,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{dealer}</div>
        </div>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.15)",border:"none",borderRadius:6,padding:"4px 8px",color:"#fff",cursor:"pointer",fontSize:13}}>✕</button>
      </div>
      <div style={{height:240,overflowY:"auto",padding:14,display:"flex",flexDirection:"column",gap:10}}>
        {msgs.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.from==="user"?"flex-end":"flex-start"}}>
            <div style={{background:m.from==="user"?C.red:C.light,color:m.from==="user"?"#fff":C.text,borderRadius:m.from==="user"?"12px 12px 2px 12px":"12px 12px 12px 2px",padding:"8px 12px",maxWidth:"78%",fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",boxShadow:"0 1px 4px rgba(0,0,0,0.08)"}}>
              {m.text}
              <div style={{fontSize:10,opacity:0.6,marginTop:4,textAlign:"right"}}>{m.time}</div>
            </div>
          </div>
        ))}
        <div ref={endRef}/>
      </div>
      <div style={{padding:12,borderTop:`1px solid ${C.border}`,display:"flex",gap:8}}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder={t.typeMessage}
          style={{flex:1,padding:"8px 12px",border:`1.5px solid ${C.border}`,borderRadius:8,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",outline:"none"}}/>
        <button onClick={send} style={{background:C.red,border:"none",borderRadius:8,padding:"8px 14px",color:"#fff",cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>↑</button>
      </div>
    </div>
  );
};

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
const Navbar = ({user,setPage,setUser,lang,setLang,t})=>{
  const [menu,setMenu]=useState(false);
  const langs=[["sq","🇦🇱 SQ"],["en","🇬🇧 EN"],["sr","🇷🇸 SR"]];
  return (
    <nav style={{background:C.darker,position:"sticky",top:0,zIndex:200,borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
      <div style={{maxWidth:1240,margin:"0 auto",padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",height:64}}>
        <div onClick={()=>setPage("home")} style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}}>
          <div style={{background:C.red,borderRadius:8,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:"#fff",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>R</div>
          <div>
            <span style={{color:"#fff",fontWeight:900,fontSize:22,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-1px"}}>Rrokolo</span>
            <span style={{display:"block",fontSize:9,color:"rgba(255,255,255,0.4)",fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"0.1em",textTransform:"uppercase",marginTop:-4}}>{t.slogan.split(" ").slice(0,4).join(" ")}…</span>
          </div>
        </div>
        <div style={{display:"flex",gap:4,alignItems:"center"}}>
          <button onClick={()=>setPage("search")} style={{background:"transparent",border:"none",color:"rgba(255,255,255,0.7)",cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:13,fontWeight:600,padding:"8px 12px"}}>
            {t.vehicles}
          </button>
          <button onClick={()=>setPage("dealers")} style={{background:"transparent",border:"none",color:"rgba(255,255,255,0.7)",cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:13,fontWeight:600,padding:"8px 12px"}}>
            {t.dealers}
          </button>
          <div style={{display:"flex",gap:2,background:"rgba(255,255,255,0.07)",borderRadius:8,padding:"3px 4px",marginLeft:4}}>
            {langs.map(([l,label])=>(
              <button key={l} onClick={()=>setLang(l)} style={{background:lang===l?"rgba(255,255,255,0.15)":"transparent",border:"none",color:lang===l?"#fff":"rgba(255,255,255,0.5)",cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:11,fontWeight:700,padding:"4px 8px",borderRadius:6,transition:"all 0.15s"}}>{label}</button>
            ))}
          </div>
          {!user
            ?<>
              <button onClick={()=>setPage("login")} style={{background:"transparent",border:"none",color:"rgba(255,255,255,0.7)",cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:13,fontWeight:600,padding:"8px 12px"}}>{t.signIn}</button>
              <Btn sz="sm" onClick={()=>setPage("register")}>{t.register}</Btn>
            </>
            :<div style={{position:"relative"}}>
              <button onClick={()=>setMenu(!menu)} style={{background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:20,padding:"6px 14px",color:"#fff",cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:6}}>
                👤 {user.name.split(" ")[0]} ▾
              </button>
              {menu&&(
                <div style={{position:"absolute",right:0,top:"calc(100% + 8px)",background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,minWidth:180,boxShadow:"0 16px 48px rgba(0,0,0,0.18)",zIndex:300,overflow:"hidden"}}>
                  {[
                    [t.dashboard,user.role==="admin"?"admin":user.role==="dealer"?"dealer":"user-dash"],
                    [t.favorites,"favorites"],
                    [t.compare,"compare"],
                    [t.savedSearches,"saved-searches"],
                  ].map(([lbl,pg])=>(
                    <button key={pg} onClick={()=>{setPage(pg);setMenu(false)}} style={{width:"100%",textAlign:"left",padding:"11px 16px",border:"none",background:"transparent",cursor:"pointer",fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",color:C.text,fontWeight:600}}>
                      {lbl}
                    </button>
                  ))}
                  <hr style={{margin:0,border:"none",borderTop:`1px solid ${C.border}`}}/>
                  <button onClick={()=>{setUser(null);setPage("home");setMenu(false)}} style={{width:"100%",textAlign:"left",padding:"11px 16px",border:"none",background:"transparent",cursor:"pointer",fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",color:C.red,fontWeight:600}}>
                    {t.signOut}
                  </button>
                </div>
              )}
            </div>
          }
        </div>
      </div>
    </nav>
  );
};

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
const HomePage = ({setPage,setFilters,user,t,lang})=>{
  const brands8 = BRANDS.slice(0,12);

  return (
    <div>
      {/* HERO */}
      <div style={{position:"relative",minHeight:580,display:"flex",alignItems:"center",overflow:"hidden"}}>
        <HeroSlider/>
        <div style={{position:"relative",zIndex:1,maxWidth:960,margin:"0 auto",padding:"60px 24px",width:"100%",textAlign:"center"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(224,49,49,0.18)",border:"1px solid rgba(224,49,49,0.4)",borderRadius:20,padding:"6px 16px",marginBottom:20}}>
            <span style={{color:C.red,fontSize:11,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"0.12em",textTransform:"uppercase"}}>🇦🇱 🇷🇸 🇧🇦 🇽🇰 🇲🇰 — Ballkani / Balkans / Balkan</span>
          </div>
          <h1 style={{color:"#fff",fontSize:50,fontWeight:900,marginBottom:10,fontFamily:"'Plus Jakarta Sans',sans-serif",lineHeight:1.1,letterSpacing:"-2px"}}>
            Rrokolo<span style={{color:C.red}}>.</span>
          </h1>
          <p style={{color:"rgba(255,255,255,0.75)",fontSize:18,marginBottom:36,fontFamily:"'Plus Jakarta Sans',sans-serif",fontStyle:"italic"}}>
            {t.slogan}
          </p>
          <SearchBar onSearch={f=>{setFilters(f);setPage("search")}} t={t}/>

          {/* BODY CATEGORY CHIPS */}
          <div style={{marginTop:24}}>
            <div style={{fontSize:12,color:"rgba(255,255,255,0.5)",fontFamily:"'Plus Jakarta Sans',sans-serif",marginBottom:12,textTransform:"uppercase",letterSpacing:"0.1em"}}>{t.bodyCategories}</div>
            <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}}>
              {BODY_CATEGORIES.map(bc=>(
                <button key={bc.key} onClick={()=>{setFilters({body:bc.key});setPage("search")}}
                  style={{background:"rgba(255,255,255,0.1)",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:40,padding:"8px 16px",cursor:"pointer",color:"#fff",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:7,transition:"all 0.15s"}}
                  onMouseEnter={e=>{e.currentTarget.style.background=C.red;e.currentTarget.style.borderColor=C.red}}
                  onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.1)";e.currentTarget.style.borderColor="rgba(255,255,255,0.2)"}}>
                  <span style={{fontSize:16}}>{bc.icon}</span>
                  <span>{bc.label}</span>
                  <span style={{fontSize:10,opacity:0.6}}>({bc.count})</span>
                </button>
              ))}
            </div>
          </div>

          {/* STATS */}
          <div style={{display:"flex",gap:40,justifyContent:"center",marginTop:36}}>
            {[["2.4M",t.heroStats1],["45K",t.heroStats2],["98%",t.heroStats3]].map(([n,l])=>(
              <div key={l} style={{textAlign:"center"}}>
                <div style={{color:C.red,fontSize:26,fontWeight:900,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-1px"}}>{n}</div>
                <div style={{color:"rgba(255,255,255,0.5)",fontSize:12,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BODY */}
      <div style={{maxWidth:1240,margin:"0 auto",padding:"48px 20px"}}>

        {/* POPULAR BRANDS */}
        <div style={{marginBottom:52}}>
          <h2 style={{fontSize:24,fontWeight:900,color:C.text,marginBottom:20,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-0.8px"}}>{t.popularBrands}</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:12}}>
            {brands8.map(brand=>(
              <div key={brand} onClick={()=>{setFilters({brand});setPage("search")}}
                style={{background:C.card,border:`1.5px solid ${C.border}`,borderRadius:10,padding:"18px 10px",cursor:"pointer",textAlign:"center",transition:"all 0.15s"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=C.red;e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow=`0 6px 20px rgba(224,49,49,0.12)`}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none"}}>
                <div style={{width:52,height:36,margin:"0 auto 8px",display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <img src={BRAND_LOGOS[brand]} alt={brand}
                    style={{maxWidth:52,maxHeight:36,objectFit:"contain",filter:"drop-shadow(0 1px 2px rgba(0,0,0,0.12))"}}
                    onError={e=>{e.target.style.display="none";e.target.parentElement.innerHTML=`<span style="font-size:22px">🏎️</span>`;}}/>
                </div>
                <div style={{fontSize:12,fontWeight:700,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{brand}</div>
                <div style={{fontSize:10,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",marginTop:2}}>{globalCars.filter(c=>c.brand===brand).length} {t.forSale}</div>
              </div>
            ))}
          </div>
        </div>

        {/* TOP OFFERS */}
        <div style={{marginBottom:52}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
            <h2 style={{fontSize:24,fontWeight:900,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-0.8px"}}>{t.featuredTitle}</h2>
            <Btn v="outline" sz="sm" onClick={()=>setPage("search")}>Të gjitha →</Btn>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:18}}>
            {globalCars.slice(0,4).map(car=>(
              <CarCard key={car.id} car={car} onFav={()=>{}} isFav={false} onView={()=>setPage("car-"+car.id)} onCompare={()=>{}} inCompare={false} t={t}/>
            ))}
          </div>
        </div>

        {/* POPULAR MODELS */}
        <div style={{marginBottom:52}}>
          <h2 style={{fontSize:24,fontWeight:900,color:C.text,marginBottom:20,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-0.8px"}}>{t.popularModels}</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
            {POPULAR_MODELS.map((m,i)=>(
              <div key={i} onClick={()=>{setFilters({brand:m.brand});setPage("search")}}
                style={{position:"relative",borderRadius:10,overflow:"hidden",height:120,cursor:"pointer",border:`1px solid ${C.border}`}}
                onMouseEnter={e=>e.currentTarget.querySelector(".overlay").style.opacity="0.5"}
                onMouseLeave={e=>e.currentTarget.querySelector(".overlay").style.opacity="0.65"}>
                <img src={m.img} alt={m.model} style={{width:"100%",height:"100%",objectFit:"cover"}} onError={()=>{}}/>
                <div className="overlay" style={{position:"absolute",inset:0,background:"linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.2) 100%)",transition:"opacity 0.2s"}}/>
                <div style={{position:"absolute",bottom:10,left:14}}>
                  <div style={{color:"#fff",fontWeight:800,fontSize:15,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{m.brand} {m.model}</div>
                  <div style={{color:"rgba(255,255,255,0.6)",fontSize:11,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{m.count} {t.forSale}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* POPULAR USED CARS */}
        <div style={{marginBottom:52}}>
          <h2 style={{fontSize:24,fontWeight:900,color:C.text,marginBottom:20,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-0.8px"}}>{t.popularUsed}</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:18}}>
            {globalCars.filter(c=>c.condition==="Gebraucht").slice(0,4).map(car=>(
              <CarCard key={car.id} car={car} onFav={()=>{}} isFav={false} onView={()=>setPage("car-"+car.id)} onCompare={()=>{}} inCompare={false} t={t}/>
            ))}
          </div>
        </div>

        {/* REGIONAL */}
        <div style={{marginBottom:52}}>
          <h2 style={{fontSize:24,fontWeight:900,color:C.text,marginBottom:20,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-0.8px"}}>{t.regional}</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10}}>
            {REGIONS.map(r=>(
              <button key={r} onClick={()=>{setFilters({location:r});setPage("search")}}
                style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:"12px 8px",cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:12,fontWeight:700,color:C.text,transition:"all 0.15s"}}
                onMouseEnter={e=>{e.currentTarget.style.background=C.red;e.currentTarget.style.color="#fff";e.currentTarget.style.borderColor=C.red}}
                onMouseLeave={e=>{e.currentTarget.style.background=C.card;e.currentTarget.style.color=C.text;e.currentTarget.style.borderColor=C.border}}>
                📍 {r}
              </button>
            ))}
          </div>
        </div>

        {/* DEALERS */}
        <div style={{marginBottom:52}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
            <h2 style={{fontSize:24,fontWeight:900,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-0.8px"}}>{t.dealersTitle}</h2>
            <Btn v="outline" sz="sm" onClick={()=>setPage("dealers")}>Të gjithë →</Btn>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:16}}>
            {DEALERS.slice(0,2).map(d=>(
              <div key={d.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20,display:"flex",gap:14}}>
                <div style={{width:52,height:52,background:C.red+"18",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,color:C.red,fontSize:16,fontFamily:"'Plus Jakarta Sans',sans-serif",flexShrink:0}}>{d.logo}</div>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                    <span style={{fontSize:15,fontWeight:800,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{d.companyName}</span>
                    {d.verified&&<Badge color={C.blue}>✓ {t.verifiedDealer}</Badge>}
                  </div>
                  <Stars rating={d.rating}/>
                  <div style={{fontSize:11,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",marginTop:4}}>📍 {d.address}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER INFO SECTION */}
        <div style={{borderTop:`2px solid ${C.border}`,paddingTop:48,marginBottom:0}}>
          <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:32}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                <div style={{background:C.red,borderRadius:6,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:900,color:"#fff",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>R</div>
                <span style={{fontWeight:900,fontSize:20,fontFamily:"'Plus Jakarta Sans',sans-serif",color:C.text,letterSpacing:"-0.8px"}}>Rrokolo</span>
              </div>
              <p style={{fontSize:13,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",lineHeight:1.7,maxWidth:280}}>{t.aboutText}</p>
            </div>
            {[
              [t.buying,t.buyingText,"🛒"],
              [t.selling,t.sellingText,"🏷️"],
              [t.privacy,t.privacyText,"🔒"],
            ].map(([title,desc,icon])=>(
              <div key={title}>
                <div style={{fontSize:14,fontWeight:800,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif",marginBottom:8,display:"flex",alignItems:"center",gap:6}}>{icon} {title}</div>
                <p style={{fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",lineHeight:1.65}}>{desc}</p>
              </div>
            ))}
          </div>
          <div style={{borderTop:`1px solid ${C.border}`,marginTop:32,paddingTop:20,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>© 2024 Rrokolo · {t.contactUs}: info@rrokolo.com</span>
            <span style={{fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>🇦🇱 Albania · 🇷🇸 Serbia · 🇧🇦 Bosnia · 🇽🇰 Kosovo · 🇲🇰 North Macedonia</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── SEARCH PAGE ──────────────────────────────────────────────────────────────
const SearchPage = ({initFilters,setPage,t,user})=>{
  const [filters,setFilters]=useState(initFilters||{});
  const [sort,setSort]=useState("relevance");
  const [favs,setFavs]=useState(globalFavorites);
  const [cmp,setCmp]=useState(globalCompare);
  const [pg,setPg]=useState(1);
  const [saveMsg,setSaveMsg]=useState(false);
  const PER=6;

  const filtered=globalCars.filter(c=>{
    if(filters.brand&&c.brand!==filters.brand)return false;
    if(filters.fuel&&c.fuel!==filters.fuel)return false;
    if(filters.body&&c.body!==filters.body)return false;
    if(filters.transmission&&c.transmission!==filters.transmission)return false;
    if(filters.condition&&c.condition!==filters.condition)return false;
    if(filters.color&&c.color!==filters.color)return false;
    if(filters.priceMin&&c.price<Number(filters.priceMin))return false;
    if(filters.priceMax&&c.price>Number(filters.priceMax))return false;
    if(filters.yearMin&&c.year<Number(filters.yearMin))return false;
    if(filters.yearMax&&c.year>Number(filters.yearMax))return false;
    if(filters.location&&!c.location.toLowerCase().includes(filters.location.toLowerCase()))return false;
    return true;
  });

  const sorted=[...filtered].sort((a,b)=>{
    if(sort==="price-asc")return a.price-b.price;
    if(sort==="price-desc")return b.price-a.price;
    if(sort==="mileage")return a.mileage-b.mileage;
    if(sort==="newest")return b.year-a.year;
    if(sort==="oldest")return a.year-b.year;
    return 0;
  });

  const pages=Math.ceil(sorted.length/PER);
  const list=sorted.slice((pg-1)*PER,pg*PER);

  const togFav=id=>{const n=favs.includes(id)?favs.filter(f=>f!==id):[...favs,id];setFavs(n);globalFavorites=n;};
  const togCmp=car=>{const inc=cmp.find(c=>c.id===car.id);const n=inc?cmp.filter(c=>c.id!==car.id):[...cmp,car].slice(-3);setCmp(n);globalCompare=n;};

  const saveSearch=()=>{
    const label=Object.entries(filters).filter(([,v])=>v).map(([k,v])=>`${k}:${v}`).join(", ")||"All cars";
    globalSavedSearches=[...globalSavedSearches,{id:Date.now(),label,filters}];
    setSaveMsg(true);setTimeout(()=>setSaveMsg(false),2000);
  };

  return (
    <div style={{maxWidth:1240,margin:"0 auto",padding:"24px 20px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <span style={{fontSize:14,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
          <span style={{color:C.text,fontWeight:800}}>{filtered.length}</span> {t.found}
        </span>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          {saveMsg&&<span style={{fontSize:12,color:C.green,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>✓ {t.savedSearches}!</span>}
          <Btn v="ghost" sz="sm" onClick={saveSearch}>🔖 {t.saveSearch}</Btn>
          <select value={sort} onChange={e=>setSort(e.target.value)} style={{padding:"8px 12px",border:`1.5px solid ${C.border}`,borderRadius:6,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",background:"#fff",outline:"none"}}>
            {[["relevance",t.relevance],["price-asc",t.priceAsc],["price-desc",t.priceDesc],["mileage",t.mileageSort],["newest",t.newest],["oldest",t.oldest]].map(([v,l])=>(
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"268px 1fr",gap:24}}>
        <FilterSidebar filters={filters} onChange={f=>{setFilters(f);setPg(1)}} t={t}/>
        <div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>
            {Object.entries(filters).filter(([,v])=>v).map(([k,v])=>(
              <span key={k} style={{background:C.red+"12",color:C.red,fontSize:12,padding:"3px 10px",borderRadius:20,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,cursor:"pointer"}}
                onClick={()=>setFilters({...filters,[k]:""})}>
                {v} ✕
              </span>
            ))}
          </div>
          {list.length===0
            ?<div style={{textAlign:"center",padding:"80px 20px",color:C.muted}}>
              <div style={{fontSize:52,marginBottom:16}}>🔍</div>
              <div style={{fontSize:18,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",color:C.text}}>{t.noResults}</div>
              <div style={{fontSize:13,marginTop:8,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.tryDifferent}</div>
            </div>
            :<div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:16}}>
              {list.map(car=>(
                <CarCard key={car.id} car={car} onFav={togFav} isFav={favs.includes(car.id)} onView={()=>setPage("car-"+car.id)} onCompare={togCmp} inCompare={!!cmp.find(c=>c.id===car.id)} t={t}/>
              ))}
            </div>
          }
          {pages>1&&(
            <div style={{display:"flex",justifyContent:"center",gap:8,marginTop:28}}>
              {Array.from({length:pages},(_,i)=>(
                <button key={i} onClick={()=>setPg(i+1)} style={{width:36,height:36,borderRadius:8,border:`1.5px solid ${pg===i+1?C.red:C.border}`,background:pg===i+1?C.red:"#fff",color:pg===i+1?"#fff":C.text,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,fontSize:13}}>
                  {i+1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      {cmp.length>0&&(
        <div style={{position:"fixed",bottom:24,right:24,background:C.dark,borderRadius:12,padding:"14px 20px",boxShadow:"0 12px 40px rgba(0,0,0,0.35)",display:"flex",alignItems:"center",gap:12,zIndex:50}}>
          <span style={{color:"#fff",fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700}}>{cmp.length} {t.compare}</span>
          <Btn sz="sm" onClick={()=>setPage("compare")}>{t.compareTitle} →</Btn>
        </div>
      )}
    </div>
  );
};

// ─── CAR DETAIL PAGE ──────────────────────────────────────────────────────────
const CarDetailPage = ({carId,setPage,t,lang})=>{
  const car=globalCars.find(c=>c.id===carId);
  const [imgIdx,setImgIdx]=useState(0);
  const [contacted,setContacted]=useState(false);
  const [favs,setFavs]=useState(globalFavorites);
  const [months,setMonths]=useState(48);
  const [rate,setRate]=useState(4.9);
  const [chat,setChat]=useState(false);

  if(!car)return <div style={{textAlign:"center",padding:80,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Not found.</div>;

  const dealer=DEALERS.find(d=>d.id===car.dealerId);
  const isFav=favs.includes(car.id);
  const monthly=(car.price*(rate/100/12))/(1-Math.pow(1+rate/100/12,-months));
  const similar=globalCars.filter(c=>c.id!==car.id&&c.brand===car.brand).slice(0,3);

  const togFav=()=>{const n=isFav?favs.filter(f=>f!==car.id):[...favs,car.id];setFavs(n);globalFavorites=n;};
  const diff=car.price-(car.marketAvg||car.price);
  const pctDiff=car.marketAvg?Math.abs(Math.round(diff/car.marketAvg*100)):0;

  return (
    <div style={{maxWidth:1240,margin:"0 auto",padding:"24px 20px"}}>
      <button onClick={()=>setPage("search")} style={{background:"transparent",border:"none",color:C.red,cursor:"pointer",fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",marginBottom:16,fontWeight:700}}>
        ← {t.vehicles}
      </button>
      <div style={{display:"grid",gridTemplateColumns:"1fr 360px",gap:28}}>
        <div>
          <div style={{background:C.light,borderRadius:12,overflow:"hidden",height:440,marginBottom:10,position:"relative"}}>
            <img src={car.images[imgIdx]||car.images[0]} alt={car.title} style={{width:"100%",height:"100%",objectFit:"cover"}} onError={()=>{}}/>
            <div style={{position:"absolute",top:14,left:14,display:"flex",gap:6}}>
              <Badge color={car.condition==="Neu"?C.green:C.muted}>{car.condition}</Badge>
              {car.verified&&<Badge color={C.blue}>✓ {t.verifiedDealer}</Badge>}
            </div>
            <button onClick={togFav} style={{position:"absolute",top:14,right:14,background:"rgba(255,255,255,0.92)",border:"none",borderRadius:"50%",width:40,height:40,cursor:"pointer",fontSize:20,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 12px rgba(0,0,0,0.15)"}}>
              {isFav?"❤️":"🤍"}
            </button>
          </div>
          <div style={{display:"flex",gap:8}}>
            {car.images.map((img,i)=>(
              <div key={i} onClick={()=>setImgIdx(i)} style={{width:80,height:58,borderRadius:8,overflow:"hidden",cursor:"pointer",border:`2.5px solid ${i===imgIdx?C.red:"transparent"}`,flexShrink:0}}>
                <img src={img} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} onError={()=>{}}/>
              </div>
            ))}
          </div>

          {/* PRICE INSIGHTS */}
          {car.marketAvg&&(
            <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,padding:20,marginTop:20}}>
              <div style={{fontSize:15,fontWeight:800,color:C.text,marginBottom:14,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>📊 {t.priceInsights}</div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                <span style={{fontSize:13,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.avgMarket}</span>
                <span style={{fontSize:15,fontWeight:700,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{fmtPrice(car.marketAvg)}</span>
              </div>
              <div style={{height:8,background:C.light,borderRadius:4,position:"relative",marginBottom:10}}>
                <div style={{position:"absolute",left:0,top:0,height:"100%",width:`${Math.min(100,Math.max(0,50+diff/car.marketAvg*100))}%`,background:diff<-2000?C.green:diff>3000?C.red:C.blue,borderRadius:4,transition:"width 0.3s"}}/>
              </div>
              <div style={{display:"flex",justifyContent:"space-between"}}>
                <PriceInsight car={car} t={t}/>
                <span style={{fontSize:13,color:diff<0?C.green:C.red,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
                  {diff<0?"↓":"↑"} {fmtPrice(Math.abs(diff))} ({pctDiff}%)
                </span>
              </div>
            </div>
          )}

          {/* SPECS */}
          <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,padding:22,marginTop:16}}>
            <div style={{fontSize:15,fontWeight:800,color:C.text,marginBottom:14,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>🔧 {t.specs}</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr"}}>
              {[["Baujahr",car.year],[t.mileage,fmtKm(car.mileage)],["Kraftstoff",car.fuel],["Getriebe",car.transmission],[t.power,car.power+" PS"],["Karosserie",car.body],["Zustand",car.condition],["Farbe",car.color],["Türen",car.doors],["Sitze",car.seats]].map(([k,v])=>(
                <div key={k} style={{padding:"9px 0",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between"}}>
                  <span style={{fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{k}</span>
                  <span style={{fontSize:12,fontWeight:700,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* FEATURES */}
          <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,padding:22,marginTop:14}}>
            <div style={{fontSize:15,fontWeight:800,color:C.text,marginBottom:14,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>⭐ {t.features}</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
              {car.features.map(f=>(
                <span key={f} style={{background:C.light,border:`1px solid ${C.border}`,borderRadius:6,padding:"5px 12px",fontSize:12,fontFamily:"'Plus Jakarta Sans',sans-serif",color:C.text}}>✓ {f}</span>
              ))}
            </div>
          </div>

          {/* DESCRIPTION */}
          <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,padding:22,marginTop:14}}>
            <div style={{fontSize:15,fontWeight:800,color:C.text,marginBottom:12,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>📝 {t.description}</div>
            <p style={{fontSize:14,lineHeight:1.7,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{car.description}</p>
          </div>

          {/* FINANCING */}
          <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,padding:22,marginTop:14}}>
            <div style={{fontSize:15,fontWeight:800,color:C.text,marginBottom:16,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>🧮 {t.financing}</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
              <div>
                <label style={{fontSize:11,color:C.muted,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",textTransform:"uppercase",letterSpacing:"0.05em"}}>{t.duration}: {months} {t.months}</label>
                <input type="range" min={12} max={84} step={6} value={months} onChange={e=>setMonths(Number(e.target.value))} style={{width:"100%",marginTop:8}}/>
              </div>
              <div>
                <label style={{fontSize:11,color:C.muted,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",textTransform:"uppercase",letterSpacing:"0.05em"}}>{t.interestRate}: {rate.toFixed(1)}%</label>
                <input type="range" min={1} max={12} step={0.1} value={rate} onChange={e=>setRate(Number(e.target.value))} style={{width:"100%",marginTop:8}}/>
              </div>
            </div>
            <div style={{background:C.red+"0d",border:`1.5px solid ${C.red+"30"}`,borderRadius:10,padding:"16px 20px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontSize:13,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.monthlyRate}</span>
              <span style={{fontSize:28,fontWeight:900,color:C.red,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-1px"}}>{fmtPrice(Math.round(monthly))}{t.perMonth}</span>
            </div>
          </div>

          {/* SIMILAR */}
          {similar.length>0&&(
            <div style={{marginTop:28}}>
              <div style={{fontSize:16,fontWeight:800,color:C.text,marginBottom:16,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.similarCars}</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
                {similar.map(c=><CarCard key={c.id} car={c} onFav={()=>{}} isFav={false} onView={()=>setPage("car-"+c.id)} onCompare={()=>{}} inCompare={false} t={t}/>)}
              </div>
            </div>
          )}
        </div>

        {/* STICKY SIDEBAR */}
        <div>
          <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:14,padding:22,position:"sticky",top:72}}>
            <div style={{fontSize:30,fontWeight:900,color:C.red,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-1px",marginBottom:4}}>{fmtPrice(car.price)}</div>
            <div style={{fontSize:15,fontWeight:800,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif",marginBottom:16,lineHeight:1.3}}>{car.title}</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:7,marginBottom:18}}>
              {[[car.year,"📅"],[fmtKm(car.mileage),"🛣️"],[car.fuel,"⛽"],[car.power+" PS","💪"]].map(([v,i],k)=>(
                <span key={k} style={{background:C.light,border:`1px solid ${C.border}`,borderRadius:6,padding:"4px 9px",fontSize:11,fontFamily:"'Plus Jakarta Sans',sans-serif",color:C.text,fontWeight:700}}>{i} {v}</span>
              ))}
            </div>
            <PriceInsight car={car} t={t}/>
            {dealer&&(
              <div style={{background:C.light,borderRadius:10,padding:14,margin:"14px 0"}}>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
                  <div style={{width:42,height:42,borderRadius:"50%",background:C.red,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:900,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{dealer.logo}</div>
                  <div>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <span style={{fontSize:13,fontWeight:800,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{dealer.companyName}</span>
                      {dealer.verified&&<span style={{fontSize:10,color:C.blue,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>✓</span>}
                    </div>
                    <Stars rating={dealer.rating}/>
                  </div>
                </div>
                <div style={{fontSize:11,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>📍 {car.location} · 📞 {dealer.phone}</div>
              </div>
            )}
            {!contacted
              ?<div style={{display:"flex",flexDirection:"column",gap:9}}>
                <Btn onClick={()=>setContacted(true)}>📧 {t.contact}</Btn>
                <Btn v="outline">📞 {t.call}</Btn>
                <Btn v="ghost">🗓️ {t.testDrive}</Btn>
                <Btn v="ghost" onClick={()=>setChat(true)}>💬 {t.chatWith}</Btn>
              </div>
              :<div style={{background:"#f0faf3",border:"1.5px solid #b2dfdb",borderRadius:10,padding:16,textAlign:"center"}}>
                <div style={{fontSize:28,marginBottom:6}}>✅</div>
                <div style={{fontSize:14,fontWeight:700,color:C.green,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.requestSent}</div>
                <div style={{fontSize:12,color:C.muted,marginTop:4,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.dealerContact}</div>
              </div>
            }
            <div style={{marginTop:14,display:"flex",gap:10,justifyContent:"center"}}>
              <button style={{background:"transparent",border:"none",cursor:"pointer",fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>📤 {t.share}</button>
              <button style={{background:"transparent",border:"none",cursor:"pointer",fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>🚩 {t.report}</button>
            </div>
          </div>
        </div>
      </div>
      {chat&&<ChatWidget dealer={car.dealer} onClose={()=>setChat(false)} t={t} lang={lang}/>}
    </div>
  );
};

// ─── LOGIN ────────────────────────────────────────────────────────────────────
const LoginPage = ({setUser,setPage,t})=>{
  const [email,setEmail]=useState("");
  const [pass,setPass]=useState("");
  const [err,setErr]=useState("");
  const login=()=>{const u=USERS.find(u=>u.email===email&&u.password===pass);if(u){setUser(u);setPage(u.role==="admin"?"admin":u.role==="dealer"?"dealer":"home");}else setErr(t.wrongCredentials);};
  return (
    <div style={{maxWidth:420,margin:"64px auto",padding:"0 20px"}}>
      <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:16,padding:36,boxShadow:"0 8px 32px rgba(0,0,0,0.08)"}}>
        <div style={{textAlign:"center",marginBottom:28}}>
          <div style={{fontSize:32,fontWeight:900,color:C.red,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-1px"}}>Rrokolo</div>
          <div style={{fontSize:14,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",marginTop:4}}>{t.welcomeBack}</div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <Inp label={t.email} value={email} onChange={setEmail} placeholder="user@test.com" type="email"/>
          <Inp label={t.password} value={pass} onChange={setPass} placeholder="••••••••" type="password"/>
          {err&&<div style={{color:C.red,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{err}</div>}
          <Btn onClick={login} sz="lg">{t.signIn}</Btn>
          <div style={{textAlign:"center",fontSize:13,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.noAccount} <span onClick={()=>setPage("register")} style={{color:C.red,cursor:"pointer",fontWeight:700}}>{t.register}</span></div>
        </div>
        <div style={{marginTop:20,padding:14,background:C.light,borderRadius:8,fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",lineHeight:1.7}}>
          <strong>{t.demoAccounts}</strong><br/>
          👤 user@test.com / test<br/>
          🏢 dealer@test.com / test<br/>
          🔐 admin@test.com / test
        </div>
      </div>
    </div>
  );
};

// ─── REGISTER ─────────────────────────────────────────────────────────────────
const RegisterPage = ({setPage,t})=>{
  const [role,setRole]=useState("user");
  const [done,setDone]=useState(false);
  const [form,setForm]=useState({name:"",email:"",pass:"",company:"",vat:"",address:"",phone:""});
  const u=(k,v)=>setForm({...form,[k]:v});
  if(done)return(
    <div style={{maxWidth:420,margin:"64px auto",padding:"0 20px",textAlign:"center"}}>
      <div style={{fontSize:52,marginBottom:16}}>✅</div>
      <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:22,color:C.text,marginBottom:8}}>{t.regSuccess}</h2>
      <p style={{fontSize:14,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",marginBottom:24}}>{role==="dealer"?t.dealerPending:t.canLogin}</p>
      <Btn onClick={()=>setPage("login")}>{t.toLogin}</Btn>
    </div>
  );
  return (
    <div style={{maxWidth:500,margin:"40px auto",padding:"0 20px"}}>
      <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:16,padding:36}}>
        <div style={{textAlign:"center",marginBottom:24}}>
          <div style={{fontSize:22,fontWeight:900,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:"-0.5px"}}>{t.createAccount}</div>
        </div>
        <div style={{display:"flex",gap:8,marginBottom:20}}>
          {[["user",`👤 ${t.buyer}`],["dealer",`🏢 ${t.seller}`]].map(([v,l])=>(
            <button key={v} onClick={()=>setRole(v)} style={{flex:1,padding:"10px",border:`2px solid ${role===v?C.red:C.border}`,borderRadius:8,background:role===v?C.red+"0d":"#fff",color:role===v?C.red:C.muted,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,fontSize:13}}>{l}</button>
          ))}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          <Inp label={t.name} value={form.name} onChange={v=>u("name",v)} placeholder="Andi Kelmendi"/>
          <Inp label={t.email} value={form.email} onChange={v=>u("email",v)} placeholder="andi@email.com" type="email"/>
          <Inp label={t.password} value={form.pass} onChange={v=>u("pass",v)} placeholder="••••••••" type="password"/>
          {role==="dealer"&&<>
            <Inp label={t.company} value={form.company} onChange={v=>u("company",v)} placeholder="Autohaus SH.A."/>
            <Inp label={t.vat} value={form.vat} onChange={v=>u("vat",v)} placeholder="AL123456789"/>
            <Inp label={t.address} value={form.address} onChange={v=>u("address",v)} placeholder="Rr. Elbasanit 1, Tiranë"/>
            <Inp label={t.phone} value={form.phone} onChange={v=>u("phone",v)} placeholder="+355 69 123456"/>
          </>}
          <Btn sz="lg" onClick={()=>setDone(true)} style={{marginTop:8}}>{t.register}</Btn>
          <div style={{textAlign:"center",fontSize:13,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.alreadyHave} <span onClick={()=>setPage("login")} style={{color:C.red,cursor:"pointer",fontWeight:700}}>{t.signIn}</span></div>
        </div>
      </div>
    </div>
  );
};

// ─── DEALER DASHBOARD ────────────────────────────────────────────────────────
const DealerDash = ({user,setPage,t})=>{
  const [view,setView]=useState("overview");
  const [cars,setCars]=useState(globalCars.filter(c=>c.dealerId===1));
  const [form,setForm]=useState({title:"",brand:"",model:"",price:"",year:"",mileage:"",fuel:"",transmission:"",power:"",body:"",condition:"Gebraucht",location:"",description:""});
  const [errs,setErrs]=useState({});
  const [done,setDone]=useState(false);
  const u=(k,v)=>setForm({...form,[k]:v});
  const inquiries=[{id:1,car:"BMW M3",from:"Andi K.",date:"2024-11-12",msg:"A është ende disponueshëm?"},{id:2,car:"Audi Q5",from:"Mira S.",date:"2024-11-10",msg:"Mund të bëj një provë?"}];
  const navItems=[["overview",`📊 ${t.overview}`],["listings",`🚗 ${t.listings}`],["add",`➕ ${t.addListing}`],["inquiries",`💬 ${t.inquiries}`],["analytics",`📈 ${t.analytics}`]];

  const validate=()=>{const req=["title","brand","model","price","year","mileage","fuel","transmission","power","body","location","description"];const e={};req.forEach(k=>{if(!form[k])e[k]=t.required;});setErrs(e);return Object.keys(e).length===0;};
  const submit=()=>{if(!validate())return;const n={...form,id:Date.now(),price:Number(form.price),year:Number(form.year),mileage:Number(form.mileage),power:Number(form.power),dealerId:1,dealer:"Premium Motors SH.A.",images:["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80"],features:[],status:"pending",doors:4,seats:5,emissionClass:"Euro 6",color:"Schwarz",marketAvg:null,verified:true};globalCars=[...globalCars,n];setCars([...cars,n]);setDone(true);setTimeout(()=>{setDone(false);setView("listings");setForm({title:"",brand:"",model:"",price:"",year:"",mileage:"",fuel:"",transmission:"",power:"",body:"",condition:"Gebraucht",location:"",description:""});},1500);};
  const del=(id)=>{globalCars=globalCars.filter(c=>c.id!==id);setCars(cars.filter(c=>c.id!==id));};

  return (
    <div style={{display:"grid",gridTemplateColumns:"220px 1fr",minHeight:"calc(100vh - 64px)"}}>
      <div style={{background:C.darker,padding:"20px 0"}}>
        <div style={{padding:"0 16px 20px",borderBottom:"1px solid rgba(255,255,255,0.08)"}}>
          <div style={{width:48,height:48,background:C.red,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,marginBottom:8}}>🏢</div>
          <div style={{color:"#fff",fontWeight:800,fontSize:14,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{user.name}</div>
          <div style={{color:"rgba(255,255,255,0.4)",fontSize:11,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.dealerDashboard}</div>
        </div>
        {navItems.map(([v,l])=>(
          <button key={v} onClick={()=>setView(v)} style={{width:"100%",textAlign:"left",padding:"10px 16px",border:"none",background:view===v?"rgba(224,49,49,0.18)":"transparent",color:view===v?C.red:"rgba(255,255,255,0.6)",cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:13,fontWeight:view===v?800:400,borderLeft:view===v?`3px solid ${C.red}`:"3px solid transparent",transition:"all 0.15s"}}>
            {l}
          </button>
        ))}
      </div>
      <div style={{padding:32,background:C.light}}>
        {view==="overview"&&(
          <div>
            <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.overview}</h1>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:28}}>
              {[[`🚗`,t.activeListing,cars.filter(c=>c.status==="active").length],[`👁️`,t.weeklyViews,"1.248"],[`💬`,t.newInquiries,inquiries.length],[`💰`,t.avgPrice,fmtPrice(cars.reduce((s,c)=>s+c.price,0)/Math.max(cars.length,1))]].map(([ic,l,v])=>(
                <div key={l} style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:10,padding:18}}>
                  <div style={{fontSize:22,marginBottom:6}}>{ic}</div>
                  <div style={{fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",marginBottom:4}}>{l}</div>
                  <div style={{fontSize:22,fontWeight:900,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        {view==="listings"&&(
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h1 style={{fontSize:22,fontWeight:900,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.listings}</h1>
              <Btn onClick={()=>setView("add")}>+ {t.addListing}</Btn>
            </div>
            {cars.map(car=>(
              <div key={car.id} style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:10,padding:14,marginBottom:10,display:"flex",gap:14,alignItems:"center"}}>
                <div style={{width:72,height:52,background:C.light,borderRadius:6,overflow:"hidden",flexShrink:0}}>
                  <img src={car.images[0]} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>e.target.style.display="none"}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:800,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{car.title}</div>
                  <div style={{fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{car.year} · {fmtKm(car.mileage)}</div>
                </div>
                <div style={{fontSize:17,fontWeight:900,color:C.red,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{fmtPrice(car.price)}</div>
                <Badge color={car.status==="active"?C.green:C.muted}>{car.status==="active"?t.active:t.pending}</Badge>
                <div style={{display:"flex",gap:7}}>
                  <Btn v="ghost" sz="sm" onClick={()=>setPage("car-"+car.id)}>{t.view}</Btn>
                  <Btn v="ghost" sz="sm" style={{color:C.red}} onClick={()=>del(car.id)}>{t.delete}</Btn>
                </div>
              </div>
            ))}
          </div>
        )}
        {view==="add"&&(
          <div>
            <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.addListing}</h1>
            {done&&<div style={{background:"#f0faf3",border:"1.5px solid #b2dfdb",borderRadius:8,padding:14,marginBottom:16,color:C.green,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700}}>✅ {t.listingCreated}</div>}
            <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,padding:26}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
                <div style={{gridColumn:"1/-1"}}><Inp label={`${t.listingTitle} *`} value={form.title} onChange={v=>u("title",v)} placeholder="BMW M3 Competition..." err={errs.title}/></div>
                <div><Sel label={`${t.allBrands} *`} value={form.brand} onChange={v=>u("brand",v)} options={BRANDS}/></div>
                <div><Sel label={`${t.allModels} *`} value={form.model} onChange={v=>u("model",v)} options={form.brand&&MODELS_MAP[form.brand]?MODELS_MAP[form.brand]:[]}/></div>
                <Inp label="Preis (€) *" value={form.price} onChange={v=>u("price",v)} type="number" placeholder="50000" err={errs.price}/>
                <Inp label="Baujahr *" value={form.year} onChange={v=>u("year",v)} type="number" placeholder="2022" err={errs.year}/>
                <Inp label="Kilometerstand *" value={form.mileage} onChange={v=>u("mileage",v)} type="number" placeholder="25000" err={errs.mileage}/>
                <Inp label="PS *" value={form.power} onChange={v=>u("power",v)} type="number" placeholder="204" err={errs.power}/>
                <Sel label="Kraftstoff *" value={form.fuel} onChange={v=>u("fuel",v)} options={FUEL_TYPES}/>
                <Sel label="Getriebe *" value={form.transmission} onChange={v=>u("transmission",v)} options={TRANSMISSIONS}/>
                <Sel label="Karosserie *" value={form.body} onChange={v=>u("body",v)} options={BODY_CATEGORIES.map(b=>b.key)}/>
                <Sel label="Zustand *" value={form.condition} onChange={v=>u("condition",v)} options={CONDITIONS}/>
                <Inp label={`${t.location2} *`} value={form.location} onChange={v=>u("location",v)} placeholder="Tiranë" err={errs.location}/>
                <div style={{gridColumn:"1/-1"}}>
                  <label style={{fontSize:11,color:C.muted,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",textTransform:"uppercase",letterSpacing:"0.05em"}}>{t.description} *</label>
                  <textarea value={form.description} onChange={e=>u("description",e.target.value)} placeholder={t.enterDesc} rows={4}
                    style={{width:"100%",padding:"9px 12px",border:`1.5px solid ${errs.description?C.red:C.border}`,borderRadius:6,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",resize:"vertical",marginTop:6,outline:"none"}}/>
                  {errs.description&&<span style={{fontSize:11,color:C.red,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{errs.description}</span>}
                </div>
                <div style={{gridColumn:"1/-1",border:`2px dashed ${C.border}`,borderRadius:8,padding:24,textAlign:"center",cursor:"pointer"}}>
                  <div style={{fontSize:30,marginBottom:6}}>📸</div>
                  <div style={{fontSize:13,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.uploadImages}</div>
                  <div style={{fontSize:11,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",marginTop:4}}>{t.imgFormats}</div>
                </div>
              </div>
              <div style={{marginTop:20,display:"flex",gap:10}}>
                <Btn sz="lg" onClick={submit}>{t.publishListing}</Btn>
                <Btn v="ghost" sz="lg" onClick={()=>setView("listings")}>{t.cancel}</Btn>
              </div>
            </div>
          </div>
        )}
        {view==="inquiries"&&(
          <div>
            <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.inquiries}</h1>
            {inquiries.map(inq=>(
              <div key={inq.id} style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:10,padding:18,marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                  <div style={{fontSize:14,fontWeight:800,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{inq.from}</div>
                  <div style={{fontSize:11,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{inq.date}</div>
                </div>
                <div style={{fontSize:12,color:C.red,marginBottom:6,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700}}>Re: {inq.car}</div>
                <div style={{fontSize:13,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",marginBottom:10}}>{inq.msg}</div>
                <Btn v="outline" sz="sm">Përgjigju</Btn>
              </div>
            ))}
          </div>
        )}
        {view==="analytics"&&(
          <div>
            <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.analytics}</h1>
            <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:14}}>
              {[["Shikime gjithsej","8.432","📈"],["Kërkesa","47","💬"],["Të preferuara","123","❤️"],["Ø Kohë shikimi","2m 34s","⏱️"]].map(([l,v,i])=>(
                <div key={l} style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:10,padding:18}}>
                  <div style={{fontSize:22,marginBottom:6}}>{i}</div>
                  <div style={{fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{l}</div>
                  <div style={{fontSize:28,fontWeight:900,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif",marginTop:4}}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── ADMIN DASHBOARD ─────────────────────────────────────────────────────────
const AdminDash = ({user,setPage,t})=>{
  const [view,setView]=useState("overview");
  const [cars,setCars]=useState(globalCars);
  const [users,setUsers]=useState([...USERS,{id:4,name:"Donika Berisha",email:"donika@test.com",role:"user",createdAt:"2024-10-01"},{id:5,name:"Auto Balkani SH.A.",email:"ab@test.com",role:"dealer",createdAt:"2024-09-15"}]);
  const [dlrs,setDlrs]=useState([...DEALERS,{id:5,companyName:"Kosova Auto Group",logo:"KA",address:"Rr. UÇK 22, Pristina",phone:"+383 44 555666",approved:false,rating:0,listings:0,since:"2024",verified:false}]);
  const nav=[["overview",`📊 ${t.overview}`],["listings",`🚗 ${t.allListings}`],["users",`👥 ${t.users}`],["dealers",`🏢 ${t.dealersMenu}`],["moderation",`🛡️ ${t.moderation}`]];
  const approveDlr=(id)=>setDlrs(dlrs.map(d=>d.id===id?{...d,approved:true,verified:true}:d));
  const banUser=(id)=>setUsers(users.filter(u=>u.id!==id));
  const delCar=(id)=>{globalCars=globalCars.filter(c=>c.id!==id);setCars(cars.filter(c=>c.id!==id));};
  return (
    <div style={{display:"grid",gridTemplateColumns:"220px 1fr",minHeight:"calc(100vh - 64px)"}}>
      <div style={{background:"#0d1117",padding:"20px 0"}}>
        <div style={{padding:"0 16px 20px",borderBottom:"1px solid rgba(255,255,255,0.08)"}}>
          <div style={{width:48,height:48,background:"#7c3aed",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,marginBottom:8}}>🔐</div>
          <div style={{color:"#fff",fontWeight:800,fontSize:14,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{user.name}</div>
          <div style={{color:"rgba(255,255,255,0.4)",fontSize:11,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.adminPanel}</div>
        </div>
        {nav.map(([v,l])=>(
          <button key={v} onClick={()=>setView(v)} style={{width:"100%",textAlign:"left",padding:"10px 16px",border:"none",background:view===v?"rgba(124,58,237,0.18)":"transparent",color:view===v?"#a78bfa":"rgba(255,255,255,0.6)",cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:13,fontWeight:view===v?800:400,borderLeft:view===v?"3px solid #7c3aed":"3px solid transparent"}}>
            {l}
          </button>
        ))}
      </div>
      <div style={{padding:32,background:C.light}}>
        {view==="overview"&&(
          <div>
            <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.overview}</h1>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:28}}>
              {[["🚗",t.totalListings,cars.length],["👥",t.totalUsers,users.length],["🏢",t.totalDealers,dlrs.length],["⏳",t.pendingApproval,dlrs.filter(d=>!d.approved).length]].map(([i,l,v])=>(
                <div key={l} style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:10,padding:18}}>
                  <div style={{fontSize:22,marginBottom:6}}>{i}</div>
                  <div style={{fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{l}</div>
                  <div style={{fontSize:26,fontWeight:900,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif",marginTop:4}}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,padding:20}}>
              <div style={{fontSize:14,fontWeight:800,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif",marginBottom:14}}>{t.pendingDealers}</div>
              {dlrs.filter(d=>!d.approved).map(d=>(
                <div key={d.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:`1px solid ${C.border}`}}>
                  <div>
                    <div style={{fontSize:13,fontWeight:800,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{d.companyName}</div>
                    <div style={{fontSize:11,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{d.address}</div>
                  </div>
                  <div style={{display:"flex",gap:8}}>
                    <Btn v="green" sz="sm" onClick={()=>approveDlr(d.id)}>✓ {t.approve}</Btn>
                    <Btn v="ghost" sz="sm" style={{color:C.red}}>✕ {t.reject}</Btn>
                  </div>
                </div>
              ))}
              {dlrs.filter(d=>!d.approved).length===0&&<div style={{color:C.muted,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.noPending}</div>}
            </div>
          </div>
        )}
        {view==="listings"&&(
          <div>
            <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.allListings}</h1>
            {cars.map(car=>(
              <div key={car.id} style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:10,padding:14,marginBottom:10,display:"flex",gap:12,alignItems:"center"}}>
                <div style={{width:60,height:44,background:C.light,borderRadius:6,overflow:"hidden",flexShrink:0}}>
                  <img src={car.images[0]} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>e.target.style.display="none"}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:800,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{car.title}</div>
                  <div style={{fontSize:11,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{car.dealer} · {car.location}</div>
                </div>
                <div style={{fontSize:15,fontWeight:900,color:C.red,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{fmtPrice(car.price)}</div>
                <Badge color={car.status==="active"?C.green:"#f59f00"}>{car.status==="active"?t.active:t.pending}</Badge>
                <Btn v="ghost" sz="sm" style={{color:C.red}} onClick={()=>delCar(car.id)}>{t.remove}</Btn>
              </div>
            ))}
          </div>
        )}
        {view==="users"&&(
          <div>
            <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.users}</h1>
            <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,overflow:"hidden"}}>
              <table style={{width:"100%",borderCollapse:"collapse"}}>
                <thead><tr style={{background:C.light}}>
                  {["Name","Email","Role","Date","Actions"].map(h=>(
                    <th key={h} style={{padding:"12px 14px",textAlign:"left",fontSize:11,fontWeight:800,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",textTransform:"uppercase",letterSpacing:"0.05em",borderBottom:`1px solid ${C.border}`}}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>{users.map(u=>(
                  <tr key={u.id} style={{borderBottom:`1px solid ${C.border}`}}>
                    <td style={{padding:"12px 14px",fontSize:13,fontWeight:700,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{u.name}</td>
                    <td style={{padding:"12px 14px",fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{u.email}</td>
                    <td style={{padding:"12px 14px"}}><Badge color={u.role==="admin"?"#7c3aed":u.role==="dealer"?C.red:C.blue}>{u.role}</Badge></td>
                    <td style={{padding:"12px 14px",fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{u.createdAt}</td>
                    <td style={{padding:"12px 14px"}}>{u.role!=="admin"&&<button onClick={()=>banUser(u.id)} style={{background:"transparent",border:`1px solid ${C.red}`,color:C.red,borderRadius:4,padding:"4px 10px",cursor:"pointer",fontSize:11,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700}}>{t.ban}</button>}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        )}
        {view==="dealers"&&(
          <div>
            <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.dealersMenu}</h1>
            {dlrs.map(d=>(
              <div key={d.id} style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:10,padding:18,marginBottom:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{display:"flex",alignItems:"center",gap:14}}>
                  <div style={{width:46,height:46,background:C.red+"18",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,color:C.red,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{d.logo}</div>
                  <div>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <span style={{fontSize:14,fontWeight:800,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{d.companyName}</span>
                      {d.verified&&<Badge color={C.blue}>✓</Badge>}
                    </div>
                    <div style={{fontSize:11,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{d.address} · {d.phone}</div>
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  {d.rating>0&&<Stars rating={d.rating}/>}
                  <Badge color={d.approved?C.green:"#f59f00"}>{d.approved?t.approved:t.pending}</Badge>
                  {!d.approved&&<Btn v="green" sz="sm" onClick={()=>approveDlr(d.id)}>✓ {t.approve}</Btn>}
                </div>
              </div>
            ))}
          </div>
        )}
        {view==="moderation"&&(
          <div>
            <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.moderation}</h1>
            <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,padding:32,textAlign:"center",color:C.muted}}>
              <div style={{fontSize:48,marginBottom:14}}>✅</div>
              <div style={{fontSize:15,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",color:C.text}}>{t.noContent}</div>
              <div style={{fontSize:13,marginTop:6,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.contentReviewed}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── OTHER PAGES ──────────────────────────────────────────────────────────────
const FavoritesPage = ({setPage,t})=>{
  const [favs,setFavs]=useState(globalFavorites);
  const cars=globalCars.filter(c=>favs.includes(c.id));
  const tog=(id)=>{const n=favs.filter(f=>f!==id);setFavs(n);globalFavorites=n;};
  return (
    <div style={{maxWidth:1240,margin:"0 auto",padding:"32px 20px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>❤️ {t.favsTitle} ({cars.length})</h1>
      {cars.length===0
        ?<div style={{textAlign:"center",padding:80,color:C.muted}}>
          <div style={{fontSize:52,marginBottom:14}}>🤍</div>
          <div style={{fontSize:17,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",color:C.text}}>{t.noFavs}</div>
          <div style={{marginTop:16}}><Btn onClick={()=>setPage("search")}>{t.discoverVehicles}</Btn></div>
        </div>
        :<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:18}}>
          {cars.map(c=><CarCard key={c.id} car={c} onFav={tog} isFav t={t} onView={()=>setPage("car-"+c.id)} onCompare={()=>{}} inCompare={false}/>)}
        </div>
      }
    </div>
  );
};

const ComparePage = ({setPage,t})=>{
  const [cars,setCars]=useState(globalCompare);
  const rem=(id)=>{const n=cars.filter(c=>c.id!==id);setCars(n);globalCompare=n;};
  const specs=[[t.priceRange,c=>fmtPrice(c.price)],["Jahr",c=>c.year],[t.mileage,c=>fmtKm(c.mileage)],[t.fuel,c=>c.fuel],["Getriebe",c=>c.transmission],[t.power,c=>c.power+" PS"],["Karosserie",c=>c.body],["Zustand",c=>c.condition],["Farbe",c=>c.color]];
  return (
    <div style={{maxWidth:1240,margin:"0 auto",padding:"32px 20px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>🔀 {t.compareTitle}</h1>
      {cars.length<2
        ?<div style={{textAlign:"center",padding:80,color:C.muted}}>
          <div style={{fontSize:52,marginBottom:14}}>🔀</div>
          <div style={{fontSize:17,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",color:C.text}}>{t.min2Cars}</div>
          <div style={{marginTop:16}}><Btn onClick={()=>setPage("search")}>{t.selectVehicles}</Btn></div>
        </div>
        :<div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,overflow:"hidden"}}>
            <thead><tr>
              <th style={{padding:14,textAlign:"left",background:C.light,width:160,fontSize:12,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:800,color:C.muted,textTransform:"uppercase",letterSpacing:"0.05em"}}>Attr.</th>
              {cars.map(c=>(
                <th key={c.id} style={{padding:14,textAlign:"center",background:C.light,position:"relative"}}>
                  <button onClick={()=>rem(c.id)} style={{position:"absolute",top:8,right:8,background:"transparent",border:"none",cursor:"pointer",fontSize:14,color:C.muted}}>✕</button>
                  <div style={{width:"100%",height:110,background:C.light,borderRadius:8,overflow:"hidden",marginBottom:8}}>
                    <img src={c.images[0]} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} onError={()=>{}}/>
                  </div>
                  <div style={{fontSize:12,fontWeight:800,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{c.brand} {c.model}</div>
                  <div style={{fontSize:17,fontWeight:900,color:C.red,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{fmtPrice(c.price)}</div>
                </th>
              ))}
            </tr></thead>
            <tbody>
              {specs.map(([lbl,fn])=>(
                <tr key={lbl} style={{borderTop:`1px solid ${C.border}`}}>
                  <td style={{padding:"11px 14px",fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700}}>{lbl}</td>
                  {cars.map(c=><td key={c.id} style={{padding:"11px 14px",textAlign:"center",fontSize:12,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:600}}>{fn(c)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      }
    </div>
  );
};

const SavedSearchesPage = ({setPage,setFilters,t})=>{
  const [ss,setSs]=useState(globalSavedSearches);
  const del=(id)=>{const n=ss.filter(s=>s.id!==id);setSs(n);globalSavedSearches=n;};
  return (
    <div style={{maxWidth:800,margin:"0 auto",padding:"32px 20px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>🔖 {t.savedSearchesTitle}</h1>
      {ss.length===0
        ?<div style={{textAlign:"center",padding:80,color:C.muted}}>
          <div style={{fontSize:48,marginBottom:14}}>🔍</div>
          <div style={{fontSize:16,fontWeight:700,fontFamily:"'Plus Jakarta Sans',sans-serif",color:C.text}}>{t.noSavedSearches}</div>
        </div>
        :ss.map(s=>(
          <div key={s.id} style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:10,padding:16,marginBottom:10,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{s.label}</div>
              <div style={{fontSize:11,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",marginTop:4}}>
                {Object.entries(s.filters).filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`).join(" · ")}
              </div>
            </div>
            <div style={{display:"flex",gap:8}}>
              <Btn sz="sm" onClick={()=>{setFilters(s.filters);setPage("search");}}>🔍 {t.searchBtn}</Btn>
              <Btn v="ghost" sz="sm" style={{color:C.red}} onClick={()=>del(s.id)}>✕</Btn>
            </div>
          </div>
        ))
      }
    </div>
  );
};

const DealersPage = ({setPage,t})=>(
  <div style={{maxWidth:1100,margin:"0 auto",padding:"32px 20px"}}>
    <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>🏢 {t.ourDealers}</h1>
    <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:18}}>
      {DEALERS.map(d=>(
        <div key={d.id} style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,padding:22,display:"flex",gap:16}}>
          <div style={{width:56,height:56,background:C.red+"18",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,color:C.red,fontSize:17,fontFamily:"'Plus Jakarta Sans',sans-serif",flexShrink:0}}>{d.logo}</div>
          <div style={{flex:1}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
              <span style={{fontSize:16,fontWeight:900,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{d.companyName}</span>
              {d.verified&&<Badge color={C.blue}>✓ {t.verifiedDealer}</Badge>}
            </div>
            <Stars rating={d.rating}/>
            <div style={{fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",marginTop:4}}>📍 {d.address}</div>
            <div style={{fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>📞 {d.phone}</div>
            <div style={{fontSize:12,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",marginTop:4,fontStyle:"italic"}}>{d.description}</div>
            <div style={{marginTop:10,display:"flex",gap:8}}>
              <Btn v="outline" sz="sm" onClick={()=>setPage("search")}>{t.seeListings}</Btn>
              <Btn v="ghost" sz="sm">{t.chatWith}</Btn>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const UserDashPage = ({user,setPage,t})=>{
  const favCars=globalCars.filter(c=>globalFavorites.includes(c.id));
  return (
    <div style={{maxWidth:900,margin:"40px auto",padding:"0 20px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.text,marginBottom:24,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>👤 {t.myAccount}</h1>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:32}}>
        <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,padding:22}}>
          <div style={{fontSize:40,marginBottom:10}}>👤</div>
          <div style={{fontSize:18,fontWeight:800,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{user.name}</div>
          <div style={{fontSize:13,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif",marginBottom:4}}>{user.email}</div>
          <div style={{fontSize:11,color:C.muted,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.memberSince} {user.createdAt}</div>
        </div>
        <div style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:12,padding:22}}>
          <div style={{fontSize:14,fontWeight:800,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif",marginBottom:14}}>{t.quickAccess}</div>
          {[[`❤️ ${t.myFavs}`,"favorites"],[`🔀 ${t.compare}`,"compare"],[`🔖 ${t.savedSearches}`,"saved-searches"],[`🔍 ${t.startSearch}`,"search"]].map(([l,p])=>(
            <button key={p} onClick={()=>setPage(p)} style={{width:"100%",textAlign:"left",padding:"9px 12px",border:`1px solid ${C.border}`,borderRadius:6,background:"transparent",cursor:"pointer",fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",color:C.text,marginBottom:7,fontWeight:600}}>{l}</button>
          ))}
        </div>
      </div>
      {favCars.length>0&&(
        <div>
          <h2 style={{fontSize:17,fontWeight:800,color:C.text,marginBottom:14,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.myFavs}</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
            {favCars.map(c=><CarCard key={c.id} car={c} onFav={()=>{}} isFav t={t} onView={()=>setPage("car-"+c.id)} onCompare={()=>{}} inCompare={false}/>)}
          </div>
        </div>
      )}
    </div>
  );
};

// ─── APP ROOT ────────────────────────────────────────────────────────────────
export default function App(){
  const [page,setPageRaw]=useState("home");
  const [user,setUser]=useState(null);
  const [filters,setFilters]=useState({});
  const [lang,setLang]=useState("sq");
  const t=T[lang];

  const setPage=p=>{setPageRaw(p);window.scrollTo(0,0);};

  const render=()=>{
    if(page.startsWith("car-")){const id=parseInt(page.replace("car-",""));return <CarDetailPage carId={id} setPage={setPage} t={t} lang={lang}/>;}
    switch(page){
      case "home":return <HomePage setPage={setPage} setFilters={setFilters} user={user} t={t} lang={lang}/>;
      case "search":return <SearchPage initFilters={filters} setPage={setPage} t={t} user={user}/>;
      case "login":return <LoginPage setUser={setUser} setPage={setPage} t={t}/>;
      case "register":return <RegisterPage setPage={setPage} t={t}/>;
      case "dealer":return user?.role==="dealer"?<DealerDash user={user} setPage={setPage} t={t}/>:<LoginPage setUser={setUser} setPage={setPage} t={t}/>;
      case "admin":return user?.role==="admin"?<AdminDash user={user} setPage={setPage} t={t}/>:<LoginPage setUser={setUser} setPage={setPage} t={t}/>;
      case "user-dash":return user?<UserDashPage user={user} setPage={setPage} t={t}/>:<LoginPage setUser={setUser} setPage={setPage} t={t}/>;
      case "favorites":return <FavoritesPage setPage={setPage} t={t}/>;
      case "compare":return <ComparePage setPage={setPage} t={t}/>;
      case "dealers":return <DealersPage setPage={setPage} t={t}/>;
      case "saved-searches":return <SavedSearchesPage setPage={setPage} setFilters={setFilters} t={t}/>;
      default:return <HomePage setPage={setPage} setFilters={setFilters} user={user} t={t} lang={lang}/>;
    }
  };

  return (
    <div style={{minHeight:"100vh",background:C.light,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        button{font-family:'Plus Jakarta Sans',sans-serif;}
        input,select,textarea{font-family:'Plus Jakarta Sans',sans-serif;}
        ::-webkit-scrollbar{width:6px;}
        ::-webkit-scrollbar-track{background:transparent;}
        ::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.15);border-radius:3px;}
      `}</style>
      <Navbar user={user} setPage={setPage} setUser={setUser} lang={lang} setLang={setLang} t={t}/>
      {render()}
      <footer style={{background:C.darker,color:"rgba(255,255,255,0.4)",textAlign:"center",padding:"20px",fontSize:12,fontFamily:"'Plus Jakarta Sans',sans-serif",marginTop:0}}>
        © 2024 Rrokolo — {t.slogan} · info@rrokolo.com · 🇦🇱 🇷🇸 🇧🇦 🇽🇰 🇲🇰
      </footer>
    </div>
  );
}
