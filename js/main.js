/* ==========================================================================
   Dalcox Seafood - Bilingual Translation (EN/ES) & UI Interactions
   ========================================================================== */

const TRANSLATIONS = {
  en: {
    // Top bar & Navigation
    top_quote: "Request Quote",
    nav_home: "Home",
    nav_about: "About Us",
    nav_products: "Products",
    nav_logistics: "Logistics",
    nav_contact: "Contact Us",

    // Home Hero
    hero_eyebrow: "Dalcox Seafood Division",
    hero_title: "Premium Frozen Seafood From Ocean to Wholesale",
    hero_desc: "We import, distribute, and wholesale top-tier frozen seafood across the United States with strict cold-chain excellence.",
    hero_cta_products: "Explore Products",
    hero_cta_quote: "Request a Quote",

    // Home Intro
    intro_eyebrow: "Import & Wholesale",
    intro_title: "Trusted Frozen Seafood Supply for Retail & Foodservice",
    intro_desc: "Backed by Dalcox's international import expertise, our Seafood division delivers consistent quality, regulatory compliance, and reliable cold-chain logistics for wholesalers, supermarkets, and distributors.",
    milestone_title: "Why Dalcox Seafood?",
    milestone_desc: "Dedicated wholesale programs tailored to your volume and packaging needs—no retail intermediaries.",
    milestone_1: "Strict Cold-Chain Integrity (-18°C / 0°F)",
    milestone_2: "Vacuum-Packed & 10 lb Wholesale Boxes",
    milestone_3: "Direct Quote & Personalized B2B Service",

    // Home Mosaic
    mosaic_eyebrow: "Global Sourcing",
    mosaic_title: "Import of Premium Frozen Seafood for Distribution in the USA",
    mosaic_desc: "From responsibly sourced Mahi Mahi and Atlantic Salmon portions to Vannamei White Shrimp, we ensure steady supply and top-grade freshness in every shipment.",
    mosaic_card1_title: "Explore Our Products",
    mosaic_card1_desc: "Mahi Mahi, Salmon & Vannamei Shrimp in commercial cuts and sizes.",
    mosaic_card1_btn: "View Catalog",
    mosaic_card2_title: "Request a Quote",
    mosaic_card2_desc: "Contact our Miami & Parkland sales team for current availability and pricing.",
    mosaic_card2_btn: "Quote Now",

    // Home Featured Products
    feat_eyebrow: "Our Premium Line",
    feat_title: "Featured Frozen Seafood Products",
    feat_subtitle: "All items are available for wholesale distribution. Contact our sales team for tailored quotes based on volume and sizes.",

    // Product Cards
    prod_tag_fish: "Frozen Fish Portions",
    prod_tag_shrimp: "Frozen White Shrimp",
    prod_mahi_title: "Mahi Mahi Frozen",
    prod_mahi_desc: "Firm, mild-flavored white fish portions individually vacuum-sealed for maximum freshness and shelf life.",
    prod_salmon_title: "Salmon Frozen",
    prod_salmon_desc: "Rich, vibrant Atlantic salmon fillets portioned to commercial foodservice and retail standards.",
    prod_shrimp_title: "Shrimp Frozen (Vannamei)",
    prod_shrimp_desc: "Raw Peeled & Deveined (P&D) Vannamei White Shrimp available in Tail On and Tail Off 10 lb master boxes.",
    spec_format: "Format",
    spec_sizes: "Sizes",
    spec_packaging: "Packaging",
    spec_mahi_format: "Frozen Portions",
    spec_mahi_sizes: "6 oz & 8 oz",
    spec_mahi_pack: "Vacuum Sealed",
    spec_salmon_format: "Frozen Portions",
    spec_salmon_sizes: "6 oz & 8 oz",
    spec_salmon_pack: "Vacuum Sealed",
    spec_shrimp_format: "Raw P&D Tail On / Off",
    spec_shrimp_sizes: "16-20 to 41-50",
    spec_shrimp_pack: "Boxes x 10 Lb",
    btn_quote_product: "Request Quote",

    // Duotone Banner
    banner_title: "Ready to Supply Your Business with Premium Frozen Seafood?",
    banner_desc: "Partner with Dalcox Seafood for dependable cold-chain logistics, regulatory compliance, and competitive wholesale quotes.",
    banner_btn: "Contact Sales Team",

    // About Page
    about_banner: "About Us",
    about_bc: "About Us",
    about_eyebrow: "Who We Are",
    about_title: "Experience & Operational Excellence in Frozen Seafood",
    about_p1: "We are a team with extensive experience and continuous training in the import, distribution, and wholesale of Frozen Seafood. We are dedicated to delivering premium products globally with operational excellence.",
    about_p2: "As part of the Dalcox family, our Seafood division combines established US import infrastructure with specialized cold-storage management in Florida to serve wholesalers, supermarkets, and foodservice operators.",
    mission_eyebrow: "Our Purpose",
    mission_title: "Mission",
    mission_desc: "Generate value in the supply of Frozen Seafood for the global market, ensuring top-tier quality, regulatory compliance, and customized solutions for our clients.",
    vision_eyebrow: "Our Goal",
    vision_title: "Vision",
    vision_desc: "To be the first choice as a Frozen Seafood supplier for our customers.",

    // Products Page
    products_banner: "Products",
    products_bc: "Products",
    products_eyebrow: "Wholesale Catalog",
    products_title: "Our Premium Frozen Seafood Products",
    products_intro: "We supply wholesale quantities without public fixed pricing—every order is quoted directly to ensure the best market rate for your volume.",
    mahi_detail_p: "Wild-caught Mahi Mahi processed and quick-frozen to lock in natural texture and flavor. Ideal for restaurants, retailers, and foodservice distributors.",
    salmon_detail_p: "Premium frozen Salmon portions with uniform cut weight and vacuum-sealed protection against freezer burn, ready for wholesale distribution.",
    shrimp_detail_p: "Frozen Vannamei Shrimp Raw P&D packed in 10 lb boxes. Available in Tail On (sizes 16-20, 21-25, 26-30, 31-35, 36-40, 41-50) and Tail Off (sizes 16-20, 26-30, 31-35).",

    // Logistics Page
    logistics_banner: "Logistics",
    logistics_bc: "Logistics",
    logistics_eyebrow: "Cold Chain & Distribution",
    logistics_title: "Global Operational Reach & Logistics",
    logistics_p1: "Our dedicated and advanced cold-chain distribution network ensures the integrity and timely delivery of premium frozen seafood products to global and US domestic markets.",
    logistics_p2: "Operating through strategic South Florida ports and refrigerated warehousing in Parkland, FL, we coordinate customs clearance, cold storage, and wholesale pickup or delivery.",
    pillar_1_title: "Unbroken Cold Chain",
    pillar_1_desc: "Temperature-monitored storage and transit preserving product quality from origin to final destination.",
    pillar_2_title: "Strategic Port Access",
    pillar_2_desc: "Direct import operations through major Miami & South Florida maritime hubs for fast turnaround.",
    pillar_3_title: "Wholesale Pickup & Dispatch",
    pillar_3_desc: "Streamlined coordination for container loads, pallet orders, and scheduled warehouse pickups.",

    // Contact Page
    contact_banner: "Contact Us",
    contact_bc: "Contact Us",
    contact_eyebrow: "Get in Touch",
    contact_title: "Request a Wholesale Quote",
    contact_subtitle: "Tell us which products, presentations, and volumes you need. Our sales team will respond promptly with availability and pricing.",
    form_name: "Your Name *",
    form_company: "Company / Business Name",
    form_email: "Email Address *",
    form_phone: "Phone / WhatsApp",
    form_product: "Product of Interest *",
    form_opt_all: "General Seafood Quote",
    form_opt_shrimp_hlso: "Vannamei Shrimp HLSO (Headless Shell-On)",
    form_opt_shrimp_on: "Vannamei Shrimp Raw P&D Tail On (10 lb / Retail)",
    form_opt_shrimp_off: "Vannamei Shrimp Raw P&D Tail Off (10 lb / Retail)",
    form_opt_lobster: "Caribbean Spiny Lobster Tail (Panulirus argus)",
    form_opt_snapper: "Southern Red Snapper (Lutjanus purpureus)",
    form_opt_mahi: "Mahi Mahi Frozen (6 oz & 8 oz)",
    form_opt_salmon: "Salmon Frozen (6 oz & 8 oz)",
    form_opt_tuna: "Tuna Frozen (Loins & Steaks)",
    form_message: "Message / Estimated Volume *",
    form_submit: "Send Quote Request",
    form_success: "Thank you! Your email client has been opened with your quote request for sales3@dalcox.com. You can also reach us directly by phone or WhatsApp.",
    info_title: "Direct Sales & Pickup Info",
    info_desc: "Reach out to our Florida team for current price sheets, availability, and pickup scheduling.",
    info_address_label: "Warehouse / Pickup Address",

    // Footer
    footer_copy: "© Dalcox Seafood – All Rights Reserved, United States of America",
    card_hint: "Click for full details",
    modal_desc_title: "Description",
    modal_nutri_title: "Nutritional Properties (100g)",
    modal_seasons_title: "Availability"
  },
  es: {
    // Top bar & Navigation
    top_quote: "Solicitar Cotización",
    nav_home: "Inicio",
    nav_about: "Nosotros",
    nav_products: "Productos",
    nav_logistics: "Logística",
    nav_contact: "Contacto",

    // Home Hero
    hero_eyebrow: "División Dalcox Seafood",
    hero_title: "Mariscos Congelados de Máxima Calidad para Venta al por Mayor",
    hero_desc: "Importamos y distribuimos mariscos congelados premium en Estados Unidos y mercados globales bajo estricta cadena de frío.",
    hero_cta_products: "Ver Productos",
    hero_cta_quote: "Solicitar Cotización",

    // Home Intro
    intro_eyebrow: "Importación y Distribución",
    intro_title: "Abastecimiento Confiable para Supermercados, Retail y Foodservice",
    intro_desc: "Respaldados por la experiencia internacional de Dalcox, nuestra división Seafood garantiza calidad constante, cumplimiento normativo y logística refrigerada para mayoristas y distribuidores.",
    milestone_title: "¿Por qué Dalcox Seafood?",
    milestone_desc: "Programas mayoristas adaptados a su volumen y presentación, con atención comercial directa.",
    milestone_1: "Cadena de Frío Ininterrumpida (-18°C / 0°F)",
    milestone_2: "Empaque al Vacío y Cajas Mayoristas de 10 lb",
    milestone_3: "Cotización Directa y Atención B2B Personalizada",

    // Home Mosaic
    mosaic_eyebrow: "Alcance Global",
    mosaic_title: "Importación de Mariscos Congelados para Distribución en USA",
    mosaic_desc: "Desde porciones seleccionadas de Mahi Mahi y Salmón hasta Camarón Blanco Vannamei, aseguramos suministro continuo y frescura superior en cada embarque.",
    mosaic_card1_title: "Explora Nuestros Productos",
    mosaic_card1_desc: "Mahi Mahi, Salmón y Camarones Vannamei en cortes y tallas comerciales.",
    mosaic_card1_btn: "Ver Catálogo",
    mosaic_card2_title: "Solicita tu Cotización",
    mosaic_card2_desc: "Comunícate con nuestro equipo en Florida para disponibilidad y precios actualizados.",
    mosaic_card2_btn: "Cotizar Ahora",

    // Home Featured Products
    feat_eyebrow: "Línea Premium",
    feat_title: "Productos Destacados de Mariscos Congelados",
    feat_subtitle: "Todos nuestros productos se comercializan al por mayor. Solicita una cotización personalizada según volumen y tallas.",

    // Product Cards
    prod_tag_fish: "Porciones de Pescado",
    prod_tag_shrimp: "Camarón Blanco Congelado",
    prod_mahi_title: "Mahi Mahi Congelado",
    prod_mahi_desc: "Porciones de pescado blanco de textura firme y sabor suave, selladas al vacío individualmente para máxima frescura.",
    prod_salmon_title: "Salmón Congelado",
    prod_salmon_desc: "Filetes de salmón porcionados con estándar comercial para restaurantes, supermercados y distribuidores.",
    prod_shrimp_title: "Camarón Vannamei Congelado",
    prod_shrimp_desc: "Camarón blanco crudo pelado y desvenado (P&D) en presentaciones Tail On y Tail Off, cajas master de 10 lb.",
    spec_format: "Formato",
    spec_sizes: "Tallas / Peso",
    spec_packaging: "Empaque",
    spec_mahi_format: "Porciones Congeladas",
    spec_mahi_sizes: "6 oz y 8 oz",
    spec_mahi_pack: "Sellado al Vacío",
    spec_salmon_format: "Porciones Congeladas",
    spec_salmon_sizes: "6 oz y 8 oz",
    spec_salmon_pack: "Sellado al Vacío",
    spec_shrimp_format: "Crudo P&D Tail On / Off",
    spec_shrimp_sizes: "16-20 hasta 41-50",
    spec_shrimp_pack: "Cajas x 10 Lb",
    btn_quote_product: "Solicitar Cotización",

    // Duotone Banner
    banner_title: "¿Listo para Abastecer tu Negocio con Mariscos Congelados Premium?",
    banner_desc: "Trabaja con Dalcox Seafood y asegura logística refrigerada confiable, cumplimiento sanitario y cotizaciones mayoristas competitivas.",
    banner_btn: "Contactar a Ventas",

    // About Page
    about_banner: "Nosotros",
    about_bc: "Nosotros",
    about_eyebrow: "Quiénes Somos",
    about_title: "Experiencia y Excelencia Operativa en Mariscos Congelados",
    about_p1: "Somos un equipo con amplia experiencia y capacitación continua en la importación, distribución y venta al por mayor de Mariscos Congelados. Estamos dedicados a entregar productos premium a nivel global con excelencia operativa.",
    about_p2: "Como parte del grupo Dalcox, nuestra división Seafood combina infraestructura consolidada de importación en EE. UU. con gestión especializada en cadena de frío en Florida para atender a mayoristas, supermercados y foodservice.",
    mission_eyebrow: "Nuestro Propósito",
    mission_title: "Misión",
    mission_desc: "Generar valor en el suministro de Mariscos Congelados para el mercado global, asegurando calidad superior, cumplimiento normativo y soluciones personalizadas para nuestros clientes.",
    vision_eyebrow: "Nuestra Meta",
    vision_title: "Visión",
    vision_desc: "Ser la primera opción como proveedor de Mariscos Congelados para nuestros clientes.",

    // Products Page
    products_banner: "Productos",
    products_bc: "Productos",
    products_eyebrow: "Catálogo Mayorista",
    products_title: "Nuestros Productos de Mariscos Congelados",
    products_intro: "Trabajamos bajo modalidad mayorista sin precios públicos fijos; cada pedido se cotiza de forma directa para ofrecer la mejor tarifa según su volumen.",
    mahi_detail_p: "Mahi Mahi procesado y ultracongelado para conservar su textura natural y sabor. Ideal para restaurantes, cadenas de retail y distribuidores.",
    salmon_detail_p: "Porciones premium de Salmón congelado con peso uniforme y protección al vacío contra quemaduras por frío, listo para distribución mayorista.",
    shrimp_detail_p: "Camarón Vannamei crudo P&D empacado en cajas de 10 lb. Disponible en Tail On (tallas 16-20, 21-25, 26-30, 31-35, 36-40, 41-50) y Tail Off (tallas 16-20, 26-30, 31-35).",

    // Logistics Page
    logistics_banner: "Logística",
    logistics_bc: "Logística",
    logistics_eyebrow: "Cadena de Frío y Distribución",
    logistics_title: "Alcance Operativo Global y Logística",
    logistics_p1: "Nuestra red dedicada y avanzada de distribución en cadena de frío garantiza la integridad y entrega oportuna de mariscos congelados premium a mercados globales y dentro de EE. UU.",
    logistics_p2: "Operando a través de puertos estratégicos del sur de Florida y almacenamiento refrigerado en Parkland, FL, coordinamos despacho aduanero, cámara fría y entregas o retiros mayoristas.",
    pillar_1_title: "Cadena de Frío Continua",
    pillar_1_desc: "Almacenamiento y transporte monitoreados para preservar la calidad desde el origen hasta el destino final.",
    pillar_2_title: "Acceso Portuario Estratégico",
    pillar_2_desc: "Operaciones directas de importación por los principales puertos de Miami y el sur de Florida.",
    pillar_3_title: "Despacho y Recojo Mayorista",
    pillar_3_desc: "Coordinación ágil para contenedores completos, pallets y retiros programados en almacén.",

    // Contact Page
    contact_banner: "Contacto",
    contact_bc: "Contacto",
    contact_eyebrow: "Escríbenos",
    contact_title: "Solicita una Cotización Mayorista",
    contact_subtitle: "Indícanos qué productos, presentaciones y volúmenes necesitas. Nuestro equipo comercial responderá a la brevedad con disponibilidad y cotización.",
    form_name: "Nombre Completo *",
    form_company: "Empresa / Negocio",
    form_email: "Correo Electrónico *",
    form_phone: "Teléfono / WhatsApp",
    form_product: "Producto de Interés *",
    form_opt_all: "Cotización General de Mariscos",
    form_opt_shrimp_hlso: "Camarón Vannamei HLSO (Sin Cabeza con Cáscara)",
    form_opt_shrimp_on: "Camarón Vannamei Crudo P&D Tail On (10 lb / Minorista)",
    form_opt_shrimp_off: "Camarón Vannamei Crudo P&D Tail Off (10 lb / Minorista)",
    form_opt_lobster: "Cola de Langosta Espinosa Caribeña (Panulirus argus)",
    form_opt_snapper: "Pargo Rojo de Surinam (Lutjanus purpureus)",
    form_opt_mahi: "Mahi Mahi Congelado (6 oz y 8 oz)",
    form_opt_salmon: "Salmón Congelado (6 oz y 8 oz)",
    form_opt_tuna: "Atún Congelado (Lomos y Filetes)",
    form_message: "Mensaje / Volumen Estimado *",
    form_submit: "Enviar Solicitud de Cotización",
    form_success: "¡Gracias! Se abrió tu cliente de correo con la solicitud para sales3@dalcox.com. También puedes escribirnos por teléfono o WhatsApp.",
    info_title: "Contacto Directo y Recojo",
    info_desc: "Comunícate con nuestro equipo en Florida para listas de precios vigentes, disponibilidad y coordinación de recojo.",
    info_address_label: "Dirección de Almacén / Recojo",

    // Footer
    footer_copy: "© Dalcox Seafood – Todos los Derechos Reservados, Estados Unidos de América",
    card_hint: "Clic para ver ficha completa",
    modal_desc_title: "Descripción",
    modal_nutri_title: "Propiedades Nutricionales (100g)",
    modal_seasons_title: "Disponibilidad"
  }
};

