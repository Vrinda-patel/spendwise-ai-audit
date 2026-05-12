import { Link } from 'react-router-dom';
import { Bot, Sparkles } from 'lucide-react';
import { Button } from './ui';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/40 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Bot className="h-6 w-6 text-primary" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">SpendWise AI</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link to="/audit" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
            Audit Tool
          </Link>
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
            Pricing
          </Link>
          <Link to="/audit">
            <Button className="gap-2 bg-white text-black hover:bg-gray-200">
              <Sparkles className="h-4 w-4" />
              Start Free Audit
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
