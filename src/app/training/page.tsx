import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { CheckCircle, Trophy } from 'lucide-react';

const trainingModules = [
    {
        title: "Phishing Simulation",
        description: "Test your skills at identifying phishing emails in a safe, simulated environment.",
        progress: 75,
        completed: false
    },
    {
        title: "Deepfake Detection 101",
        description: "Learn the fundamental techniques to spot AI-manipulated media.",
        progress: 100,
        completed: true
    },
    {
        title: "Secure Password Practices",
        description: "Master the art of creating and managing strong, unique passwords.",
        progress: 40,
        completed: false
    },
    {
        title: "Social Media Privacy",
        description: "Configure your social media accounts for maximum privacy and security.",
        progress: 0,
        completed: false
    }
];

const badges = [
    { name: "Bronze Defender", imageId: "badge-1" },
    { name: "Silver Sentinel", imageId: "badge-2" },
    { name: "Gold Guardian", imageId: "badge-3" },
]

export default function TrainingPage() {
    const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

    return (
        <div>
            <section className="bg-primary py-20 text-primary-foreground">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold md:text-5xl">Your Personalized Training Hub</h1>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-primary-foreground/80">
                        Sharpen your cybersecurity skills with our adaptive, gamified training modules.
                    </p>
                </div>
            </section>
            
            <div className="container mx-auto py-12 px-4 md:px-6">
                {/* Badges Section */}
                <section className="mb-12">
                    <h2 className="text-3xl font-bold mb-4 flex items-center gap-2"><Trophy className="text-accent" /> Your Achievements</h2>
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
                    <h2 className="text-3xl font-bold mb-6">Available Modules</h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {trainingModules.map(module => (
                            <Card key={module.title} className="flex flex-col">
                                <CardHeader>
                                    <CardTitle>{module.title}</CardTitle>
                                    <CardDescription>{module.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                                        <span>Progress:</span>
                                        <span>{module.progress}%</span>
                                    </div>
                                    <Progress value={module.progress} />
                                </CardContent>
                                <CardFooter>
                                    {module.completed ? (
                                        <Button variant="outline" className="w-full" disabled>
                                            <CheckCircle className="mr-2 h-4 w-4" />
                                            Completed
                                        </Button>
                                    ) : (
                                        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                                            {module.progress > 0 ? 'Continue Training' : 'Start Training'}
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
