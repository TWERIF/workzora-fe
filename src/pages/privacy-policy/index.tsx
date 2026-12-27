'use client'

import { useTranslation } from 'react-i18next'; 
import PageMeta from "@/shared/components/seo/PageMeta";
import "@/shared/i18n/privacy";

export default function PrivacyPolicyPage() {
    const { t } = useTranslation("privacy"); 

    return (
        <main className="min-h-screen bg-bg dark:bg-bg-dark pt-32 pb-10 lg:pt-[140px] px-15 sm:px-6 lg:px-8 transition-colors duration-300">
            <PageMeta page="privacyPolicy" />
            <div className="max-w-4xl mx-auto bg-bg-header dark:bg-bg-modalDark rounded-20 p-5 sm:p-12 shadow-input dark:shadow-input-dark transition-all duration-300">

                <article className="break-words prose prose-slate dark:prose-invert max-w-none text-text dark:text-text-dark prose-headings:text-text prose-headings:dark:text-text-dark prose-a:text-success prose-a:no-underline hover:prose-a:underline">

                    <h1>{t('title')}</h1>
                    <p className="text-text-muted dark:text-text-muted text-sm">
                        {t('lastUpdated')} <strong>{t('date')}</strong>
                    </p>

                    <p>{t('intro1')}</p>
                    <p>{t('intro2')}</p>

                    <h2>{t('sec1_title')}</h2>
                    <p>{t('sec1_p1')}</p>
                    <p>{t('sec1_p2')}</p>
                    <p>{t('sec1_p3')}</p>
                    <ul>
                        <li><strong>{t('sec1_li1_bold')}</strong>{t('sec1_li1_text')}</li>
                        <li><strong>{t('sec1_li2_bold')}</strong>{t('sec1_li2_text')}</li>
                        <li><strong>{t('sec1_li3_bold')}</strong>{t('sec1_li3_text')}</li>
                    </ul>
                    <p>{t('sec1_p4')}</p>
                    <p>{t('sec1_p5')}</p>
                    <blockquote>
                        <strong>{t('sec1_operator_bold')}</strong>{t('sec1_operator_text')}
                        <br />
                        <strong>{t('sec1_email_bold')}</strong> <a href="mailto:workzora.partners@gmail.com">workzora.partners@gmail.com</a>
                    </blockquote>

                    <h2>{t('sec2_title')}</h2>
                    <p>{t('sec2_p1')}</p>

                    <h3>{t('sec2_sub1_title')}</h3>
                    <p>{t('sec2_sub1_p1')}</p>
                    <ul>
                        <li>{t('sec2_sub1_li1')}</li>
                        <li>{t('sec2_sub1_li2')}</li>
                        <li>{t('sec2_sub1_li3')}</li>
                        <li>{t('sec2_sub1_li4')}</li>
                        <li>{t('sec2_sub1_li5')}</li>
                    </ul>

                    <h3>{t('sec2_sub2_title')}</h3>
                    <p>{t('sec2_sub2_p1')}</p>
                    <ul>
                        <li>{t('sec2_sub2_li1')}</li>
                        <li>{t('sec2_sub2_li2')}</li>
                        <li>{t('sec2_sub2_li3')}</li>
                        <li>{t('sec2_sub2_li4')}</li>
                        <li>{t('sec2_sub2_li5')}</li>
                        <li>{t('sec2_sub2_li6')}</li>
                    </ul>

                    <h3>{t('sec2_sub3_title')}</h3>
                    <p>{t('sec2_sub3_p1')}</p>

                    <h2>{t('sec3_title')}</h2>
                    <p>{t('sec3_p1')}</p>
                    <ul>
                        <li>{t('sec3_li1')}</li>
                        <li>{t('sec3_li2')}</li>
                        <li>{t('sec3_li3')}</li>
                        <li>{t('sec3_li4')}</li>
                        <li>{t('sec3_li5')}</li>
                        <li>{t('sec3_li6')}</li>
                        <li>{t('sec3_li7')}</li>
                    </ul>
                    <p><strong>{t('sec3_p2')}</strong></p>

                    <h2>{t('sec4_title')}</h2>
                    <p>{t('sec4_p1')}</p>
                    <ul>
                        <li>{t('sec4_li1')}</li>
                        <li>{t('sec4_li2')}</li>
                        <li>{t('sec4_li3')}</li>
                        <li>{t('sec4_li4')}</li>
                    </ul>
                    <p>{t('sec4_p2')}</p>

                    <h2>{t('sec5_title')}</h2>
                    <p>{t('sec5_p1')}</p>

                    <h2>{t('sec6_title')}</h2>
                    <p>{t('sec6_p1')}</p>

                    <h2>{t('sec7_title')}</h2>
                    <p>{t('sec7_p1')}</p>
                    <ul>
                        <li>{t('sec7_li1')}</li>
                        <li>{t('sec7_li2')}</li>
                        <li>{t('sec7_li3')}</li>
                    </ul>

                    <h2>{t('sec8_title')}</h2>
                    <p>{t('sec8_p1')}</p>

                    <h2>{t('sec9_title')}</h2>
                    <p>{t('sec9_p1')}</p>
                    <ul>
                        <li>{t('sec9_li1')}</li>
                        <li>{t('sec9_li2')}</li>
                        <li>{t('sec9_li3')}</li>
                        <li>{t('sec9_li4')}</li>
                    </ul>
                    <p>{t('sec9_contact')} <a href="mailto:workzora.partners@gmail.com">workzora.partners@gmail.com</a>.</p>

                    <h2>{t('sec10_title')}</h2>
                    <p>{t('sec10_p1')}</p>

                    <h2>{t('sec11_title')}</h2>
                    <p>{t('sec11_p1')}</p>

                    <h2>{t('sec12_title')}</h2>
                    <p>{t('sec12_p1')}</p>

                    <h2>{t('sec13_title')}</h2>
                    <p>{t('sec13_p1')}</p>

                    <h2>{t('sec14_title')}</h2>
                    <p>{t('sec14_p1')}</p>

                    <h2>{t('sec15_title')}</h2>
                    <p>{t('sec15_p1')}</p>
                    <p>
                        <strong>{t('sec15_name')}</strong><br />
                        Email: <a href="mailto:workzora.partners@gmail.com">workzora.partners@gmail.com</a>
                    </p>

                </article>
            </div>
        </main>
    );
}