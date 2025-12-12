import { ThreatAnalysisTool } from '@/components/threat-analysis-tool';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, Link, AlertTriangle } from 'lucide-react';

const checklistItems = [
    { id: 'sender-check', label: "Does the sender's email address look suspicious or slightly different from a known contact?", points: -20 },
    { id: 'urgent-language', label: 'Does the message use urgent or threatening language to pressure you into action?', points: -15 },
    { id: 'generic-greeting', label: 'Does the message use a generic greeting like "Dear Customer" instead of your name?', points: -10 },
    { id: 'link-hover', label: 'Did you hover over the link to see if the destination URL is different from the displayed text?', points: 15 },
    { id: 'spelling-grammar', label: 'Are there spelling or grammar mistakes in the message?', points: -10 },
    { id: 'unusual-request', label: 'Is the message an unexpected or unusual request, like asking for a password or financial details?', points: -20 },
    { id: 'attachments', label: 'Does the email contain an unsolicited attachment?', points: -10 },
];

export default function PhishingPage() {
    return (
        <div>
            <section className="bg-primary py-20 text-primary-foreground">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold md:text-5xl">Don't Get Hooked by Phishing</h1>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-primary-foreground/80">
                        Recognize and avoid deceptive emails, texts, and websites designed to steal your sensitive information.
                    </p>
                </div>
            </section>
            
            <div className="container mx-auto py-12 px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <section className="mb-12">
                            <h2 className="text-3xl font-bold mb-4">What is Phishing?</h2>
                            <p className="text-muted-foreground">
                                Phishing is a type of social engineering attack where an attacker sends a fraudulent message designed to trick a person into revealing sensitive information. These messages often appear to come from reputable sources like banks, social media sites, or even your own company.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-3xl font-bold mb-4">How to Avoid the Bait</h2>
                            <div className="space-y-4">
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <AlertTriangle className="h-8 w-8 text-accent" />
                                        <CardTitle>Scrutinize the Sender</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        Carefully examine the sender's email address. Scammers often use domains that are similar to, but not exactly the same as, the legitimate organization.
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <Link className="h-8 w-8 text-accent" />
                                        <CardTitle>Inspect Links Before Clicking</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        Hover your mouse over any links to see the actual URL they lead to. If the destination doesn't match the link text or looks suspicious, don't click it.
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <ShieldCheck className="h-8 w-8 text-accent" />
                                        <CardTitle>Be Cautious with Attachments</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        Never open attachments from unsolicited emails. They can contain malware that can infect your device and steal your data.
                                    </CardContent>
                                </Card>
                            </div>
                        </section>
                    </div>

                    <aside className="lg:col-span-1">
                        <ThreatAnalysisTool
                            title="Phishing Attempt Scanner"
                            description="Use this checklist to analyze a suspicious email or message."
                            checklistItems={checklistItems}
                            allowUpload={false}
                            allowTextAnalysis={true}
                            textAnalysisDescription="Paste email content for analysis"
                        />
                    </aside>
                </div>
            </div>
        </div>
    );
}
