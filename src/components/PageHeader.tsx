import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  actions?: React.ReactNode;
}

export function PageHeader({ title, subtitle, onBack, actions }: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div className="flex items-start gap-3">
        {onBack && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="mt-1"
          >
            <ArrowLeft size={18} />
          </Button>
        )}
        <div>
          <h1>{title}</h1>
          {subtitle && (
            <p className="text-zinc-600 dark:text-zinc-400 mt-1">{subtitle}</p>
          )}
        </div>
      </div>
      {actions}
    </div>
  );
}
