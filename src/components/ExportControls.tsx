import { FileText, FileType, Copy, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { exportToPDF, exportToWord, copyToClipboard } from '@/utils/exportUtils';

interface ExportControlsProps {
  transcript: string;
  onReset: () => void;
}

export const ExportControls = ({ transcript, onReset }: ExportControlsProps) => {
  const { toast } = useToast();
  const hasTranscript = transcript.trim().length > 0;

  const handleExportPDF = () => {
    exportToPDF(transcript);
    toast({
      title: 'PDF Exported',
      description: 'Your transcript has been downloaded as a PDF file.',
    });
  };

  const handleExportWord = async () => {
    await exportToWord(transcript);
    toast({
      title: 'Word Document Exported',
      description: 'Your transcript has been downloaded as a Word file.',
    });
  };

  const handleCopy = async () => {
    const success = await copyToClipboard(transcript);
    if (success) {
      toast({
        title: 'Copied to Clipboard',
        description: 'Your transcript has been copied to the clipboard.',
      });
    } else {
      toast({
        title: 'Copy Failed',
        description: 'Failed to copy transcript to clipboard.',
        variant: 'destructive',
      });
    }
  };

  const handleReset = () => {
    onReset();
    toast({
      title: 'Transcript Cleared',
      description: 'Your transcript has been cleared.',
    });
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        variant="outline"
        size="lg"
        onClick={handleExportPDF}
        disabled={!hasTranscript}
        className="min-w-[140px] border-2 border-primary/20 bg-card hover:border-primary hover:bg-primary/5 shadow-card hover:shadow-soft"
      >
        <FileText className="h-5 w-5" />
        Export PDF
      </Button>
      
      <Button
        variant="outline"
        size="lg"
        onClick={handleExportWord}
        disabled={!hasTranscript}
        className="min-w-[140px] border-2 border-primary/20 bg-card hover:border-primary hover:bg-primary/5 shadow-card hover:shadow-soft"
      >
        <FileType className="h-5 w-5" />
        Export Word
      </Button>
      
      <Button
        variant="outline"
        size="lg"
        onClick={handleCopy}
        disabled={!hasTranscript}
        className="min-w-[140px] border-2 border-primary/20 bg-card hover:border-primary hover:bg-primary/5 shadow-card hover:shadow-soft"
      >
        <Copy className="h-5 w-5" />
        Copy Text
      </Button>
      
      <Button
        variant="ghost"
        size="lg"
        onClick={handleReset}
        disabled={!hasTranscript}
        className="min-w-[100px] text-muted-foreground hover:text-destructive"
      >
        <RotateCcw className="h-5 w-5" />
        Clear
      </Button>
    </div>
  );
};
