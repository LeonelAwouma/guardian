'use client';
import { ThreatAnalysisTool } from '@/components/threat-analysis-tool';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, User, Image as ImageIcon } from 'lucide-react';

const checklistItems = [
    { id: 'reverse-search', label: 'Have you performed a reverse image search on the profile picture?', points: 20 },
    { id: 'profile-age', label: 'Is the profile very new with few friends or connections?', points: -15 },
    { id: 'post-history', label: 'Does the profile have a sparse or inconsistent posting history?', points: -15 },
    { id: 'generic-info', label: 'Is the personal information vague or generic?', points: -10 },
    { id: 'friend-list', label: 'Are the friends/followers also suspicious-looking or from diverse, unconnected locations?', points: -15 },
    { id: 'story-check', label: 'Does their story have inconsistencies or seem too good to be true?', points: -10 },
    { id: 'request-money', label: 'Have they requested money, gift cards, or personal financial information?', points: -20 },
];

export default function FakeProfilesPage() {
    return (
        <div>
            <section className="bg-primary py-20 text-primary-foreground">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold md:text-5xl">Exposing Fake Profiles</h1>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-primary-foreground/80">
                        Learn to spot and report fraudulent social media profiles before they cause harm.
                    </p>
                </div>
            </section>
            
            <div className="container mx-auto py-12 px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <section className="mb-12">
                            <h2 className="text-3xl font-bold mb-4">The Danger of Fake Profiles</h2>
                            <p className="text-muted-foreground">
                                Fake profiles are used in a wide range of malicious activities, from romance scams (catfishing) to spreading disinformation and committing financial fraud. Scammers create compelling but entirely fabricated personas to build trust and manipulate their targets.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-3xl font-bold mb-4">How to Spot a Fake</h2>
                            <div className="space-y-4">
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <ImageIcon className="h-8 w-8 text-accent" />
                                        <CardTitle>Analyze Profile Pictures</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        Use reverse image search tools (like Google Images) to see if the photo has been stolen from someone else's profile or a stock photo website.
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <User className="h-8 w-8 text-accent" />
                                        <CardTitle>Examine Profile Details</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        Look for red flags like a recently created account, a low number of friends, generic interests, and a lack of tagged photos or posts from others.
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <ShieldCheck className="h-8 w-8 text-accent" />
                                        <CardTitle>Be Wary of Requests</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        Never send money or share sensitive personal information with someone you've only met online, no matter how convincing their story is.
                                    </CardContent>
                                </Card>
                            </div>
                        </section>
                    </div>

                    <aside className="lg:col-span-1">
                        <ThreatAnalysisTool
                            title="Fake Profile Analyzer"
                            description="Use this checklist to evaluate the authenticity of a social media profile."
                            checklistItems={checklistItems}
                            allowUpload={true}
                            uploadDescription="Upload profile picture for reverse image search"
                            maxUploadSize={50}
                        />
                    </aside>
                </div>
            </div>
        </div>
    );
}
