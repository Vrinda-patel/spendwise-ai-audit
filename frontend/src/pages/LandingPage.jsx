import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, TrendingDown, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';
import { Button, Card } from '../components/ui';

export default function LandingPage() {
  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-24 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl space-y-8"
        >
          <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <Zap className="mr-2 h-4 w-4" />
            Save an average of $4,500/yr on AI tools
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            Stop overpaying for <br className="hidden md:block" />
            <span className="text-gradient-primary">AI Subscriptions.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The intelligent audit platform that analyzes your startup's AI tool stack, 
            detects unused seats, and recommends the optimal pricing tiers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link to="/audit">
              <Button size="lg" className="text-lg h-14 px-8 gap-2 w-full sm:w-auto shadow-[0_0_40px_rgba(120,80,255,0.4)]">
                Start Free Audit <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full"
        >
          <Card className="p-8 flex flex-col items-center text-center space-y-4 hover:border-primary/50 transition-colors">
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <TrendingDown className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold">Cost Optimization</h3>
            <p className="text-muted-foreground">Identify overlap between ChatGPT, Claude, and other tools to consolidate costs.</p>
          </Card>
          <Card className="p-8 flex flex-col items-center text-center space-y-4 hover:border-primary/50 transition-colors relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <Activity className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold">Seat Analysis</h3>
            <p className="text-muted-foreground">Detect when Team or Enterprise plans are overkill for your current team size.</p>
          </Card>
          <Card className="p-8 flex flex-col items-center text-center space-y-4 hover:border-primary/50 transition-colors">
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold">API Volume Routing</h3>
            <p className="text-muted-foreground">Get recommendations on provider discounts when your API spend crosses thresholds.</p>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
