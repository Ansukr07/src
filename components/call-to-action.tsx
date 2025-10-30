import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, ArrowRight } from "lucide-react";
import Link from "next/link";

export function CallToAction() {
  return (
    <section className="py-16" style={{ backgroundColor: "#d0e1d6" }}>
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto border-primary/20 bg-background/80 backdrop-blur-sm">
          <CardContent className="p-8 md:p-12 text-center">
            <div className="flex justify-center mb-6">
              <span className="text-sm font-semibold tracking-wide text-foreground/80">
                HealthMate Pro
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Your AI Partner for a Healthier, Balanced Life
            </h2>

            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Get personalized guidance on diet, fitness, sleep, stress,
              hydration, and sustainable living—powered by OpenAI and tailored
              to your goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="min-w-[200px]" asChild>
                <Link href="/mannsaathi">
                  Start Chat
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              {/* <Button
                size="lg"
                variant="outline"
                className="min-w-[200px] bg-transparent"
                asChild
              >
                <Link href="/resources">Explore the App</Link>
              </Button> */}
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground">
                HealthMate Pro provides general wellness guidance and is not a
                substitute for professional medical advice. Always consult a
                qualified healthcare provider for medical concerns.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
