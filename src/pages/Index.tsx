import { HeroSection } from '@/components/HeroSection';
import { RecordingControls } from '@/components/RecordingControls';
import { TranscriptDisplay } from '@/components/TranscriptDisplay';
import { ExportControls } from '@/components/ExportControls';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { Toaster } from '@/components/ui/toaster';

const Index = () => {
  const {
    isListening,
    transcript,
    interimTranscript,
    startListening,
    stopListening,
    resetTranscript,
    isSupported,
  } = useSpeechRecognition();

  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{ background: 'var(--gradient-hero)' }}
      />
      
      <div className="relative z-10 container max-w-4xl mx-auto px-4 py-8">
        <HeroSection />
        
        <main className="space-y-8 slide-up" style={{ animationDelay: '0.2s' }}>
          {/* Recording Section */}
          <section className="glass-card rounded-3xl p-8 md:p-10">
            <RecordingControls
              isListening={isListening}
              onStart={startListening}
              onStop={stopListening}
              isSupported={isSupported}
            />
          </section>
          
          {/* Transcript Section */}
          <section className="slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Transcript</h2>
              {transcript && (
                <span className="text-sm text-muted-foreground">
                  {transcript.split(' ').filter(Boolean).length} words
                </span>
              )}
            </div>
            <TranscriptDisplay
              transcript={transcript}
              interimTranscript={interimTranscript}
              isListening={isListening}
            />
          </section>
          
          {/* Export Section */}
          <section className="slide-up" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-xl font-semibold mb-4 text-center">Export Options</h2>
            <ExportControls transcript={transcript} onReset={resetTranscript} />
          </section>
        </main>
        
        {/* Footer */}
        <footer className="text-center py-12 mt-12 text-sm text-muted-foreground">
          <p>Built for productive meetings • Works best in Chrome, Edge, or Safari</p>
        </footer>
      </div>
      
      <Toaster />
    </div>
  );
};

export default Index;
