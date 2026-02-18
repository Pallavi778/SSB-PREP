import SectionTitle from "@/components/SectionTitle.jsx";
import TestCard from "@/components/TestCard.jsx";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

import { AlertTriangle, BookOpen, Brain } from "lucide-react";
import { AboutSrt_IMG_URL } from "../../imgLinks/image";
import { SampleSrt_IMG_URL } from "../../imgLinks/image";
import { Practicesrt_IMG_URL } from "../../imgLinks/image";
const srtCards = [
  {
    title: "About SRT Test",
    description:
      "Understand what the Situation Reaction Test is, its rules, and how it is evaluated in SSB.",
    image: AboutSrt_IMG_URL,
    icon: AlertTriangle,
    href: "/srt/about",
  },
  {
    title: "Sample Situations",
    description:
      "Explore sample SRT situations with ideal responses to understand the test pattern.",
    image: SampleSrt_IMG_URL,
    icon: BookOpen,
    href: "/srt/sample",
  },
  {
    title: "Practice Test & AI Analysis",
    description:
      "Attempt real SRT scenarios and get AI-based analysis of your reactions and personality traits.",
    image: Practicesrt_IMG_URL,
    icon: Brain,
    href: "/srt/practice",
  },
];

const SrtPage = () => {
  return (
    <>
      {/* 🔝 Global Header */}
      <Header />

      {/* 📄 Page Content */}
      <main className="pt-10 bg-muted/30 min-h-screen">
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <SectionTitle
              title="Situation Reaction Test (SRT)"
              subtitle="Learn concepts, explore examples, and practice with AI-driven feedback."
              centered
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {srtCards.map((card) => (
                <TestCard key={card.title} {...card} />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 🔻 Global Footer */}
      <Footer />
    </>
  );
};

export default SrtPage;
