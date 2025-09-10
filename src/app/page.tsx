
'use client'

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockFaqs, mockTestimonials } from '@/lib/data';
import { ShieldCheck, CalendarHeart, Activity, UploadCloud } from 'lucide-react';
import Autoplay from "embla-carousel-autoplay"
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/theme-toggle';


const features = [
    {
      icon: <ShieldCheck className="w-12 h-12 text-primary" />,
      title: 'Secure Health Records',
      description: 'Your health data is encrypted and stored securely, ensuring privacy and peace of mind.',
    },
    {
      icon: <CalendarHeart className="w-12 h-12 text-primary" />,
      title: 'Appointment Reminders',
      description: 'Never miss an appointment with automated reminders for your upcoming doctor visits.',
    },
    {
      icon: <UploadCloud className="w-12 h-12 text-primary" />,
      title: 'Easy Data Export',
      description: 'Export your health records in PDF or CSV format to share with your healthcare providers.',
    },
     {
      icon: <Activity className="w-12 h-12 text-primary" />,
      title: 'AI-chart bot',
      description: 'You can chart with AI. To understand better about your problem',
    },
  ];

export default function Home() {

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <Logo />
        <nav className="ml-6 hidden lg:flex gap-4 sm:gap-6 items-center">
            <Link href="#testimonials" className="text-sm font-medium hover:underline underline-offset-4">
                Reviews
            </Link>
            <Link href="#faq" className="text-sm font-medium hover:underline underline-offset-4">
                FAQs
            </Link>
             <Link href="/terms" className="text-sm font-medium hover:underline underline-offset-4">
                Terms & Conditions
            </Link>
             <Link href="/privacy" className="text-sm font-medium hover:underline underline-offset-4">
                Privacy
            </Link>
        </nav>
        <div className="ml-auto flex gap-4 sm:gap-6 items-center">
          <ThemeToggle />
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <div className="hidden sm:flex gap-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button>Register</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem asChild>
                        <Link href="/register/user">Register as User</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link href="/register/doctor">Register as Doctor</Link>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center animate-slide-up-fade-in">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Welcome to CareHub
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Securely track your health records, prescriptions, and doctor visits. All in one place.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button size="lg" asChild>
                    <Link href="/register/user">Get Started</Link>
                  </Button>
                  <Button variant="secondary" size="lg" asChild>
                    <Link href="/login">Access Your Dashboard</Link>
                  </Button>
                </div>
              </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Everything You Need for Better Health Management</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  CareHub provides a comprehensive suite of tools to help you stay on top of your health.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-12 py-12 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div key={feature.title} className="grid gap-4 text-center">
                    <div className="flex justify-center">{feature.icon}</div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
             <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Testimonials</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">What Our Users Say</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Hear from real people who have transformed their health management with CareHub.
                </p>
              </div>
            </div>
            <Carousel
              opts={{
                align: 'start',
                loop: true,
              }}
              plugins={[
                Autoplay({
                  delay: 2000,
                }),
              ]}
              className="w-full max-w-4xl mx-auto mt-12"
            >
              <CarouselContent>
                {mockTestimonials.map((testimonial) => (
                  <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1 h-full">
                        <div className={cn(
                            "p-6 rounded-lg border bg-card text-card-foreground shadow-sm h-full flex flex-col justify-between transition-all",
                            testimonial.role === 'Cardiologist' && "border-primary shadow-lg shadow-primary/20"
                        )}>
                            <p className="text-muted-foreground italic">&quot;{testimonial.quote}&quot;</p>
                            <div className="flex items-center gap-4 pt-4 mt-4 border-t">
                                <Avatar>
                                    <AvatarImage src={`https://picsum.photos/seed/${testimonial.id}/40/40`} />
                                    <AvatarFallback>{testimonial.name.split(' ').map(c => c[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </section>


        <section id="faq" className="w-full py-12 md:py-24 lg:py-20 bg-muted">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">FAQ</div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Frequently Asked Questions</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Have questions? We've got answers.
                        </p>
                    </div>
                </div>
                <div className="mx-auto max-w-3xl mt-12">
                     <Accordion type="single" collapsible className="w-full">
                        {mockFaqs.map((faq) => (
                            <AccordionItem value={`item-${faq.id}`} key={faq.id}>
                                <AccordionTrigger className="text-lg font-medium">{faq.question}</AccordionTrigger>
                                <AccordionContent className="text-base text-muted-foreground">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>

        <section id="cta" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                Take Control of Your Health Today
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Join CareHub and experience a smarter, simpler way to manage your health information.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-x-2">
              <Button asChild size="lg">
                <Link href="/register/user">Sign Up for Free</Link>
              </Button>
            </div>
          </div>
        </section>

      </main>
      <footer className="flex flex-col items-center justify-center gap-2 py-6 border-t sm:flex-row sm:justify-between container">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} CareHub. All rights reserved.</p>
        <div className="flex gap-4 text-xs">
            <Link href="/terms" className="text-muted-foreground hover:text-foreground">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
              Privacy Policy
            </Link>
        </div>
      </footer>
    </div>
  );
}

    