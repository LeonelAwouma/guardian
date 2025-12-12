'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, Video, Mic } from 'lucide-react';
import { ThreatAnalysisTool } from '@/components/threat-analysis-tool';

const checklistItems = [
    { id: 'blinking', label: 'Does the video show unnatural blinking patterns (too much or too little)?', points: -10 },
    { id: 'lip-sync', label: 'Is the audio perfectly synchronized with lip movements?', points: 15 },
    { id: 'skin-texture', label: 'Does the skin appear too smooth or have unusual textures?', points: -10 },
    { id: 'lighting-inconsistency', label: 'Are there inconsistent shadows or lighting on the face?', points: -15 },
    { id: 'source-verified', label: 'Is the source of the media reputable and verified?', points: 20 },
    { id: 'emotion-mismatch', label: 'Do the facial expressions match the emotional tone of the audio?', points: -15 },
    { id: 'audio-quality', label: 'Does the audio sound robotic, flat, or have strange artifacts?', points: -15 },
    { id: 'public-figure', label: 'Is this a public figure making an unusual request or statement?', points: -10 },
];

export default function DeepfakePage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'hero-deepfake');
    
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
                    <h1 className="text-4xl font-bold md:text-5xl">Unmasking Deepfakes</h1>
                    <p className="mt-4 max-w-3xl text-lg text-primary-foreground/80">
                        Learn to identify and protect yourself from AI-manipulated videos, audio, and images designed to deceive.
                    </p>
                </div>
            </section>

            <div className="container mx-auto py-12 px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        {/* Threat Presentation */}
                        <section className="mb-12">
                            <h2 className="text-3xl font-bold mb-4">What Are Deepfakes?</h2>
                            <p className="text-muted-foreground mb-4">
                                Deepfakes are synthetic media in which a person in an existing image or video is replaced with someone else's likeness. Leveraging powerful machine learning and artificial intelligence techniques, they can produce highly realistic and convincing content.
                            </p>
                            <p className="text-muted-foreground">
                                Initially a novelty, deepfake technology is now increasingly used for malicious purposes, including scams, political misinformation, and personal harassment. For example, scammers have used deepfake audio to impersonate executives and authorize fraudulent wire transfers, costing companies millions.
                            </p>
                        </section>

                        {/* Prevention Methods */}
                        <section>
                            <h2 className="text-3xl font-bold mb-4">How to Protect Yourself</h2>
                            <div className="space-y-4">
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <ShieldCheck className="h-8 w-8 text-accent" />
                                        <CardTitle>Verify the Source</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        Always question the origin of suspicious media. Check if the content has been published on official channels or reported by trusted news outlets.
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <Video className="h-8 w-8 text-accent" />
                                        <CardTitle>Look for Visual Inconsistencies</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        Pay close attention to details like unnatural eye movements, awkward facial expressions, poor lip-syncing, and weird blurring or distortion around the face.
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <Mic className="h-8 w-8 text-accent" />
                                        <CardTitle>Listen for Audio Cues</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        Deepfake audio may sound flat, lack emotional variation, or have strange background noise and artifacts. Use headphones for a closer listen.
                                    </CardContent>
                                </Card>
                            </div>
                        </section>
                    </div>

                    {/* Detection Analysis Tool */}
                    <aside className="lg:col-span-1">
                        <ThreatAnalysisTool
                            title="Deepfake Analysis Tool"
                            description="Use our interactive tool to assess the likelihood of media being a deepfake."
                            checklistItems={checklistItems}
                            allowUpload={true}
                            uploadDescription="Upload video/image/audio for AI detection"
                            maxUploadSize={50}
                        />
                    </aside>
                </div>
            </div>
        </div>
    );
}
