import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Users, Shield, Clock } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#d0e1d6]">
      <Header />

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16 py-16 px-6 sm:px-12">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Heart className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-green-600 mb-6 text-center">
              About Us
            </h1>
            <div className="max-w-3xl mx-auto space-y-6 text-gray-700 leading-relaxed">
              <p>
                At HealthMate Pro, we believe that technology should empower
                people to live healthier, happier, and more balanced lives. In
                today’s fast-paced world, maintaining a healthy routine can be
                challenging — with endless information online but little that
                feels truly personal or supportive.
              </p>
              <p>
                That’s where HealthMate Pro comes in. We’ve built an AI-powered
                wellness chatbot designed to provide empathetic, science-based,
                and personalized guidance for your everyday well-being. Whether
                you’re trying to eat better, stay active, improve sleep, manage
                stress, or build sustainable habits — HealthMate is here to
                support you every step of the way.
              </p>
              <p>
                Our chatbot uses OpenAI’s intelligent language model to
                understand your unique needs and offer tailored advice — just
                like chatting with a friendly health coach who actually listens.
              </p>
              <p>
                With HealthMate Pro, our mission is simple: to help individuals
                make informed decisions, build sustainable routines, and lead a
                healthier, more fulfilling life — one conversation at a time.
              </p>
            </div>
          </div>

          {/* Mission Section */}
          <Card className="mb-12">
            <CardContent className="p-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Our Mission
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Empower every person to build a healthier, balanced, and
                  sustainable lifestyle with intelligent, conversational
                  support—available anytime, anywhere.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Confidential & Safe
                </h3>
                <p className="text-muted-foreground text-sm">
                  Your privacy is our priority. All sessions and communications
                  are completely confidential and secure.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Personalized & Empathetic
                </h3>
                <p className="text-muted-foreground text-sm">
                  Conversations that adapt to your goals, preferences, and
                  lifestyle—delivered with empathy and clarity.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Accessible 24/7
                </h3>
                <p className="text-muted-foreground text-sm">
                  Guidance is available around the clock, because wellness
                  doesn't follow business hours.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Services Section */}
          <Card className="mb-12">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
                What We Offer
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    AI Chat Support
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• 24/7 conversational wellness guidance</li>
                    <li>• Empathetic support for daily challenges</li>
                    <li>• Practical tips you can use immediately</li>
                    <li>• Friendly, motivating check-ins</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    Personalized Recommendations
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Diet, fitness, and sleep suggestions</li>
                    <li>• Stress and hydration prompts</li>
                    <li>• Sustainable lifestyle guidance</li>
                    <li>• Tips tailored to your routine</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    Daily Wellness Tips
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Bite-sized, actionable guidance</li>
                    <li>• Habit-building nudges</li>
                    <li>• Science-backed insights</li>
                    <li>• Motivation to keep you going</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    Wellness Resources
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Guides on nutrition, movement, and rest</li>
                    <li>• Stress relief and mindfulness tools</li>
                    <li>• Hydration and recovery practices</li>
                    <li>• Sustainability tips for everyday life</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Start Your Healthier, Balanced Life
            </h2>
            <p className="text-muted-foreground mb-6">
              Chat with HealthMate Pro to get personalized guidance and small,
              sustainable steps toward your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="#chatbot">Start Chat</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/resources">Explore the App</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
