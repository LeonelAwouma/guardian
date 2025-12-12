'use client'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useTranslation } from "@/contexts/language-context"

export function TestimonialCarousel() {
    const { t } = useTranslation();
    const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

    const testimonials = [
        {
          name: "John D.",
          roleKey: "home.testimonials.person1.role",
          quoteKey: "home.testimonials.person1.quote",
          avatarId: "testimonial-1"
        },
        {
          name: "Sarah L.",
          roleKey: "home.testimonials.person2.role",
          quoteKey: "home.testimonials.person2.quote",
          avatarId: "testimonial-2"
        },
        {
          name: "Michael P.",
          roleKey: "home.testimonials.person3.role",
          quoteKey: "home.testimonials.person3.quote",
          avatarId: "testimonial-3"
        }
      ]

    return (
        <Carousel
        opts={{
            align: "start",
            loop: true,
        }}
        className="w-full max-w-4xl"
        >
        <CarouselContent>
            {testimonials.map((testimonial, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                <Card className="h-full">
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                        <Avatar className="h-16 w-16 mb-4">
                            {getImage(testimonial.avatarId)?.imageUrl && (
                              <AvatarImage src={getImage(testimonial.avatarId)!.imageUrl} alt={testimonial.name} data-ai-hint={getImage(testimonial.avatarId)!.imageHint} />
                            )}
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <p className="text-sm italic text-muted-foreground mb-4">"{t(testimonial.quoteKey)}"</p>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{t(testimonial.roleKey)}</p>
                    </CardContent>
                </Card>
                </div>
            </CarouselItem>
            ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
        </Carousel>
    )
}
