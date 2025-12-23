import { Mic, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RecordingControlsProps {
  isListening: boolean;
  onStart: () => void;
  onStop: () => void;
  isSupported: boolean;
}

export const RecordingControls = ({
  isListening,
  onStart,
  onStop,
  isSupported,
}: RecordingControlsProps) => {
  if (!isSupported) {
    return (
      <div className="text-center p-6 glass-card rounded-2xl">
        <p className="text-muted-foreground">
          Speech recognition is not supported in your browser. Please try Chrome, Edge, or Safari.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative">
        {isListening && (
          <>
            <div className="absolute inset-0 bg-destructive/20 rounded-full animate-ping" />
            <div className="absolute inset-0 bg-destructive/10 rounded-full scale-150 animate-pulse" />
          </>
        )}
        <Button
          onClick={isListening ? onStop : onStart}
          className={cn(
            'relative z-10 h-16 w-16 rounded-full transition-all duration-300',
            isListening 
              ? 'bg-red-500 hover:bg-red-600 recording-pulse shadow-glow text-white' 
              : 'bg-orange-500 hover:bg-orange-600 shadow-glow hover:shadow-lg hover:-translate-y-0.5 text-white'
          )}
        >
          {isListening ? (
            <Square className="h-6 w-6" />
          ) : (
            <Mic className="h-7 w-7" />
          )}
        </Button>
      </div>
      
      <p className="text-sm font-medium text-muted-foreground">
        {isListening ? 'Recording... Click to stop' : 'Click to start recording'}
      </p>
      
      {isListening && <WaveformIndicator />}
    </div>
  );
};

const WaveformIndicator = () => {
  const bars = Array.from({ length: 5 });
  
  return (
    <div className="flex items-center gap-1 h-8">
      {bars.map((_, i) => (
        <div
          key={i}
          className="w-1 bg-accent rounded-full wave-animation"
          style={{
            height: '100%',
            animationDelay: `${i * 0.15}s`,
          }}
        />
      ))}
    </div>
  );
};
