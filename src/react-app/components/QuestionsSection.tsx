import { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";

interface Question {
  question: string;
  answer: string;
}

interface QuestionsSectionProps {
  questions: Question[];
}

export default function QuestionsSection({ questions }: QuestionsSectionProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  if (questions.length === 0) return null;

  return (
    <div className="bg-card rounded-2xl shadow-lg shadow-primary/5 border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border bg-gradient-to-r from-accent/10 to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent/15 rounded-xl flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h2 className="font-semibold text-lg text-foreground">Exam Questions</h2>
            <p className="text-sm text-muted-foreground">{questions.length} practice questions</p>
          </div>
        </div>
      </div>
      <div className="divide-y divide-border">
        {questions.map((q, index) => (
          <div key={index} className="group">
            <button
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              className="w-full px-6 py-4 text-left flex items-start gap-3 hover:bg-muted/30 transition-colors"
            >
              <span className="flex-shrink-0 w-6 h-6 bg-accent/15 text-accent text-sm font-medium rounded-full flex items-center justify-center mt-0.5">
                {index + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground pr-8">{q.question}</p>
                {expandedIndex === index && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-sm text-muted-foreground uppercase tracking-wide mb-1">Answer</p>
                    <p className="text-foreground">{q.answer}</p>
                  </div>
                )}
              </div>
              <span className="flex-shrink-0 text-muted-foreground">
                {expandedIndex === index ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
