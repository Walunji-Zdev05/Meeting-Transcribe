import { Mic, FileText, Zap } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section className="text-center py-12 md:py-20 fade-in">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
        <Zap className="h-4 w-4" />
        AI-Powered Transcription
      </div>
      
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
        Turn Your <span className="gradient-text">Meetings</span>
        <br />
        Into Text Instantly
      </h1>
      
      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
        Record, transcribe, and export your meetings in seconds. 
        Perfect for notes, documentation, and never missing a detail.
      </p>
      
      <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
        <Feature icon={Mic} text="Real-time transcription" />
        <Feature icon={FileText} text="Export to PDF & Word" />
        <Feature icon={Zap} text="Instant processing" />
      </div>
    </section>
  );
};

const Feature = ({ icon: Icon, text }: { icon: typeof Mic; text: string }) => (
  <div className="flex items-center gap-2">
    <div className="p-2 rounded-lg bg-secondary">
      <Icon className="h-4 w-4 text-primary" />
    </div>
    <span>{text}</span>
  </div>
);
