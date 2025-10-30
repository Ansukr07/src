"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send, Bot, User, MessageCircle } from "lucide-react";
import { Header } from "@/components/header";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

export default function MannSaathiPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi, I’m HealthMate Pro — your AI-powered health and well-being companion. I offer personalized guidance on diet, fitness, sleep, stress, hydration, and sustainable living. What would you like to focus on today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Simulate bot response after a short delay
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: getBotResponse(inputValue),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();

    if (
      input.includes("stress") ||
      input.includes("anxious") ||
      input.includes("anxiety")
    ) {
      return "I hear you — stress can be overwhelming. Let’s try a simple 4-4-4 breathing: inhale 4s, hold 4s, exhale 4s. Want a guided minute or stress-reduction tips you can use today?";
    }

    if (
      input.includes("sad") ||
      input.includes("depressed") ||
      input.includes("down")
    ) {
      return "Thanks for sharing — your feelings are valid. I’m here with empathetic support and practical steps. Would you like mood-lifting ideas or professional resources to consider?";
    }

    if (
      input.includes("sleep") ||
      input.includes("tired") ||
      input.includes("insomnia")
    ) {
      return "Sleep is foundational. We can improve it with a steady routine, light/diet timing, and wind-down habits. Want targeted sleep hygiene tips or a simple 7-day routine?";
    }

    if (
      input.includes("exam") ||
      input.includes("study") ||
      input.includes("academic")
    ) {
      return "Pressure happens. Let’s use focused blocks, short breaks, and recovery habits. Want a study plan template or quick stress reset techniques?";
    }

    if (
      input.includes("lonely") ||
      input.includes("alone") ||
      input.includes("isolated")
    ) {
      return "Loneliness is common — connection can be built in small steps. Want ideas for low-pressure social habits or communities to explore?";
    }

    if (input.includes("help") || input.includes("support")) {
      return "Glad you reached out. We can chat now, explore wellness tips, or set simple action steps. What support feels most helpful today?";
    }

    return "Thank you for sharing. I’m here to help with empathetic, actionable guidance across diet, fitness, sleep, stress, hydration, and sustainability. Would you like suggestions or to talk it through?";
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-[#d0e1d6]">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-foreground">HealthMate Pro</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mt-4">
            AI-powered health & well-being chatbot for personalized guidance on
            diet, fitness, sleep, stress, hydration, and sustainability.
          </p>
        </div>

        {/* Chat Interface */}
        <Card className="max-w-4xl mx-auto h-[600px] shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Bot className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">
                  Chat with HealthMate Pro
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Your AI wellness companion
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex flex-col h-full p-0">
            {/* Messages Area */}
            <ScrollArea className="flex-1 px-6">
              <div className="space-y-6 pb-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {message.sender === "bot" && (
                      <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Bot className="h-5 w-5 text-primary" />
                      </div>
                    )}
                    <div
                      className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                        message.sender === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.text}</p>
                      <p className="text-xs opacity-70 mt-2">
                        {message.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    {message.sender === "user" && (
                      <div className="flex-shrink-0 w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-secondary" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="border-t p-6">
              <div className="flex gap-3">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Share what's on your mind..."
                  className="flex-1 text-base py-3"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="px-6"
                  size="lg"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
              <div className="flex items-center justify-between mt-3">
                <p className="text-xs text-muted-foreground">
                  Press Enter to send • Here to support your wellness
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MessageCircle className="h-3 w-3" />
                  <span>Confidential & Secure</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="max-w-4xl mx-auto mt-8">
          <h3 className="text-lg font-semibold mb-4 text-center">
            Quick Support Options
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="p-4 h-auto flex-col gap-2 bg-transparent"
              onClick={() => setInputValue("I'm feeling stressed about exams")}
            >
              <span className="font-medium">Academic Stress</span>
              <span className="text-xs text-muted-foreground">
                Get help with study pressure
              </span>
            </Button>
            <Button
              variant="outline"
              className="p-4 h-auto flex-col gap-2 bg-transparent"
              onClick={() => setInputValue("I'm feeling anxious")}
            >
              <span className="font-medium">Anxiety Support</span>
              <span className="text-xs text-muted-foreground">
                Learn coping techniques
              </span>
            </Button>
            <Button
              variant="outline"
              className="p-4 h-auto flex-col gap-2 bg-transparent"
              onClick={() => setInputValue("I need help with sleep")}
            >
              <span className="font-medium">Sleep Issues</span>
              <span className="text-xs text-muted-foreground">
                Improve your sleep quality
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
