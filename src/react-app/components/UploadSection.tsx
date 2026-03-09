import { useState, useRef } from "react";
import { Upload, FileText, Sparkles, X } from "lucide-react";
import { Button } from "@/react-app/components/ui/button";

interface UploadSectionProps {
  onGenerate: (input: { type: "topic" | "pdf"; content: string; file?: File }) => void;
  isGenerating: boolean;
}

export default function UploadSection({ onGenerate, isGenerating }: UploadSectionProps) {
  const [topic, setTopic] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [activeTab, setActiveTab] = useState<"topic" | "pdf">("topic");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
    }
  };

  const handleGenerate = () => {
    if (activeTab === "topic" && topic.trim()) {
      onGenerate({ type: "topic", content: topic.trim() });
    } else if (activeTab === "pdf" && selectedFile) {
      onGenerate({ type: "pdf", content: selectedFile.name, file: selectedFile });
    }
  };

  const canGenerate = activeTab === "topic" ? topic.trim().length > 0 : selectedFile !== null;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-card rounded-2xl shadow-lg shadow-primary/5 border border-border overflow-hidden">
        {/* Tab Switcher */}
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab("topic")}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-all ${
              activeTab === "topic"
                ? "bg-primary/10 text-primary border-b-2 border-primary -mb-px"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
          >
            <FileText className="w-4 h-4 inline-block mr-2" />
            Enter Topic
          </button>
          <button
            onClick={() => setActiveTab("pdf")}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-all ${
              activeTab === "pdf"
                ? "bg-primary/10 text-primary border-b-2 border-primary -mb-px"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
          >
            <Upload className="w-4 h-4 inline-block mr-2" />
            Upload PDF
          </button>
        </div>

        <div className="p-6">
          {activeTab === "topic" ? (
            <div className="space-y-4">
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter a topic or paste your study material here...&#10;&#10;Examples:&#10;• Photosynthesis in plants&#10;• World War II causes and effects&#10;• Quadratic equations"
                className="w-full h-40 px-4 py-3 bg-background border border-border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all placeholder:text-muted-foreground/60"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => fileInputRef.current?.click()}
                className={`relative h-40 border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all ${
                  selectedFile
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50 hover:bg-muted/30"
                }`}
              >
                {selectedFile ? (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-foreground">{selectedFile.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedFile(null);
                      }}
                      className="ml-2 p-1.5 rounded-full hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-10 h-10 text-muted-foreground mb-3" />
                    <p className="text-foreground font-medium">Drop your PDF here</p>
                    <p className="text-sm text-muted-foreground">or click to browse</p>
                  </>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          )}

          <Button
            onClick={handleGenerate}
            disabled={!canGenerate || isGenerating}
            className="w-full mt-4 h-12 text-base font-medium bg-primary hover:bg-primary/90"
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Generating...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Generate Study Materials
              </span>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
