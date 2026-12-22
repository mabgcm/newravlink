import React from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import HeadTitle from "../../Components/Head/HeadTitle";
import BannerInnerSection from "../../Components/Banner/Inner";
import BlogPostSection from "../../Components/Blog/SinglePost";

const defaultSlug = "how-toronto-businesses-rank-higher-on-google-maps";

const articleSchema = ({ slug, headline, description, image, datePublished }) => ({
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    image,
    author: {
        "@type": "Organization",
        name: "Rav Link Inc.",
    },
    publisher: {
        "@type": "Organization",
        name: "Rav Link Inc.",
        logo: {
            "@type": "ImageObject",
            url: "https://ravlink.ca/assets/images/ravlink-logo.png",
        },
    },
    datePublished,
    dateModified: datePublished,
    mainEntityOfPage: `https://ravlink.ca/blog/${slug}`,
});

const postSeo = {
    "how-mcaze-renovation-gets-found-online": {
        bannerTitle: {
            en: "How McAze Renovation Gets Found Online",
            tr: "McAze Renovation İnternette Nasıl Bulunuyor?",
        },
        title: "How McAze Renovation Gets Found Online | Rav Link Inc.",
        description:
            "How Rav Link rebuilt McAze Renovation's online presence: a Search Console cleanup, a page for every service and service area, and cost-guide content that homeowners actually find.",
        ogTitle: "How McAze Renovation Gets Found Online",
        ogDescription:
            "A GTA contractor's marketing, fixed step by step: dead pages redirected, service pages rebuilt, and content written from real jobs.",
        ogImage: "https://mcaze.ca/images/site/homepage-hero-mcaze-team.webp",
        schema: [
            articleSchema({
                slug: "how-mcaze-renovation-gets-found-online",
                headline: "How McAze Renovation Gets Found Online",
                description:
                    "How Rav Link rebuilt McAze Renovation's online presence: a Search Console cleanup, a page for every service and service area, and cost-guide content that homeowners actually find.",
                image: "https://mcaze.ca/images/site/homepage-hero-mcaze-team.webp",
                datePublished: "2026-12-15",
            }),
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "How long does it take for a contractor's website to start bringing in leads?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "The technical cleanup works fastest — redirects and sitemap fixes are picked up within days to a few weeks. New service pages and content take longer, usually two to three months to settle into search results.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Does a contractor really need a separate page for each service and city?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Yes, if you want to be found for those searches. Google ranks pages, not businesses, in organic results. One generic services page cannot outrank a competitor's dedicated basement page for a basement search — and the pages must be genuinely useful, not thin copies with the city swapped in.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "What is the first thing to fix on a contractor website?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Find out what Google already has in its index for you. Dead pages, missing service pages and an outdated sitemap are the cheapest wins available, and they come before any redesign or ad spend.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Can a small contractor do this without an agency?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "The basics, yes. Where an agency earns its fee is the order of operations, the technical details, and getting it done while you are on job sites.",
                        },
                    },
                ],
            },
        ],
    },
    "how-toronto-businesses-rank-higher-on-google-maps": {
        bannerTitle: {
            en: "How Toronto Businesses Rank Higher on Google Maps",
            tr: "Toronto İşletmeleri Google Haritalar'da Nasıl Daha Yukarı Çıkar?",
        },
        title: "How Toronto Businesses Rank Higher on Google Maps | Rav Link Inc.",
        description:
            "Learn how Toronto businesses can improve Google Maps rankings with Google Business Profile optimization, NAP consistency, reviews, citations, and local SEO.",
        ogTitle: "How Toronto Businesses Rank Higher on Google Maps",
        ogDescription: "A practical local SEO guide for Toronto and GTA businesses that want stronger Google Maps visibility.",
        ogImage: "https://ravlink.ca/assets/images/google-maps-local-seo-toronto.jpg",
        schema: articleSchema({
            slug: "how-toronto-businesses-rank-higher-on-google-maps",
            headline: "How Toronto Businesses Rank Higher on Google Maps",
            description:
                "A local SEO guide for improving Google Maps visibility with stronger profiles, reviews, citations, and local authority.",
            image: "https://ravlink.ca/assets/images/google-maps-local-seo-toronto.jpg",
            datePublished: "2026-05-20",
        }),
    },
    "growth-strategies-for-digital-business": {
        bannerTitle: {
            en: "Growth Strategies for Digital Business",
            tr: "Dijital İşletmeler İçin Sürdürülebilir Büyüme Stratejileri",
        },
        title: "Growth Strategies for Digital Business | Rav Link Inc.",
        description:
            "Learn how digital businesses can connect positioning, SEO, paid ads, websites, and reporting into a practical growth system.",
        ogTitle: "Growth Strategies for Digital Business",
        ogDescription: "A practical guide to building a measurable digital growth system across SEO, ads, websites, and reporting.",
        ogImage: "https://ravlink.ca/assets/images/servicehero.jpeg",
        schema: articleSchema({
            slug: "growth-strategies-for-digital-business",
            headline: "Growth Strategies for Digital Business",
            description:
                "A practical guide to building a measurable digital growth system across SEO, ads, websites, and reporting.",
            image: "https://ravlink.ca/assets/images/servicehero.jpeg",
            datePublished: "2025-04-14",
        }),
    },
    "why-most-contractor-websites-dont-convert": {
        bannerTitle: {
            en: "Why Most Contractor Websites Don’t Convert",
            tr: "Neden Çoğu Contractor Web Sitesi Dönüşüm Getirmez?",
        },
        title: "Why Most Contractor Websites Don’t Convert | Rav Link Inc.",
        description:
            "Learn why most contractor websites fail to convert visitors into quote requests, and how better contractor website design, proof, local SEO, and CTAs improve lead flow.",
        ogTitle: "Why Most Contractor Websites Don’t Convert",
        ogDescription: "A contractor marketing guide to fixing weak websites, poor proof, local SEO gaps, and quote request friction.",
        ogImage: "https://ravlink.ca/assets/images/construction.jpg",
        schema: articleSchema({
            slug: "why-most-contractor-websites-dont-convert",
            headline: "Why Most Contractor Websites Don’t Convert",
            description:
                "A contractor marketing guide to fixing weak websites, poor proof, local SEO gaps, and quote request friction.",
            image: "https://ravlink.ca/assets/images/construction.jpg",
            datePublished: "2026-05-20",
        }),
    },
    "why-your-competitor-shows-up-on-google-maps-and-you-dont": {
        bannerTitle: {
            en: "Why Your Competitor Shows Up on Google Maps and You Don't",
            tr: "Rakibiniz Google Haritalar'da Çıkıyor, Siz Neden Çıkmıyorsunuz?",
        },
        title: "Why Your Competitor Shows Up on Google Maps and You Don't | Rav Link Inc.",
        description:
            "Your competitor shows up on Google Maps and you don't? Google ranks profiles on relevance, distance and prominence — here's how to fix what you control.",
        ogTitle: "Why Your Competitor Shows Up on Google Maps and You Don't",
        ogDescription: "Why your competitor shows up on Google Maps and you don't — and the two fixes you control: the right primary category and a steady flow of real reviews.",
        ogImage: "https://images.pexels.com/photos/35969/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200",
        schema: [
            articleSchema({
                slug: "why-your-competitor-shows-up-on-google-maps-and-you-dont",
                headline: "Why Your Competitor Shows Up on Google Maps and You Don't",
                description:
                    "Why your competitor shows up on Google Maps and you don't — and the two fixes you control: the right primary category and a steady flow of real reviews.",
                image: "https://images.pexels.com/photos/35969/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200",
                datePublished: "2026-11-20",
            }),
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "How does Google decide the top 3 on Maps?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Google ranks Business Profiles on relevance, distance, and prominence: how well your profile matches the search, how close you are to the searcher, and how well known and trusted your business looks. The map pack ranks profiles, not web pages — which is why a complete profile matters as much as a good website.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Do Google Business Profile posts help my ranking?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "No measurable impact, according to a controlled Sterling Sky test: three profiles, weekly posts for nine weeks, 441 keywords tracked, and no change in local-pack rankings. Posts are still useful as a shop window for people who already found you — they help a searcher choose you, they just do not move your ranking.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Can I add keywords or my city to my business name?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "It is better not to. A keyword-stuffed name ranks well in the data but violates Google's guidelines, it is a common suspension cause, and competitors can suggest an edit to your listing. Keep your real business name and put keywords in your description, services, and posts instead.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "How long does it take to see results?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "The category fix is fast — minutes to change, and Google picks it up quickly. Reviews are the slow part: a steady flow builds over months, and there is no overnight fix. That is normal, and it is also why starting the habit now matters more than any single change.",
                        },
                    },
                ],
            },
        ],
    },
    "wordpress-website-designer-barrie": {
        bannerTitle: {
            en: "WordPress vs Wix: Choosing the Right Website for Your Barrie Business",
            tr: "WordPress mi Wix mi: Barrie İşletmeniz İçin Doğru Web Sitesi Seçimi",
        },
        title: {
            en: "WordPress vs Wix: Choosing the Right Website for Your Barrie Business | Rav Link Inc.",
            tr: "WordPress mi Wix mi: Barrie İşletmeniz İçin Doğru Web Sitesi Seçimi | Rav Link Inc.",
        },
        description: {
            en: "WordPress or Wix? A practical guide for Barrie businesses on control, cost, SEO, and when hiring a website designer is worth it.",
            tr: "WordPress mi Wix mi? Barrie işletmeleri için kontrol, maliyet, SEO ve bir web tasarımcısıyla çalışmanın ne zaman değdiğine dair pratik bir rehber.",
        },
        ogTitle: {
            en: "WordPress vs Wix: Choosing the Right Website for Your Barrie Business",
            tr: "WordPress mi Wix mi: Barrie İşletmeniz İçin Doğru Web Sitesi Seçimi",
        },
        ogDescription: {
            en: "WordPress or Wix? A practical guide for Barrie businesses on control, cost, SEO, and when hiring a website designer is worth it.",
            tr: "WordPress mi Wix mi? Barrie işletmeleri için kontrol, maliyet, SEO ve bir web tasarımcısıyla çalışmanın ne zaman değdiğine dair pratik bir rehber.",
        },
        ogImage: "https://ravlink.ca/assets/images/servicehero.jpeg",
        schema: articleSchema({
            slug: "wordpress-website-designer-barrie",
            headline: "WordPress vs Wix: Choosing the Right Website for Your Barrie Business",
            description:
                "WordPress or Wix? A practical guide for Barrie businesses on control, cost, SEO, and when hiring a website designer is worth it.",
            image: "https://ravlink.ca/assets/images/servicehero.jpeg",
            datePublished: "2026-12-20",
        }),
    },
    "ranking-service-area-businesses-multiple-cities": {
        bannerTitle: {
            en: "How Service-Area Businesses Rank in Multiple Cities (Without Duplicate Pages)",
            tr: "Hizmet Bölgesi İşletmeleri Birden Çok Şehirde Nasıl Sıralanır? (Kopya Sayfalar Olmadan)",
        },
        title: {
            en: "How Service-Area Businesses Rank in Multiple Cities (Without Duplicate Pages) | Rav Link Inc.",
            tr: "Hizmet Bölgesi İşletmeleri Birden Çok Şehirde Nasıl Sıralanır? (Kopya Sayfalar Olmadan) | Rav Link Inc.",
        },
        description: {
            en: "One business, several cities, no copy-paste pages: the location page, profile, and internal linking strategy that helps service-area businesses rank in every city they serve.",
            tr: "Tek işletme, birden çok şehir, kopyala-yapıştır sayfalar yok: hizmet bölgesi işletmelerinin hizmet verdikleri her şehirde sıralanmasına yardımcı olan konum sayfası, profil ve iç link stratejisi.",
        },
        ogTitle: {
            en: "How Service-Area Businesses Rank in Multiple Cities (Without Duplicate Pages)",
            tr: "Hizmet Bölgesi İşletmeleri Birden Çok Şehirde Nasıl Sıralanır? (Kopya Sayfalar Olmadan)",
        },
        ogDescription: {
            en: "One business, several cities, no copy-paste pages: the location page, profile, and internal linking strategy that helps service-area businesses rank in every city they serve.",
            tr: "Tek işletme, birden çok şehir, kopyala-yapıştır sayfalar yok: hizmet bölgesi işletmelerinin hizmet verdikleri her şehirde sıralanmasına yardımcı olan konum sayfası, profil ve iç link stratejisi.",
        },
        ogImage: "https://ravlink.ca/assets/images/local.jpg",
        schema: articleSchema({
            slug: "ranking-service-area-businesses-multiple-cities",
            headline: "How Service-Area Businesses Rank in Multiple Cities (Without Duplicate Pages)",
            description:
                "One business, several cities, no copy-paste pages: the location page, profile, and internal linking strategy that helps service-area businesses rank in every city they serve.",
            image: "https://ravlink.ca/assets/images/local.jpg",
            datePublished: "2026-12-20",
        }),
    },
    "ai-receptionist-cost-canada": {
        bannerTitle: {
            en: "How Much Does an AI Receptionist Cost in Canada?",
            tr: "Kanada'da AI Resepsiyonist Ne Kadara Mal Olur?",
        },
        title: {
            en: "How Much Does an AI Receptionist Cost in Canada? | Rav Link Inc.",
            tr: "Kanada'da AI Resepsiyonist Ne Kadara Mal Olur? | Rav Link Inc.",
        },
        description: {
            en: "Self-serve plans, done-for-you setups, and a human receptionist, compared honestly: what an AI receptionist really costs in Canada, the three ways providers charge, and the hidden costs to check before you sign.",
            tr: "Hazır planlar, anahtar teslim kurulumlar ve insan resepsiyonist dürüstçe karşılaştırıldı: Kanada'da bir AI resepsiyonistin gerçek maliyeti, sağlayıcıların üç ücretlendirme şekli ve imzalamadan önce bakmanız gereken gizli maliyetler.",
        },
        ogTitle: {
            en: "How Much Does an AI Receptionist Cost in Canada?",
            tr: "Kanada'da AI Resepsiyonist Ne Kadara Mal Olur?",
        },
        ogDescription: {
            en: "Self-serve plans, done-for-you setups, and a human receptionist, compared honestly: what an AI receptionist really costs in Canada, the three ways providers charge, and the hidden costs to check before you sign.",
            tr: "Hazır planlar, anahtar teslim kurulumlar ve insan resepsiyonist dürüstçe karşılaştırıldı: Kanada'da bir AI resepsiyonistin gerçek maliyeti, sağlayıcıların üç ücretlendirme şekli ve imzalamadan önce bakmanız gereken gizli maliyetler.",
        },
        ogImage: "https://ravlink.ca/assets/images/blog-seo-analytics-dashboard.webp",
        schema: articleSchema({
            slug: "ai-receptionist-cost-canada",
            headline: "How Much Does an AI Receptionist Cost in Canada?",
            description:
                "Self-serve plans, done-for-you setups, and a human receptionist, compared honestly: what an AI receptionist really costs in Canada, the three ways providers charge, and the hidden costs to check before you sign.",
            image: "https://ravlink.ca/assets/images/blog-seo-analytics-dashboard.webp",
            datePublished: "2026-12-21",
        }),
    },
    "ai-receptionist-vs-virtual-receptionist": {
        bannerTitle: {
            en: "AI Receptionist vs Virtual Receptionist: Which One Does Your Business Need?",
            tr: "AI Resepsiyonist mi Sanal Resepsiyonist mi: İşletmeniz Hangisine İhtiyaç Duyuyor?",
        },
        title: {
            en: "AI Receptionist vs Virtual Receptionist: Which One Does Your Business Need? | Rav Link Inc.",
            tr: "AI Resepsiyonist mi Sanal Resepsiyonist mi: İşletmeniz Hangisine İhtiyaç Duyuyor? | Rav Link Inc.",
        },
        description: {
            en: "A virtual receptionist is a person answering your phone from somewhere else. An AI receptionist is software trained on your business that answers every call, 24/7. How they differ on availability, booking, cost, and judgment — and how to choose.",
            tr: "Sanal resepsiyonist, telefonunuzu başka bir yerden cevaplayan bir insandır. AI resepsiyonist ise işletmeniz üzerine eğitilmiş, her aramayı 7/24 cevaplayan bir yazılımdır. Müsaitlik, rezervasyon, maliyet ve muhakeme açısından farkları — ve nasıl seçeceğiniz.",
        },
        ogTitle: {
            en: "AI Receptionist vs Virtual Receptionist: Which One Does Your Business Need?",
            tr: "AI Resepsiyonist mi Sanal Resepsiyonist mi: İşletmeniz Hangisine İhtiyaç Duyuyor?",
        },
        ogDescription: {
            en: "A virtual receptionist is a person answering your phone from somewhere else. An AI receptionist is software trained on your business that answers every call, 24/7. How they differ on availability, booking, cost, and judgment — and how to choose.",
            tr: "Sanal resepsiyonist, telefonunuzu başka bir yerden cevaplayan bir insandır. AI resepsiyonist ise işletmeniz üzerine eğitilmiş, her aramayı 7/24 cevaplayan bir yazılımdır. Müsaitlik, rezervasyon, maliyet ve muhakeme açısından farkları — ve nasıl seçeceğiniz.",
        },
        ogImage: "https://ravlink.ca/assets/images/servicehero.jpeg",
        schema: articleSchema({
            slug: "ai-receptionist-vs-virtual-receptionist",
            headline: "AI Receptionist vs Virtual Receptionist: Which One Does Your Business Need?",
            description:
                "A virtual receptionist is a person answering your phone from somewhere else. An AI receptionist is software trained on your business that answers every call, 24/7. How they differ on availability, booking, cost, and judgment — and how to choose.",
            image: "https://ravlink.ca/assets/images/servicehero.jpeg",
            datePublished: "2026-12-22",
        }),
    },
    "why-most-ai-receptionists-fail-in-the-first-30-seconds": {
        bannerTitle: {
            en: "Why Most AI Receptionists Fail in the First 30 Seconds",
            tr: "AI Resepsiyonistler Neden İlk 30 Saniyede Başarısız Oluyor?",
        },
        title: {
            en: "Why Most AI Receptionists Fail in the First 30 Seconds | Rav Link Inc.",
            tr: "AI Resepsiyonistler Neden İlk 30 Saniyede Başarısız Oluyor? | Rav Link Inc.",
        },
        description: {
            en: "An AI receptionist succeeds or fails before the first question is finished. The greeting, the training, the intake questions, and the rules it must never break: what separates the systems that quietly fill a schedule from the ones owners switch off after a week.",
            tr: "Bir AI resepsiyonist, daha ilk soru bitmeden başarılı ya da başarısız olur. Karşılama, eğitim, doğru bilgi toplama soruları ve asla çiğnememesi gereken kurallar: takvimi sessizce dolduran sistemlerle bir hafta sonra kapatılanları ayıran farklar.",
        },
        ogTitle: {
            en: "Why Most AI Receptionists Fail in the First 30 Seconds",
            tr: "AI Resepsiyonistler Neden İlk 30 Saniyede Başarısız Oluyor?",
        },
        ogDescription: {
            en: "An AI receptionist succeeds or fails before the first question is finished. The greeting, the training, the intake questions, and the rules it must never break: what separates the systems that quietly fill a schedule from the ones owners switch off after a week.",
            tr: "Bir AI resepsiyonist, daha ilk soru bitmeden başarılı ya da başarısız olur. Karşılama, eğitim, doğru bilgi toplama soruları ve asla çiğnememesi gereken kurallar: takvimi sessizce dolduran sistemlerle bir hafta sonra kapatılanları ayıran farklar.",
        },
        ogImage: "https://ravlink.ca/assets/images/blog-seo-analytics-dashboard.webp",
        schema: articleSchema({
            slug: "why-most-ai-receptionists-fail-in-the-first-30-seconds",
            headline: "Why Most AI Receptionists Fail in the First 30 Seconds",
            description:
                "An AI receptionist succeeds or fails before the first question is finished. The greeting, the training, the intake questions, and the rules it must never break: what separates the systems that quietly fill a schedule from the ones owners switch off after a week.",
            image: "https://ravlink.ca/assets/images/blog-seo-analytics-dashboard.webp",
            datePublished: "2026-12-22",
        }),
    },
};