const PRODUCT_DETAILS = {
  mahi: {
    image: "assets/img/scene-mahi.jpg",
    quoteParam: "mahi",
    en: {
      title: "MAHI MAHI",
      desc: "Firm, mild-flavored white fish portions individually vacuum-sealed (6 oz & 8 oz) to lock in natural freshness. Ideal for wholesale, restaurants, and retail.",
      nutri: [
        ["Energy", "85 kcal"],
        ["Protein", "18.5 g"],
        ["Total Fat", "0.7 g"],
        ["Format", "6 oz & 8 oz Vacuum"]
      ],
      origin: "Wild Caught • Year-Round"
    },
    es: {
      title: "MAHI MAHI",
      desc: "Porciones de pescado blanco firme y sabor suave, selladas al vacío individualmente (6 oz y 8 oz) para máxima frescura. Ideal para mayoristas y restaurantes.",
      nutri: [
        ["Energía", "85 kcal"],
        ["Proteínas", "18.5 g"],
        ["Grasa Total", "0.7 g"],
        ["Formato", "6 oz y 8 oz al Vacío"]
      ],
      origin: "Pesca Silvestre • Todo el año"
    }
  },
  salmon: {
    image: "assets/img/scene-salmon.jpg",
    quoteParam: "salmon",
    en: {
      title: "SALMON",
      desc: "Rich, vibrant Atlantic salmon portions (6 oz & 8 oz) with uniform cut weight and vacuum-sealed protection for commercial foodservice and retail.",
      nutri: [
        ["Energy", "208 kcal"],
        ["Protein", "20.4 g"],
        ["Omega-3 / Fat", "13.4 g"],
        ["Format", "6 oz & 8 oz Vacuum"]
      ],
      origin: "Cold-Chain • Year-Round"
    },
    es: {
      title: "SALMÓN",
      desc: "Porciones de salmón atlántico de color vibrante (6 oz y 8 oz) con peso uniforme y sellado al vacío para distribución mayorista y retail.",
      nutri: [
        ["Energía", "208 kcal"],
        ["Proteínas", "20.4 g"],
        ["Omega-3 / Grasa", "13.4 g"],
        ["Formato", "6 oz y 8 oz al Vacío"]
      ],
      origin: "Cadena de Frío • Todo el año"
    }
  },
  tuna: {
    image: "assets/img/scene-tuna.jpg",
    quoteParam: "tuna",
    en: {
      title: "TUNA",
      desc: "Premium frozen Tuna loins and steaks processed under strict cold-chain standards to preserve deep color, firm texture, and clean flavor.",
      nutri: [
        ["Energy", "130 kcal"],
        ["Protein", "28.0 g"],
        ["Total Fat", "1.0 g"],
        ["Format", "Frozen Loins / Steaks"]
      ],
      origin: "Wholesale • Year-Round"
    },
    es: {
      title: "ATÚN",
      desc: "Lomos y filetes de atún congelado premium procesados bajo estricta cadena de frío para conservar su color, textura firme y sabor limpio.",
      nutri: [
        ["Energía", "130 kcal"],
        ["Proteínas", "28.0 g"],
        ["Grasa Total", "1.0 g"],
        ["Formato", "Lomos y Filetes"]
      ],
      origin: "Venta Mayorista • Todo el año"
    }
  },
  shrimp: {
    image: "assets/img/scene-shrimp.jpg",
    quoteParam: "shrimp-tail-on",
    en: {
      title: "VANNAMEI SHRIMP",
      desc: "Farm-raised Vannamei White Shrimp in large commercial sizes. Offered in Headless Shell-On (HLSO) and Value-Added Raw P&D (Tail On & Tail Off) in retail bags and 10 lb restaurant boxes.",
      nutri: [
        ["Energy", "85 kcal"],
        ["Protein", "20.1 g"],
        ["Presentations", "HLSO, P&D T-ON & T-OFF"],
        ["Packaging", "Retail Bags & 10 Lb Boxes"]
      ],
      origin: "Farm-Raised • Year-Round"
    },
    es: {
      title: "CAMARÓN VANNAMEI",
      desc: "Langostino blanco de criadero en tallas grandes. Disponible en Headless Shell-On (HLSO) y Valor Agregado Crudo P&D (con cola y sin cola) en bolsas minoristas y cajas de 10 lb para restaurantes.",
      nutri: [
        ["Energía", "85 kcal"],
        ["Proteínas", "20.1 g"],
        ["Presentaciones", "HLSO, P&D T-ON y T-OFF"],
        ["Empaque", "Bolsas Minorista y Cajas 10 Lb"]
      ],
      origin: "De Criadero • Todo el año"
    }
  },
  lobster: {
    image: "assets/img/scene-lobster.jpg",
    quoteParam: "lobster",
    en: {
      title: "CARIBBEAN SPINY LOBSTER TAIL",
      desc: "Wild-caught Caribbean Spiny Lobster Tail (Panulirus argus). Clawless species with rich, sweet white tail meat, prized for premium foodservice and wholesale.",
      nutri: [
        ["Energy", "89 kcal"],
        ["Protein", "19.0 g"],
        ["Total Fat", "0.9 g"],
        ["Species", "Panulirus argus"]
      ],
      origin: "Caribbean • Year-Round"
    },
    es: {
      title: "COLA DE LANGOSTA CARIBEÑA",
      desc: "Cola de Langosta Espinosa Caribeña (Panulirus argus). Especie sin tenazas cuya carne blanca se concentra en la cola, reconocida por su sabor superior.",
      nutri: [
        ["Energía", "89 kcal"],
        ["Proteínas", "19.0 g"],
        ["Grasa Total", "0.9 g"],
        ["Especie", "Panulirus argus"]
      ],
      origin: "Caribe • Todo el año"
    }
  },
  snapper: {
    image: "assets/img/scene-snapper.jpg",
    quoteParam: "snapper",
    en: {
      title: "SOUTHERN RED SNAPPER",
      desc: "Southern Red Snapper from Suriname (Lutjanus purpureus), a prized marine fish from the northern Brazil and Guianas shelf known for its firm, sweet white flesh.",
      nutri: [
        ["Energy", "100 kcal"],
        ["Protein", "20.5 g"],
        ["Total Fat", "1.3 g"],
        ["Species", "Lutjanus purpureus"]
      ],
      origin: "Suriname / Guianas • Year-Round"
    },
    es: {
      title: "PARGO ROJO DE SURINAM",
      desc: "Pargo colorado de Surinam (Lutjanus purpureus), pez marino muy apreciado por la calidad de su carne blanca, proveniente del norte de Brasil y las Guayanas.",
      nutri: [
        ["Energía", "100 kcal"],
        ["Proteínas", "20.5 g"],
        ["Grasa Total", "1.3 g"],
        ["Especie", "Lutjanus purpureus"]
      ],
      origin: "Surinam / Guayanas • Todo el año"
    }
  }
};

