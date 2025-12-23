import { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface TranscriptDisplayProps {
  transcript: string;
  interimTranscript: string;
  isListening: boolean;
}

export const TranscriptDisplay = ({
  transcript,
  interimTranscript,
  isListening,
}: TranscriptDisplayProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [transcript, interimTranscript]);

  const isEmpty = !transcript && !interimTranscript;

  return (
    <div
      ref={containerRef}
      className={cn(
        'glass-card rounded-2xl p-6 min-h-[300px] max-h-[500px] overflow-y-auto transition-all duration-300',
        isEmpty && 'flex items-center justify-center'
      )}
    >
      {isEmpty ? (
        <div className="text-center text-muted-foreground">
          <p className="text-lg font-medium mb-2">
            {isListening ? 'Listening...' : 'Start recording to see your transcript'}
          </p>
          <p className="text-sm">
            {isListening
              ? 'Speak clearly into your microphone'
              : 'Click the microphone button to begin'}
          </p>
        </div>
      ) : (
        <div className="prose prose-sm max-w-none">
          <p className="text-foreground leading-relaxed text-base whitespace-pre-wrap">
            {transcript}
            {interimTranscript && (
              <span className="text-muted-foreground italic">{interimTranscript}</span>
            )}
          </p>
        </div>
      )}
    </div>
  );
};
