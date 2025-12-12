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
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const testimonials = [
  {
    name: "John D.",
    role: "Small Business Owner",
    quote: "I lost $5,000 to a deepfake video call – CyberShield Guardian helped me spot the signs early and protected my business from further attacks.",
    avatarId: "testimonial-1"
  },
  {
    name: "Sarah L.",
    role: "Student",
    quote: "A fake profile tried to scam me online. Thanks to the analysis tools, I verified it was a fake and reported it before any harm was done.",
    avatarId: "testimonial-2"
  },
  {
    name: "Michael P.",
    role: "Enterprise Manager",
    quote: "The training modules are fantastic. Our team's awareness of phishing attacks has increased by over 80% since we started using the platform.",
    avatarId: "testimonial-3"
  }
]

export function TestimonialCarousel() {
    const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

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
                        <p className="text-sm italic text-muted-foreground mb-4">"{testimonial.quote}"</p>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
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
