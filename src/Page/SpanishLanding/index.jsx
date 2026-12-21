import React from "react";
import { Link } from "react-router-dom";
import BannerInnerSection from "../../Components/Banner/Inner";
import HeadTitle from "../../Components/Head/HeadTitle";
import { faqSchema } from "../../Data/seoConfig";

const supportItems = [
    "SEO local y visibilidad en Google Maps",
    "Creación de páginas web que convierten visitas en clientes",
    "Google Ads y Meta Ads gestionados con objetivos claros",
    "Reportes mensuales claros, sin tecnicismos",
];

const sections = [
    {
        heading: "Aparecer en Google: SEO para negocios en Toronto",
        body: "Cuando un cliente busca su servicio, Google decide en segundos qué negocios mostrar. Trabajamos su SEO para que su negocio aparezca en Google y en Google Maps en las búsquedas que traen clientes: las palabras correctas, páginas de servicios claras y una presencia local consistente en Toronto y todo el GTA.",
    },
    {
        heading: "Creación de páginas web en Toronto",
        body: "Diseñamos páginas web rápidas, claras y pensadas para convertir: que expliquen su oferta en segundos, muestren pruebas de confianza y hagan que llamar o pedir una cotización sea el paso más fácil. El diseño de páginas web en Toronto que hacemos está construido para posicionar en Google desde la base, no como un parche posterior.",
    },
    {
        heading: "Publicidad que trae clientes: Google Ads y Meta Ads",
        body: "Gestionamos campañas en Google Ads y en Facebook e Instagram (Meta Ads) dirigidas a su zona de servicio y a su cliente ideal. Cada campaña se mide por llamadas y solicitudes reales, no por métricas de vanidad, y usted ve cada mes qué funcionó y qué sigue.",
    },
    {
        heading: "Atención en español, sin intermediarios",
        body: "Su negocio atiende a sus clientes en español; su marketing también debería hablarle en su idioma. Con Rav Link usted explica su negocio una sola vez, en español, y recibe estrategia, avances y reportes en español — servimos a negocios hispanohablantes en Toronto, North York, Vaughan, Mississauga, Brampton, Scarborough y todo Ontario, de forma remota y en persona.",
    },
];

const processSteps = [
    "Análisis gratuito de crecimiento: revisamos su presencia actual en Google y su sitio web.",
    "Plan a su medida: servicios, zonas y prioridades claras, con precios definidos antes de empezar.",
    "Lanzamiento: construimos o mejoramos sus páginas, perfiles y campañas.",
    "Reporte y mejora cada mes: usted ve el avance y ajustamos lo que trae mejores resultados.",
];

const faqs = [
    {
        question: "¿Atienden en español?",
        answer:
            "Sí. Puede explicarnos su negocio, sus servicios y sus metas completamente en español, y recibirá la estrategia, los avances y los reportes mensuales en español. Es la forma más directa de que nada se pierda en la traducción.",
    },
    {
        question: "¿Cuánto cuesta el marketing digital en Toronto?",
        answer:
            "Depende de los servicios que necesite y de su mercado. Empezamos con un análisis gratuito de crecimiento y le presentamos un alcance claro con precios definidos antes de comenzar, para que sepa exactamente qué incluye cada mes. En nuestra página de precios puede ver cómo se estructuran nuestros planes mensuales.",
    },
    {
        question: "¿Cuánto tiempo tarda el SEO en dar resultados?",
        answer:
            "Los primeros avances — páginas más fuertes, mejor visibilidad y más impresiones — suelen verse en los primeros meses. Posiciones y clientes más constantes se construyen normalmente en un plazo de tres a seis meses de trabajo continuo. El SEO se acumula: lo que se construye hoy sigue trabajando por su negocio cada mes.",
    },
    {
        question: "¿Trabajan con negocios fuera de Toronto?",
        answer:
            "Sí. Servimos a negocios en todo el GTA y Ontario — incluyendo Vaughan, Mississauga, Brampton, Scarborough y Barrie — de forma remota y en persona. Si sus clientes están en el GTA, su marketing puede estarlo también.",
    },
];

const links = [
    { label: "Agencia SEO en Toronto", href: "/seo-agency-toronto" },
    { label: "Diseño de páginas web en Toronto", href: "/website-design-toronto" },
    { label: "Precios", href: "/pricing" },
    { label: "Contacto", href: "/contact" },
];

