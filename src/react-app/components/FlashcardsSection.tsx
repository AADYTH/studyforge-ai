import { useState } from "react";
import { Layers, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

interface Flashcard {
  front: string;
  back: string;
}

interface FlashcardsSectionProps {
  flashcards: Flashcard[];
}

export default function FlashcardsSection({ flashcards }: FlashcardsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (flashcards.length === 0) return null;

  const currentCard = flashcards[currentIndex];

  const goToPrevious = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev === 0 ? flashcards.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev === flashcards.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-card rounded-2xl shadow-lg shadow-primary/5 border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border bg-gradient-to-r from-chart-1/10 to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-chart-1/15 rounded-xl flex items-center justify-center">
            <Layers className="w-5 h-5 text-chart-1" />
          </div>
          <div>
            <h2 className="font-semibold text-lg text-foreground">Flashcards</h2>
            <p className="text-sm text-muted-foreground">{flashcards.length} cards to study</p>
          </div>
        </div>
      </div>
      <div className="p-6">
        {/* Progress dots */}
        <div className="flex justify-center gap-1.5 mb-4">
          {flashcards.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsFlipped(false);
                setCurrentIndex(index);
              }}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-primary w-6"
                  : "bg-border hover:bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>

        {/* Card */}
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          className="relative h-52 cursor-pointer perspective-1000"
        >
          <div
            className={`absolute inset-0 transition-transform duration-500 transform-style-3d ${
              isFlipped ? "rotate-y-180" : ""
            }`}
            style={{
              transformStyle: "preserve-3d",
              transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
            }}
          >
            {/* Front */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-primary/20 flex flex-col items-center justify-center p-6 backface-hidden"
              style={{ backfaceVisibility: "hidden" }}
            >
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Question</p>
              <p className="text-lg font-medium text-foreground text-center">{currentCard.front}</p>
              <p className="text-xs text-muted-foreground mt-4">Click to reveal answer</p>
            </div>
            {/* Back */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-accent/5 to-accent/10 rounded-xl border border-accent/20 flex flex-col items-center justify-center p-6 backface-hidden"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Answer</p>
              <p className="text-lg font-medium text-foreground text-center">{currentCard.back}</p>
              <p className="text-xs text-muted-foreground mt-4">Click to see question</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-4">
          <button
            onClick={goToPrevious}
            className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              {currentIndex + 1} / {flashcards.length}
            </span>
            <button
              onClick={() => {
                setIsFlipped(false);
                setCurrentIndex(0);
              }}
              className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              title="Reset to first card"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={goToNext}
            className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
