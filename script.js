// Put your real WhatsApp number in international format, without + or spaces.
const WHATSAPP_NUMBER = "212600000000";
const translations = {
  ar: {
    navHome:"الرئيسية",navAbout:"من نحن",navProducts:"منتجاتنا",navContact:"الطلب والتواصل",
    heroKicker:"نكهة الأصالة… ولمسة من الحب",heroTitle:"حلويات مغربية<br><em>تجمع الذوق والفخامة</em>",
    heroText:"كل قطعة حكاية من التراث المغربي، محضّرة بعناية لتزيّن مناسباتكم وتخلّي لحظاتكم أحلى.",
    heroProducts:"اكتشفوا حلوياتنا",heroOrder:"اطلبوا الآن",aboutKicker:"مرحبا بكم",aboutTitle:"الأصالة في كل مذاق",
    aboutText:"في حلويات الأصالة نحتفي بالذوق المغربي الأصيل، ونقدّم حلويات مصنوعة بعناية، مناسبة للضيافة، الأعياد، الأعراس وكل مناسبة تستحق الفرحة.",
    value1Title:"محضّرة بحب",value1Text:"عناية بالتفاصيل في كل قطعة.",value2Title:"ذوق أصيل",value2Text:"نكهات مستوحاة من تراثنا المغربي.",value3Title:"لمسة راقية",value3Text:"تقديم جميل يليق بمناسباتكم.",
    productsKicker:"اختاروا المذاق اللي كيعجبكم",productsTitle:"من حلوياتنا",productsText:"حلويات تقليدية وعصرية من تحضيرنا. تواصلوا معنا لمعرفة المتوفر وتفاصيل الطلب.",
    product1Title:"حلوى الشوكولاتة",product1Text:"قطع طرية بنكهة الشوكولاتة.",product2Title:"حلويات مزينة",product2Text:"تزيين بالشوكولاتة البيضاء والداكنة.",product3Title:"حلويات باللوز",product3Text:"مذاق غني ولمسة تزيين أنيقة.",orderProduct:"طلب هذا المنتج",
    quote:"حلاوة كتجمعنا… وذكريات كتبقى",contactKicker:"مرحبا بطلباتكم",contactTitle:"خلّيو مناسبتكم أحلى",contactText:"للطلب أو الاستفسار على الأنواع، الأثمنة والتوصيل، تواصلوا معنا مباشرة.",whatsapp:"تواصلوا معنا عبر واتساب",phoneNote:"خاصكم تبدلو رقم واتساب داخل script.js قبل استعمال الزر.",footerTagline:"نكهة مغربية بلمسة راقية",waMessage:"السلام عليكم، بغيت نستفسر على حلويات الأصالة والطلب."
  },
  fr: {
    navHome:"Accueil",navAbout:"À propos",navProducts:"Nos produits",navContact:"Commande & contact",
    heroKicker:"Le goût de l’authenticité, avec amour",heroTitle:"Pâtisseries marocaines<br><em>élégance et gourmandise</em>",
    heroText:"Chaque douceur raconte un morceau du patrimoine marocain, préparée avec soin pour embellir vos fêtes et vos moments précieux.",
    heroProducts:"Découvrir nos douceurs",heroOrder:"Commander",aboutKicker:"Bienvenue",aboutTitle:"L’authenticité dans chaque bouchée",
    aboutText:"Halawiyat Al Assala célèbre les saveurs marocaines et propose des pâtisseries préparées avec soin pour les réceptions, fêtes, mariages et toutes les belles occasions.",
    value1Title:"Préparé avec amour",value1Text:"Le soin du détail dans chaque pièce.",value2Title:"Saveurs authentiques",value2Text:"Inspirées du patrimoine marocain.",value3Title:"Une touche élégante",value3Text:"Des présentations pour vos occasions.",
    productsKicker:"Choisissez votre gourmandise",productsTitle:"Nos douceurs",productsText:"Des pâtisseries traditionnelles et modernes. Contactez-nous pour connaître les disponibilités et les détails.",
    product1Title:"Biscuits au chocolat",product1Text:"Petites douceurs au goût chocolaté.",product2Title:"Pâtisseries décorées",product2Text:"Décor au chocolat blanc et noir.",product3Title:"Biscuits aux amandes",product3Text:"Saveur généreuse et décoration élégante.",orderProduct:"Commander ce produit",
    quote:"Des douceurs qui nous rassemblent et créent des souvenirs",contactKicker:"Vos commandes sont les bienvenues",contactTitle:"Rendez vos occasions plus douces",contactText:"Pour commander ou demander les variétés, les prix et la livraison, contactez-nous directement.",whatsapp:"Nous contacter sur WhatsApp",phoneNote:"Modifiez le numéro WhatsApp dans script.js avant d’utiliser le bouton.",footerTagline:"Saveurs marocaines, touche raffinée",waMessage:"Bonjour, je souhaite avoir des informations et passer commande chez Halawiyat Al Assala."
  },
  en: {
    navHome:"Home",navAbout:"About",navProducts:"Products",navContact:"Order & contact",
    heroKicker:"Authentic flavor, made with love",heroTitle:"Moroccan sweets<br><em>made for beautiful moments</em>",
    heroText:"Each sweet carries a taste of Moroccan heritage, carefully prepared to make your celebrations and special moments even sweeter.",
    heroProducts:"Explore our sweets",heroOrder:"Order now",aboutKicker:"Welcome",aboutTitle:"Authenticity in every bite",
    aboutText:"Halawiyat Al Assala celebrates Moroccan flavors with carefully prepared sweets for hospitality, holidays, weddings, and every occasion worth celebrating.",
    value1Title:"Made with love",value1Text:"Care and attention in every piece.",value2Title:"Authentic flavor",value2Text:"Inspired by Moroccan heritage.",value3Title:"Elegant touch",value3Text:"Beautiful presentation for your occasions.",
    productsKicker:"Choose your favorite treat",productsTitle:"Our sweets",productsText:"Traditional and modern sweets. Contact us for availability and order details.",
    product1Title:"Chocolate cookies",product1Text:"Tender bites with chocolate flavor.",product2Title:"Decorated sweets",product2Text:"Decorated with white and dark chocolate.",product3Title:"Almond sweets",product3Text:"Rich flavor with elegant decoration.",orderProduct:"Order this item",
    quote:"Sweet moments bring us together and make memories",contactKicker:"We welcome your orders",contactTitle:"Make your occasion sweeter",contactText:"Contact us directly for orders, varieties, prices, and delivery information.",whatsapp:"Contact us on WhatsApp",phoneNote:"Update the WhatsApp number in script.js before using the button.",footerTagline:"Moroccan flavor with an elegant touch",waMessage:"Hello, I'd like to ask about sweets and place an order with Halawiyat Al Assala."
  }
};
let currentLang = "ar";
function applyLanguage(lang){
  currentLang=lang;
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.body.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(translations[lang][key]) el.innerHTML=translations[lang][key];
  });
  document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("active",b.dataset.lang===lang));
  setWhatsapp(translations[lang].waMessage);
}
document.querySelectorAll("[data-lang]").forEach(button=>button.addEventListener("click",()=>applyLanguage(button.dataset.lang)));
function setWhatsapp(message){
  document.getElementById("whatsapp").href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
document.querySelectorAll(".order-link").forEach(link=>{
  link.addEventListener("click",()=>{
    const productName=translations[currentLang][link.dataset.productKey];
    setWhatsapp((currentLang==="ar"?"السلام عليكم، بغيت نطلب: ":currentLang==="fr"?"Bonjour, je souhaite commander : ":"Hello, I would like to order: ")+productName);
  });
});
document.getElementById("year").textContent=new Date().getFullYear();
const menuButton=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
menuButton.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",open);
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
applyLanguage("ar");
