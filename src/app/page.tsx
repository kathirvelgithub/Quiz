import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BrainCircuit, Bug, Lightbulb } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const rounds = [
  {
    title: 'Round 1: Aptitude',
    description: 'Test your problem-solving skills with 25 multiple-choice questions. A test of logic, speed, and accuracy.',
    icon: <BrainCircuit className="size-8 text-primary" />,
  },
  {
    title: 'Round 2: Debugging',
    description: 'Find and fix bugs in Python and Java code snippets. A practical test of your coding and debugging prowess.',
    icon: <Bug className="size-8 text-primary" />,
  },
  {
    title: 'Round 3: Logic Debugging',
    description: 'Tackle complex algorithmic problems with flawed logic. The ultimate challenge for deep thinkers.',
    icon: <Lightbulb className="size-8 text-primary" />,
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'home-hero');

  return (
    <div className="flex flex-col">
      <section className="bg-card py-20 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <div className="max-w-xl">
              <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Mini Hackathon: Python & Java Debugging Challenge
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                A 3-hour skill based hackathon focused on logical thinking and debugging in Python and Java.
              </p>
              <div className="mt-10 flex items-center gap-x-4">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/register">
                    Register Now <ArrowRight className="ml-2 size-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/login">Start Test</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 w-full lg:h-auto lg:self-stretch">
                {heroImage && (
                    <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        fill
                        className="rounded-lg object-cover"
                        data-ai-hint={heroImage.imageHint}
                        priority
                    />
                )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              The Challenge Rounds
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Three rounds designed to test every aspect of your coding ability.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rounds.map((round) => (
              <Card key={round.title} className="flex flex-col">
                <CardHeader className="flex flex-row items-center gap-4">
                  {round.icon}
                  <CardTitle className="font-headline">{round.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{round.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-20 sm:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ready to Prove Your Skills?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join students from Arts, Science, and Engineering in this exciting challenge.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/register">
                Join the Hackathon <ArrowRight className="ml-2 size-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
