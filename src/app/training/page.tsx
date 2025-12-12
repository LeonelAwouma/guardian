'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { CheckCircle, Trophy } from 'lucide-react';
import { useTranslation } from '@/contexts/language-context';

export default function TrainingPage() {
    const { t } = useTranslation();
    const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

    const trainingModules = [
        {
            title: t('training.modules.phishing.title'),
            description: t('training.modules.phishing.description'),
            progress: 75,
            completed: false
        },
        {
            title: t('training.modules.deepfake.title'),
            description: t('training.modules.deepfake.description'),
            progress: 100,
            completed: true
        },
        {
            title: t('training.modules.passwords.title'),
            description: t('training.modules.passwords.description'),
            progress: 40,
            completed: false
        },
        {
            title: t('training.modules.privacy.title'),
            description: t('training.modules.privacy.description'),
            progress: 0,
            completed: false
        }
    ];

    const badges = [
        { name: "Bronze Defender", imageId: "badge-1" },
        { name: "Silver Sentinel", imageId: "badge-2" },
        { name: "Gold Guardian", imageId: "badge-3" },
    ]

    return (
        <div>
            <section className="bg-primary py-20 text-primary-foreground">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold md:text-5xl">{t('training.heroTitle')}</h1>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-primary-foreground/80">
                        {t('training.heroSubtitle')}
                    </p>
                </div>
            </section>
            
            <div className="container mx-auto py-12 px-4 md:px-6">
                {/* Badges Section */}
                <section className="mb-12">
                    <h2 className="text-3xl font-bold mb-4 flex items-center gap-2"><Trophy className="text-accent" /> {t('training.achievementsTitle')}</h2>
                    <Card>
                        <CardContent className="p-6 flex flex-wrap justify-center gap-8">
                            {badges.map(badge => {
                                const badgeImage = getImage(badge.imageId);
                                return (
                                    <div key={badge.name} className="flex flex-col items-center gap-2">
                                        {badgeImage && (
                                            <Image src={badgeImage.imageUrl} alt={badge.name} width={80} height={80} className="rounded-full" data-ai-hint={badgeImage.imageHint} />
                                        )}
                                        <p className="font-semibold text-sm">{badge.name}</p>
                                    </div>
                                )
                            })}
                        </CardContent>
                    </Card>
                </section>

                {/* Training Modules Section */}
                <section>
                    <h2 className="text-3xl font-bold mb-6">{t('training.availableModules')}</h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {trainingModules.map(module => (
                            <Card key={module.title} className="flex flex-col">
                                <CardHeader>
                                    <CardTitle>{module.title}</CardTitle>
                                    <CardDescription>{module.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                                        <span>{t('training.progress')}:</span>
                                        <span>{module.progress}%</span>
                                    </div>
                                    <Progress value={module.progress} />
                                </CardContent>
                                <CardFooter>
                                    {module.completed ? (
                                        <Button variant="outline" className="w-full" disabled>
                                            <CheckCircle className="mr-2 h-4 w-4" />
                                            {t('training.completed')}
                                        </Button>
                                    ) : (
                                        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                                            {module.progress > 0 ? t('training.continueTraining') : t('training.startTraining')}
                                        </Button>
                                    )}
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
