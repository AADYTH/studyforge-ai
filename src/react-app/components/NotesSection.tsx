import { BookOpen } from "lucide-react";

interface NotesSectionProps {
  notes: string[];
}

export default function NotesSection({ notes }: NotesSectionProps) {
  if (notes.length === 0) return null;

  return (
    <div className="bg-card rounded-2xl shadow-lg shadow-primary/5 border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border bg-gradient-to-r from-primary/5 to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-lg text-foreground">Short Notes</h2>
            <p className="text-sm text-muted-foreground">{notes.length} key points</p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <ul className="space-y-3">
          {notes.map((note, index) => (
            <li key={index} className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-primary/10 text-primary text-sm font-medium rounded-full flex items-center justify-center">
                {index + 1}
              </span>
              <p className="text-foreground leading-relaxed pt-0.5">{note}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
