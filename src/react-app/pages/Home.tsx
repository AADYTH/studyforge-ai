import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import UploadSection from "@/react-app/components/UploadSection";
import NotesSection from "@/react-app/components/NotesSection";
import QuestionsSection from "@/react-app/components/QuestionsSection";
import FlashcardsSection from "@/react-app/components/FlashcardsSection";

interface StudyMaterials {
  notes: string[];
  questions: { question: string; answer: string }[];
  flashcards: { front: string; back: string }[];
}

export default function HomePage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [materials, setMaterials] = useState<StudyMaterials | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load Google Font
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const handleGenerate = async (input: { type: "topic" | "pdf"; content: string; file?: File }) => {
    setIsGenerating(true);
    setError(null);
    setMaterials(null);

    try {
      const formData = new FormData();
      
      if (input.type === "pdf" && input.file) {
        formData.append("pdf", input.file);
      } else {
        formData.append("topic", input.content);
      }

      const response = await fetch("/api/generate", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate study materials");
      }

      setMaterials(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 right-1/3 w-80 h-80 bg-chart-1/5 rounded-full blur-3xl" />
      </div>

      <div className="relative">
        {/* Header */}
        <header className="pt-12 pb-8 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              AI-Powered Study Assistant
            </div>
            <h1 
              className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Transform any topic into
              <span className="text-primary"> study materials</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Upload a PDF or enter a topic, and let AI generate concise notes, 
              practice questions, and flashcards for effective studying.
            </p>
          </div>
        </header>

        {/* Main content */}
        <main className="px-6 pb-20">
          <div className="max-w-4xl mx-auto space-y-8">
            <UploadSection onGenerate={handleGenerate} isGenerating={isGenerating} />

            {/* Error message */}
            {error && (
              <div className="bg-destructive/10 border border-destructive/30 rounded-xl px-6 py-4 text-center">
                <p className="text-destructive font-medium">{error}</p>
              </div>
            )}

            {materials && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <NotesSection notes={materials.notes} />
                <QuestionsSection questions={materials.questions} />
                <FlashcardsSection flashcards={materials.flashcards} />
              </div>
            )}

            {/* Empty state hint */}
            {!materials && !isGenerating && !error && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  Enter a topic or upload a PDF above to get started
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
