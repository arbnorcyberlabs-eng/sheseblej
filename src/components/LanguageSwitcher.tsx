import { Globe } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

export const LanguageSwitcher = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <Globe className="w-5 h-5" />
          <span className="sr-only">{t('language')}</span>
          <span className="absolute -bottom-1 -right-1 text-[10px] font-mono font-bold bg-primary text-primary-foreground px-1 rounded">
            {language.toUpperCase()}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="border-2 border-foreground">
        <DropdownMenuItem
          onClick={() => setLanguage('en')}
          className={`font-mono cursor-pointer ${language === 'en' ? 'bg-primary/10' : ''}`}
        >
          🇬🇧 {t('english')}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setLanguage('sq')}
          className={`font-mono cursor-pointer ${language === 'sq' ? 'bg-primary/10' : ''}`}
        >
          🇦🇱 {t('albanian')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
