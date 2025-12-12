'use client';
import { ThreatAnalysisTool } from '@/components/threat-analysis-tool';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, Link, AlertTriangle } from 'lucide-react';
import { useTranslation } from '@/contexts/language-context';

export default function PhishingPage() {
    const { t } = useTranslation();

    const checklistItems = [
        { id: 'sender-check', label: t('phishing.checklist.item1'), points: -20 },
        { id: 'urgent-language', label: t('phishing.checklist.item2'), points: -15 },
        { id: 'generic-greeting', label: t('phishing.checklist.item3'), points: -10 },
        { id: 'link-hover', label: t('phishing.checklist.item4'), points: 15 },
        { id: 'spelling-grammar', label: t('phishing.checklist.item5'), points: -10 },
        { id: 'unusual-request', label: t('phishing.checklist.item6'), points: -20 },
        { id: 'attachments', label: t('phishing.checklist.item7'), points: -10 },
    ];

    return (
        <div>
            <section className="bg-primary py-20 text-primary-foreground">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold md:text-5xl">{t('phishing.heroTitle')}</h1>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-primary-foreground/80">
                        {t('phishing.heroSubtitle')}
                    </p>
                </div>
            </section>
            
            <div className="container mx-auto py-12 px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <section className="mb-12">
                            <h2 className="text-3xl font-bold mb-4">{t('phishing.whatIsPhishing.title')}</h2>
                            <p className="text-muted-foreground">
                                {t('phishing.whatIsPhishing.p1')}
                            </p>
                        </section>

                        <section>
                            <h2 className="text-3xl font-bold mb-4">{t('phishing.howToAvoid.title')}</h2>
                            <div className="space-y-4">
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <AlertTriangle className="h-8 w-8 text-accent" />
                                        <CardTitle>{t('phishing.howToAvoid.item1.title')}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {t('phishing.howToAvoid.item1.description')}
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <Link className="h-8 w-8 text-accent" />
                                        <CardTitle>{t('phishing.howToAvoid.item2.title')}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {t('phishing.howToAvoid.item2.description')}
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <ShieldCheck className="h-8 w-8 text-accent" />
                                        <CardTitle>{t('phishing.howToAvoid.item3.title')}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {t('phishing.howToAvoid.item3.description')}
                                    </CardContent>
                                </Card>
                            </div>
                        </section>
                    </div>

                    <aside className="lg:col-span-1">
                        <ThreatAnalysisTool
                            title={t('phishing.analysisTool.title')}
                            description={t('phishing.analysisTool.description')}
                            checklistItems={checklistItems}
                            allowUpload={false}
                            allowTextAnalysis={true}
                            textAnalysisDescription={t('phishing.analysisTool.textAnalysisDescription')}
                        />
                    </aside>
                </div>
            </div>
        </div>
    );
}
