import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import PageMeta from "@/shared/components/seo/PageMeta";
import "@/shared/i18n/about";

export default function AboutUsPage() {
    const { t } = useTranslation("about");

    useEffect(() => {
        if (!window.location.hash) return;

        const id = window.location.hash.slice(1);

        requestAnimationFrame(() => {
            document.getElementById(id)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });
    }, []);

    return (
        <main id="about-us" className="min-h-screen bg-bg dark:bg-bg-dark text-text dark:text-text-dark transition-colors duration-300 pt-32 pb-13 px-15 md:pb-20 lg:pt-[140px]">
            <PageMeta page="aboutUs" />
            <div className="max-w-4xl mx-auto space-y-8">

                <section className="bg-bg-header dark:bg-bg-modalDark rounded-20 px-15 py-13 shadow-input dark:shadow-input-dark border border-border">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient text-transparent bg-clip-text leading-tight">
                        {t('heroTitle')}
                    </h1>
                    <p className="leading-relaxed mb-6 text-text dark:text-text-dark">
                        {t('heroDescription')}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border">
                        <div className="p-4 bg-bg dark:bg-bg-dark rounded-20 text-center">
                            <span className="block text-2xl font-bold text-success mb-1">
                                {t('heroCardUsdTitle')}
                            </span>
                            <span className="text-sm text-text-muted">
                                {t('heroCardUsdText')}
                            </span>
                        </div>
                        <div className="p-4 bg-bg dark:bg-bg-dark rounded-20 text-center">
                            <span className="block text-2xl font-bold text-success mb-1">
                                {t('heroCardFeeTitle')}
                            </span>
                            <span className="text-sm text-text-muted">
                                {t('heroCardFeeText')}
                            </span>
                        </div>
                        <div className="p-4 bg-bg dark:bg-bg-dark rounded-20 text-center">
                            <span className="block text-2xl font-bold text-success mb-1">
                                {t('heroCardEscrowTitle')}
                            </span>
                            <span className="text-sm text-text-muted">
                                {t('heroCardEscrowText')}
                            </span>
                        </div>
                    </div>
                </section>

                <section className="bg-bg-header dark:bg-bg-modalDark rounded-20 px-15 py-13 shadow-input dark:shadow-input-dark border border-border">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 text-text dark:text-text-dark">
                        {t('whyTitle')}
                    </h2>
                    <div className="space-y-4 leading-relaxed text-text dark:text-text-dark">
                        <p>{t('whyP1')}</p>
                        <p>{t('whyP2')}</p>
                        <p className="font-semibold text-success">{t('whyP3')}</p>
                    </div>
                </section>

                <section id="how-it-works" className="scroll-mt-[136px] bg-bg-header dark:bg-bg-modalDark rounded-20 px-15 py-13 shadow-input dark:shadow-input-dark border border-border">
                    <h2 className="text-2xl md:text-3xl font-bold mb-6 bg-gradient text-transparent bg-clip-text">
                        {t('howTitle')}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-xl font-bold mb-4 text-success border-b border-border pb-2">
                                {t('clientTitle')}
                            </h3>
                            <ol className="space-y-4">
                                <li className="bg-bg dark:bg-bg-dark p-4 rounded-20">
                                    <span className="font-bold block text-text dark:text-text-dark mb-1">1. {t('clientStep1Title')}</span>
                                    <p className="text-sm text-text-muted">{t('clientStep1Text')}</p>
                                </li>
                                <li className="bg-bg dark:bg-bg-dark p-4 rounded-20">
                                    <span className="font-bold block text-text dark:text-text-dark mb-1">2. {t('clientStep2Title')}</span>
                                    <p className="text-sm text-text-muted">{t('clientStep2Text')}</p>
                                </li>
                                <li className="bg-bg dark:bg-bg-dark p-4 rounded-20">
                                    <span className="font-bold block text-text dark:text-text-dark mb-1">3. {t('clientStep3Title')}</span>
                                    <p className="text-sm text-text-muted">{t('clientStep3Text')}</p>
                                </li>
                            </ol>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-4 text-success border-b border-border pb-2">
                                {t('freelancerTitle')}
                            </h3>
                            <ol className="space-y-4">
                                <li className="bg-bg dark:bg-bg-dark p-4 rounded-20">
                                    <span className="font-bold block text-text dark:text-text-dark mb-1">1. {t('freelancerStep1Title')}</span>
                                    <p className="text-sm text-text-muted">{t('freelancerStep1Text')}</p>
                                </li>
                                <li className="bg-bg dark:bg-bg-dark p-4 rounded-20">
                                    <span className="font-bold block text-text dark:text-text-dark mb-1">2. {t('freelancerStep2Title')}</span>
                                    <p className="text-sm text-text-muted">{t('freelancerStep2Text')}</p>
                                </li>
                                <li className="bg-bg dark:bg-bg-dark p-4 rounded-20">
                                    <span className="font-bold block text-text dark:text-text-dark mb-1">3. {t('freelancerStep3Title')}</span>
                                    <p className="text-sm text-text-muted">{t('freelancerStep3Text')}</p>
                                </li>
                            </ol>
                        </div>
                    </div>
                </section>

                <section id="benefits" className="bg-bg-header dark:bg-bg-modalDark rounded-20 px-15 py-13 shadow-input dark:shadow-input-dark border border-border">
                    <h2 className="text-2xl md:text-3xl font-bold mb-6 text-text dark:text-text-dark">
                        {t('benefitsTitle')}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                            { id: 1, icon: '🔒' },
                            { id: 2, icon: '💵' },
                            { id: 3, icon: '📋' },
                            { id: 4, icon: '🛡️' },
                            { id: 5, icon: '⚖️' },
                            { id: 6, icon: '💬' },
                        ].map((benefit) => (
                            <div key={benefit.id} className="flex gap-4 p-4 bg-bg dark:bg-bg-dark rounded-20 border border-transparent hover:border-border transition-colors">
                                <span className="text-2xl shrink-0 select-none">{benefit.icon}</span>
                                <div>
                                    <h4 className="font-bold text-text dark:text-text-dark mb-1">
                                        {t(`benefit${benefit.id}Title`)}
                                    </h4>
                                    <p className="text-sm text-text-muted leading-relaxed">
                                        {t(`benefit${benefit.id}Text`)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="team" className="bg-bg-header dark:bg-bg-modalDark rounded-20 px-15 py-13 shadow-input dark:shadow-input-dark border border-border">
                    <h2 className="text-2xl md:text-3xl font-bold mb-6 text-text dark:text-text-dark">
                        {t('teamTitle')}
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <div className="p-4 border border-border rounded-20 bg-bg dark:bg-bg-dark">
                            <h3 className="font-bold text-lg text-text dark:text-text-dark">{t('founderName')}</h3>
                            <span className="text-sm text-success font-medium block mb-2">{t('founderRole')}</span>
                            <p className="text-sm text-text-muted leading-relaxed">{t('founderDescription')}</p>
                        </div>
                        <div className="p-4 border border-border rounded-20 bg-bg dark:bg-bg-dark">
                            <h3 className="font-bold text-lg text-text dark:text-text-dark">{t('developerName')}</h3>
                            <span className="text-sm text-success font-medium block mb-2">{t('developerRole')}</span>
                            <p className="text-sm text-text-muted leading-relaxed">{t('developerDescription')}</p>
                        </div>
                    </div>

                    <div className="space-y-3 text-text dark:text-text-dark leading-relaxed border-t border-border pt-4">
                        <p>{t('teamP1')}</p>
                        <p className="font-semibold text-success">{t('teamP2')}</p>
                        <p>{t('teamP3')}</p>
                    </div>
                </section>

                <section id="vision" className="bg-bg-header dark:bg-bg-modalDark rounded-20 px-15 py-13 shadow-input dark:shadow-input-dark border border-border">
                    <h2 className="text-2xl md:text-3xl font-bold mb-6 bg-gradient text-transparent bg-clip-text">
                        {t('visionTitle')}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-4 bg-bg dark:bg-bg-dark rounded-20 border border-border">
                            <h3 className="font-bold text-lg text-success mb-2">
                                {t('missionTitle')}
                            </h3>
                            <p className="text-sm leading-relaxed text-text dark:text-text-dark">
                                {t('missionText')}
                            </p>
                        </div>
                        <div className="p-4 bg-bg dark:bg-bg-dark rounded-20 border border-border">
                            <h3 className="font-bold text-lg text-success mb-2">
                                {t('visionPeriod')}
                            </h3>
                            <p className="text-sm leading-relaxed text-text dark:text-text-dark">
                                {t('visionText')}
                            </p>
                        </div>
                    </div>
                </section>

                <section id="contacts" className="bg-bg-header dark:bg-bg-modalDark rounded-20 px-15 py-13 shadow-input dark:shadow-input-dark border border-border text-center">
                    <h2 className="text-2xl md:text-3xl font-bold mb-2 text-text dark:text-text-dark">
                        {t('ctaTitle')}
                    </h2>
                    <p className="mb-6 text-text-muted leading-relaxed max-w-xl mx-auto">
                        {t('ctaText')}
                    </p>

                    <a
                        href={`mailto:${t('email')}`}
                        className="inline-block bg-gradient text-white font-semibold px-8 py-3 rounded-20 shadow-input hover:opacity-90 transition-opacity duration-200"
                    >
                        {t('email')}
                    </a>

                    <div className="mt-8 pt-6 border-t border-border text-left text-xs text-text-muted leading-relaxed">
                        {t('legal')}
                    </div>
                </section>

            </div>
        </main>
    );
}