const localizeSeoField = (value, lang) => {
    if (
        value &&
        typeof value === "object" &&
        !Array.isArray(value) &&
        ("en" in value || "tr" in value)
    ) {
        return value[lang] || value.en;
    }
    return value;
};

function SinglePostPage(){
    const { t, i18n } = useTranslation();
    const { slug } = useParams();
    const activeSlug = slug || defaultSlug;
    const seoEntry = postSeo[activeSlug] || postSeo[defaultSlug];
    const lang = i18n.language?.startsWith("tr") ? "tr" : "en";
    const seo = {
        ...seoEntry,
        title: localizeSeoField(seoEntry.title, lang),
        description: localizeSeoField(seoEntry.description, lang),
        ogTitle: localizeSeoField(seoEntry.ogTitle, lang),
        ogDescription: localizeSeoField(seoEntry.ogDescription, lang),
    };
    const bannerTitle =
        typeof seoEntry.bannerTitle === "object"
            ? seoEntry.bannerTitle[lang]
            : seoEntry.bannerTitle;

    return(
        <>
            <HeadTitle seoKey="singlePost" seo={seo} />
            <BannerInnerSection
                title={bannerTitle || t("pageBanners.singlePost.title")}
                currentPage={t("pageBanners.singlePost.currentPage")}
            />
            <BlogPostSection />

        </>
    );
}

export default SinglePostPage;
