import React from "react";
import { useTranslation } from "react-i18next";
import HeadTitle from "../../Components/Head/HeadTitle";
import BannerInnerSection from "../../Components/Banner/Inner";
import PricingPlanSection from "../../Components/Pricing/Pricing";
import { Link } from "react-router-dom";
import { useLangPath } from "../../Components/Context/LanguageContext";
import DigitalProcessSection from "../../Components/DigitalProcess/digitalstep";
import ChooseUsSection from "../../Components/ChooseUs/choose";

function PricingPage(){
    const { t } = useTranslation();
    const langPath = useLangPath();

    return(
        <>
            <HeadTitle title={t("pageTitles.pricing")} description="Review Rav Link digital marketing packages for Ontario businesses." />
            <BannerInnerSection
                title={t("pageBanners.pricing.title")}
                currentPage={t("pageBanners.pricing.currentPage")}
            />
            <PricingPlanSection />
            <div className="section pt-0">
                <div className="hero-container">
                    <div className="card card-service">
                        <h2>{t("pricingPage.seoTitle")}</h2>
                        <p>{t("pricingPage.seoBody")}</p>
                        <div className="link-wrapper">
                            <Link to={langPath("/services/seo-barrie")}>{t("pricingPage.seoLink")}</Link>
                            <i className="fa-solid fa-circle-arrow-right"></i>
                        </div>
                    </div>
                </div>
            </div>
            <DigitalProcessSection />
            <ChooseUsSection />
        </>
    );
}

export default PricingPage;
