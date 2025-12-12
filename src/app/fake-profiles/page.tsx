'use client';
import { ThreatAnalysisTool } from '@/components/threat-analysis-tool';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, User, Image as ImageIcon } from 'lucide-react';
import { useTranslation } from '@/contexts/language-context';

export default function FakeProfilesPage() {
    const { t } = useTranslation();

    const checklistItems = [
        { id: 'reverse-search', label: t('fakeProfiles.checklist.item1'), points: 20 },
        { id: 'profile-age', label: t('fakeProfiles.checklist.item2'), points: -15 },
        { id: 'post-history', label: t('fakeProfiles.checklist.item3'), points: -15 },
        { id: 'generic-info', label: t('fakeProfiles.checklist.item4'), points: -10 },
        { id: 'friend-list', label: t('fakeProfiles.checklist.item5'), points: -15 },
        { id: 'story-check', label: t('fakeProfiles.checklist.item6'), points: -10 },
        { id: 'request-money', label: t('fakeProfiles.checklist.item7'), points: -20 },
    ];

    return (
        <div>
            <section className="bg-primary py-20 text-primary-foreground">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold md:text-5xl">{t('fakeProfiles.heroTitle')}</h1>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-primary-foreground/80">
                        {t('fakeProfiles.heroSubtitle')}
                    </p>
                </div>
            </section>
            
            <div className="container mx-auto py-12 px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <section className="mb-12">
                            <h2 className="text-3xl font-bold mb-4">{t('fakeProfiles.danger.title')}</h2>
                            <p className="text-muted-foreground">
                                {t('fakeProfiles.danger.p1')}
                            </p>
                        </section>

                        <section>
                            <h2 className="text-3xl font-bold mb-4">{t('fakeProfiles.howToSpot.title')}</h2>
                            <div className="space-y-4">
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <ImageIcon className="h-8 w-8 text-accent" />
                                        <CardTitle>{t('fakeProfiles.howToSpot.item1.title')}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {t('fakeProfiles.howToSpot.item1.description')}
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <User className="h-8 w-8 text-accent" />
                                        <CardTitle>{t('fakeProfiles.howToSpot.item2.title')}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {t('fakeProfiles.howToSpot.item2.description')}
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <ShieldCheck className="h-8 w-8 text-accent" />
                                        <CardTitle>{t('fakeProfiles.howToSpot.item3.title')}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {t('fakeProfiles.howToSpot.item3.description')}
                                    </CardContent>
                                </Card>
                            </div>
                        </section>
                    </div>

                    <aside className="lg:col-span-1">
                        <ThreatAnalysisTool
                            title={t('fakeProfiles.analysisTool.title')}
                            description={t('fakeProfiles.analysisTool.description')}
                            checklistItems={checklistItems}
                            allowUpload={true}
                            uploadDescription={t('fakeProfiles.analysisTool.uploadDescription')}
                            maxUploadSize={50}
                        />
                    </aside>
                </div>
            </div>
        </div>
    );
}