function getInitialLang() {
  const saved = localStorage.getItem("dalcox_seafood_lang");
  if (saved === "en" || saved === "es") return saved;
  const browserLang = (navigator.language || "en").toLowerCase();
  return browserLang.startsWith("es") ? "es" : "en";
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang;
  localStorage.setItem("dalcox_seafood_lang", lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Language
  const currentLang = getInitialLang();
  applyLanguage(currentLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  // Mobile Menu Toggle
  const toggle = document.getElementById("mobileToggle");
  const navRight = document.getElementById("navRight");
  if (toggle && navRight) {
    toggle.addEventListener("click", () => {
      navRight.classList.toggle("open");
    });
  }

  // Pre-select product on Contact Page if ?product=... is in URL
  const params = new URLSearchParams(window.location.search);
  const prodParam = params.get("product");
  const productSelect = document.getElementById("productSelect");
  if (prodParam && productSelect) {
    productSelect.value = prodParam;
  }

  // Handle Quote Form Submission via mailto (static hosting friendly)
  const quoteForm = document.getElementById("quoteForm");
  const formStatus = document.getElementById("formStatus");
  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("qName").value.trim();
      const company = document.getElementById("qCompany").value.trim();
      const email = document.getElementById("qEmail").value.trim();
      const phone = document.getElementById("qPhone").value.trim();
      const product = document.getElementById("productSelect").selectedOptions[0].text;
      const message = document.getElementById("qMessage").value.trim();

      const subject = encodeURIComponent(`[Dalcox Seafood Quote] ${product} - ${company || name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nCompany: ${company || "N/A"}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nProduct: ${product}\n\nMessage / Volume:\n${message}`
      );

      window.location.href = `mailto:sales3@dalcox.com?subject=${subject}&body=${body}`;
      if (formStatus) {
        formStatus.classList.add("show");
      }
    });
  }

  // Product Detail Modal (Dalcox Produce-style 2-level showcase)
  const modal = document.getElementById("productModal");
  const modalClose = document.getElementById("modalClose");
  let activeProductKey = null;

  function renderModal(key) {
    const item = PRODUCT_DETAILS[key];
    if (!item || !modal) return;
    activeProductKey = key;
    const lang = getInitialLang();
    const data = item[lang] || item.en;

    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalDesc").textContent = data.desc;
    document.getElementById("modalImage").src = item.image;
    document.getElementById("modalImage").alt = data.title;
    document.querySelector(".modal-sheet").style.backgroundImage = `url('${item.image}')`;
    document.getElementById("modalOrigin").textContent = data.origin;
    document.getElementById("modalQuoteBtn").href = `contact.html?product=${item.quoteParam}`;

    const nutriList = document.getElementById("modalNutri");
    nutriList.innerHTML = data.nutri
      .map(([label, val]) => `<li><span>${label}</span><strong>${val}</strong></li>`)
      .join("");
  }

  document.querySelectorAll(".showcase-card[data-product]").forEach((card) => {
    card.addEventListener("click", () => {
      renderModal(card.getAttribute("data-product"));
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
    activeProductKey = null;
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Re-render open modal if language is switched
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (activeProductKey) renderModal(activeProductKey);
    });
  });
});
