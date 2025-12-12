import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MessageSquare, ThumbsUp } from 'lucide-react';

const forumPosts = [
    {
        id: 1,
        author: "CyberAwareUser",
        avatarId: "forum-user-1",
        title: "Almost fell for a deepfake audio scam today!",
        excerpt: "Just got a call that sounded exactly like my boss asking for an urgent money transfer. I remembered the tips from the training module and asked a security question he wouldn't know. It was a fake! Stay vigilant everyone.",
        likes: 128,
        comments: 32,
        time: "2 hours ago"
    },
    {
        id: 2,
        author: "SecurityStudent",
        avatarId: "forum-user-2",
        title: "Question about reverse image searching",
        excerpt: "I'm trying to verify a profile on a dating app. The analysis tool here is great, but does anyone have tips for what to do when the reverse image search comes up with no results? Does that mean it's likely a real photo?",
        likes: 45,
        comments: 15,
        time: "5 hours ago"
    },
    {
        id: 3,
        author: "PhishFinder",
        avatarId: "forum-user-3",
        title: "New Phishing Email Pretending to be Netflix",
        excerpt: "Heads up, there's a new phishing scam making the rounds. It's an email that looks like it's from Netflix, saying your account is on hold. The link goes to a very convincing fake login page. I've reported it.",
        likes: 210,
        comments: 55,
        time: "1 day ago"
    }
];

export default function CommunityPage() {
    const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

    return (
        <div>
            <section className="bg-primary py-20 text-primary-foreground">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold md:text-5xl">Community Forum</h1>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-primary-foreground/80">
                        Share experiences, ask questions, and learn from others in the fight against cyber threats.
                    </p>
                </div>
            </section>

            <div className="container mx-auto py-12 px-4 md:px-6">
                <div className="grid gap-8 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">Recent Discussions</h2>
                            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">New Post</Button>
                        </div>
                        <div className="space-y-6">
                            {forumPosts.map(post => (
                                <Card key={post.id}>
                                    <CardHeader>
                                        <div className="flex items-center gap-4">
                                            <Avatar>
                                                {getImage(post.avatarId)?.imageUrl && <AvatarImage src={getImage(post.avatarId)!.imageUrl} alt={post.author} data-ai-hint={getImage(post.avatarId)?.imageHint}/>}
                                                <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-semibold">{post.author}</p>
                                                <p className="text-xs text-muted-foreground">{post.time}</p>
                                            </div>
                                        </div>
                                        <CardTitle className="pt-4">{post.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">{post.excerpt}</p>
                                    </CardContent>
                                    <CardFooter className="flex justify-between">
                                        <div className="flex gap-4 text-muted-foreground">
                                            <div className="flex items-center gap-1">
                                                <ThumbsUp className="h-4 w-4" />
                                                <span className="text-sm">{post.likes}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <MessageSquare className="h-4 w-4" />
                                                <span className="text-sm">{post.comments}</span>
                                            </div>
                                        </div>
                                        <Button variant="outline">Read More</Button>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    </div>
                    <aside className="lg:col-span-1">
                        <div className="sticky top-20 space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Search Forum</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <Input placeholder="Search for topics or users..." />
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <CardTitle>Forum Rules</CardTitle>
                                </CardHeader>
                                <CardContent className="text-sm text-muted-foreground space-y-2">
                                    <p>1. Be respectful to all members.</p>
                                    <p>2. Do not share personal information.</p>
                                    <p>3. Do not post malicious links.</p>
                                    <p>4. Report suspicious activity.</p>
                                </CardContent>
                            </Card>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