function SpanishLandingPage() {
    return (
        <>
            <HeadTitle seoKey="spanishToronto" schema={faqSchema(faqs)} />
            <BannerInnerSection title="Marketing Digital en Toronto" currentPage="En español" />
            <div className="section pb-0">
                <div className="hero-container">
                    <div className="d-flex flex-column gspace-5">
                        <div className="row row-cols-lg-2 row-cols-1 grid-spacer-5 align-items-center">
                            <div className="col col-lg-7">
                                <div className="d-flex flex-column gspace-2">
                                    <div className="sub-heading">
                                        <i className="fa-regular fa-circle-dot"></i>
                                        <span>Toronto y el GTA · En español</span>
                                    </div>
                                    <h2 className="title-heading">
                                        Aparezca en Google y consiga más clientes en Toronto
                                    </h2>
                                    <p>
                                        Rav Link es una agencia de marketing digital en Toronto que ayuda a
                                        negocios hispanohablantes a aparecer en Google y en las respuestas de
                                        la inteligencia artificial: SEO, creación de páginas web, Google Ads
                                        y Meta Ads, con atención en español de principio a fin.
                                    </p>
                                </div>
                            </div>
                            <div className="col col-lg-5">
                                <div className="card service-included">
                                    <h2>Cómo le ayudamos</h2>
                                    <div className="underline-accent-short"></div>
                                    <ul className="check-list">
                                        {supportItems.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="row row-cols-lg-2 row-cols-1 grid-spacer-5">
                            {sections.map((section) => (
                                <div className="col" key={section.heading}>
                                    <div className="card card-service h-100">
                                        <h2>{section.heading}</h2>
                                        <p>{section.body}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="row row-cols-lg-2 row-cols-1 grid-spacer-5">
                            <div className="col">
                                <div className="card service-included h-100">
                                    <h2>Nuestro proceso</h2>
                                    <div className="underline-accent-short"></div>
                                    <ul className="check-list">
                                        {processSteps.map((step) => (
                                            <li key={step}>{step}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <div className="col">
                                <div className="card card-service h-100">
                                    <h2>Precios claros desde el inicio</h2>
                                    <p>
                                        Nada de sorpresas: antes de empezar, usted sabe qué incluye su plan
                                        y cuánto cuesta cada mes. Nuestros planes mensuales cubren contenido
                                        y publicidad, y el SEO se planifica según sus servicios y su zona.
                                    </p>
                                    <div className="link-wrapper">
                                        <Link to="/pricing">Ver precios y planes</Link>
                                        <i className="fa-solid fa-circle-arrow-right"></i>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="d-flex flex-column gspace-3">
                            <div className="d-flex flex-column text-center align-items-center gspace-2">
                                <div className="sub-heading">
                                    <i className="fa-regular fa-circle-dot"></i>
                                    <span>Preguntas frecuentes</span>
                                </div>
                                <h2 className="title-heading heading-container heading-container-medium">
                                    Lo que nos preguntan los negocios hispanohablantes
                                </h2>
                            </div>
                            <div className="row row-cols-lg-2 row-cols-1 grid-spacer-2">
                                {faqs.map((faq) => (
                                    <div className="col" key={faq.question}>
                                        <div className="card card-service h-100">
                                            <h3>{faq.question}</h3>
                                            <p>{faq.answer}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="card service-recent">
                            <h2>Explore nuestros servicios</h2>
                            <div className="underline-accent-short"></div>
                            <ul className="single-service-list">
                                {links.map((link) => (
                                    <li key={link.href}>
                                        <Link to={link.href}>{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="cta-service-banner">
                            <div className="spacer"></div>
                            <h2 className="title-heading">Reserve su análisis gratuito de crecimiento</h2>
                            <p>
                                Cuéntenos qué hace su negocio y a qué clientes quiere llegar. Le diremos
                                con honestidad cuál es el siguiente paso correcto para aparecer en Google
                                y conseguir más clientes en Toronto y el GTA.
                            </p>
                            <div className="link-wrapper">
                                <Link to="/growth-check" data-ga-location="spanish_landing">
                                    Empezar mi análisis gratuito
                                </Link>
                                <i className="fa-solid fa-circle-arrow-right"></i>
                            </div>
                            <div className="link-wrapper">
                                <Link to="/contact">Hablar con nuestro equipo</Link>
                                <i className="fa-solid fa-circle-arrow-right"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default SpanishLandingPage;
