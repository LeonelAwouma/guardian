'use client';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MessageSquare, ThumbsUp } from 'lucide-react';
import { useTranslation } from '@/contexts/language-context';

const forumPosts = [
    {
        id: 1,
        author: "CyberAwareUser",
        avatarId: "forum-user-1",
        titleKey: "community.posts.post1.title",
        excerptKey: "community.posts.post1.excerpt",
        likes: 128,
        comments: 32,
        time: "2 hours ago"
    },
    {
        id: 2,
        author: "SecurityStudent",
        avatarId: "forum-user-2",
        titleKey: "community.posts.post2.title",
        excerptKey: "community.posts.post2.excerpt",
        likes: 45,
        comments: 15,
        time: "5 hours ago"
    },
    {
        id: 3,
        author: "PhishFinder",
        avatarId: "forum-user-3",
        titleKey: "community.posts.post3.title",
        excerptKey: "community.posts.post3.excerpt",
        likes: 210,
        comments: 55,
        time: "1 day ago"
    }
];

export default function CommunityPage() {
    const { t } = useTranslation();
    const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

    return (
        <div>
            <section className="bg-primary py-20 text-primary-foreground">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold md:text-5xl">{t('community.heroTitle')}</h1>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-primary-foreground/80">
                        {t('community.heroSubtitle')}
                    </p>
                </div>
            </section>

            <div className="container mx-auto py-12 px-4 md:px-6">
                <div className="grid gap-8 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">{t('community.recentDiscussions')}</h2>
                            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">{t('community.newPost')}</Button>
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
                                        <CardTitle className="pt-4">{t(post.titleKey)}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">{t(post.excerptKey)}</p>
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
                                        <Button variant="outline">{t('community.readMore')}</Button>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    </div>
                    <aside className="lg:col-span-1">
                        <div className="sticky top-20 space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>{t('community.searchForum')}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <Input placeholder={t('community.searchPlaceholder')} />
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <CardTitle>{t('community.forumRules.title')}</CardTitle>
                                </CardHeader>
                                <CardContent className="text-sm text-muted-foreground space-y-2">
                                    <p>{t('community.forumRules.rule1')}</p>
                                    <p>{t('community.forumRules.rule2')}</p>
                                    <p>{t('community.forumRules.rule3')}</p>
                                    <p>{t('community.forumRules.rule4')}</p>
                                </CardContent>
                            </Card>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
