import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, ShieldCheck, UserCheck, MailCheck } from 'lucide-react';
import { TestimonialCarousel } from '@/components/testimonial-carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const threats = [
  {
    title: "Deepfakes",
    description: "AI-manipulated media used in scams and misinformation campaigns.",
    icon: <ShieldCheck className="h-8 w-8 text-accent" />,
    link: "/deepfake",
    imageId: "deepfake-threat",
  },
  {
    title: "Fake Profiles",
    description: "Fraudulent social media accounts for catfishing and identity theft.",
    icon: <UserCheck className="h-8 w-8 text-accent" />,
    link: "/fake-profiles",
    imageId: "fake-profile-threat",
  },
  {
    title: "Phishing",
    description: "Deceptive emails and messages designed to steal your personal information.",
    icon: <MailCheck className="h-8 w-8 text-accent" />,
    link: "/phishing",
    imageId: "phishing-threat",
  },
];

const preventionTips = [
    { title: "Enable 2FA", description: "Add an extra layer of security to your accounts with Two-Factor Authentication." },
    { title: "Verify Sources", description: "Always double-check the sender or creator of content before trusting it." },
    { title: "Use Strong Passwords", description: "Create unique and complex passwords for each of your online accounts." },
    { title: "Beware of Suspicious Links", description: "Avoid clicking on links or downloading attachments from unknown sources." },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-home');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
          <h1 className="text-4xl font-bold md:text-6xl">Your Digital Guardian Angel</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-300">
            Empowering you to navigate the digital world safely. We help you detect and prevent online threats like deepfakes, fake profiles, and phishing scams.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="#threats">Start Your Protection</Link>
          </Button>
        </div>
      </section>

      {/* Threats Overview Section */}
      <section id="threats" className="container mx-auto py-16 px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold">Understand the Threats</h2>
          <p className="mt-2 text-muted-foreground">Knowledge is the first line of defense. Learn about the most common online dangers.</p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {threats.map((threat) => {
            const threatImage = PlaceHolderImages.find(img => img.id === threat.imageId);
            return (
              <Card key={threat.title} className="transform transition-transform hover:scale-105 hover:shadow-xl">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle>{threat.title}</CardTitle>
                    </div>
                    {threat.icon}
                  </div>
                </CardHeader>
                <CardContent>
                  {threatImage && (
                    <div className="relative h-40 w-full mb-4 rounded-md overflow-hidden">
                        <Image src={threatImage.imageUrl} alt={threat.title} layout="fill" objectFit="cover" data-ai-hint={threatImage.imageHint} />
                    </div>
                  )}
                  <p className="text-muted-foreground mb-4">{threat.description}</p>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={threat.link}>Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
      
      {/* Prevention Methods Section */}
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Practical Prevention Strategies</h2>
            <p className="mt-2 text-muted-foreground">Simple steps you can take to significantly boost your online security.</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {preventionTips.map(tip => (
                <div key={tip.title} className="text-center">
                    <div className="flex justify-center mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                            <ShieldCheck className="h-6 w-6" />
                        </div>
                    </div>
                    <h3 className="text-lg font-semibold">{tip.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{tip.description}</p>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container mx-auto py-16 px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold">Stories from Our Community</h2>
          <p className="mt-2 text-muted-foreground">Hear from users who've successfully navigated online threats with our help.</p>
        </div>
        <div className="mt-12 flex justify-center">
          <TestimonialCarousel />
        </div>
      </section>
    </div>
  );
}
