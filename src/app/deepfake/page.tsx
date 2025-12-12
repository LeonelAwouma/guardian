'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, Video, Mic } from 'lucide-react';
import { ThreatAnalysisTool } from '@/components/threat-analysis-tool';
import { useTranslation } from '@/contexts/language-context';

export default function DeepfakePage() {
    const { t } = useTranslation();
    const heroImage = PlaceHolderImages.find(img => img.id === 'hero-deepfake');

    const checklistItems = [
        { id: 'blinking', label: t('deepfake.checklist.item1'), points: -10 },
        { id: 'lip-sync', label: t('deepfake.checklist.item2'), points: 15 },
        { id: 'skin-texture', label: t('deepfake.checklist.item3'), points: -10 },
        { id: 'lighting-inconsistency', label: t('deepfake.checklist.item4'), points: -15 },
        { id: 'source-verified', label: t('deepfake.checklist.item5'), points: 20 },
        { id: 'emotion-mismatch', label: t('deepfake.checklist.item6'), points: -15 },
        { id: 'audio-quality', label: t('deepfake.checklist.item7'), points: -15 },
        { id: 'public-figure', label: t('deepfake.checklist.item8'), points: -10 },
    ];
    
    return (
        <div>
            {/* Hero Section */}
            <section className="relative h-[50vh] w-full bg-primary">
                {heroImage && (
                    <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        data-ai-hint={heroImage.imageHint}
                        fill
                        className="object-cover opacity-20"
                    />
                )}
                <div className="container mx-auto flex h-full flex-col items-center justify-center px-4 text-center text-primary-foreground">
                    <h1 className="text-4xl font-bold md:text-5xl">{t('deepfake.heroTitle')}</h1>
                    <p className="mt-4 max-w-3xl text-lg text-primary-foreground/80">
                        {t('deepfake.heroSubtitle')}
                    </p>
                </div>
            </section>

            <div className="container mx-auto py-12 px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        {/* Threat Presentation */}
                        <section className="mb-12">
                            <h2 className="text-3xl font-bold mb-4">{t('deepfake.whatAreDeepfakes.title')}</h2>
                            <p className="text-muted-foreground mb-4">
                                {t('deepfake.whatAreDeepfakes.p1')}
                            </p>
                            <p className="text-muted-foreground">
                                {t('deepfake.whatAreDeepfakes.p2')}
                            </p>
                        </section>

                        {/* Prevention Methods */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">{t('deepfake.howToProtect.title')}</h2>
                            <div className="space-y-4">
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <ShieldCheck className="h-8 w-8 text-accent" />
                                        <CardTitle>{t('deepfake.howToProtect.item1.title')}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {t('deepfake.howToProtect.item1.description')}
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <Video className="h-8 w-8 text-accent" />
                                        <CardTitle>{t('deepfake.howToProtect.item2.title')}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {t('deepfake.howToProtect.item2.description')}
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <Mic className="h-8 w-8 text-accent" />
                                        <CardTitle>{t('deepfake.howToProtect.item3.title')}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {t('deepfake.howToProtect.item3.description')}
                                    </CardContent>
                                </Card>
                            </div>
                        </section>
                    </div>

                    {/* Detection Analysis Tool */}
                    <aside className="lg:col-span-1">
                        <ThreatAnalysisTool
                            title={t('deepfake.analysisTool.title')}
                            description={t('deepfake.analysisTool.description')}
                            checklistItems={checklistItems}
                            allowUpload={true}
                            uploadDescription={t('deepfake.analysisTool.uploadDescription')}
                            maxUploadSize={50}
                        />
                    </aside>
                </div>
            </div>
        </div>
    );
}
