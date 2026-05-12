import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, TrendingDown, Bot, Link as LinkIcon, CheckCircle2, ArrowRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import api from '../services/api';
import { Button, Card } from '../components/ui';

const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#6366f1'];

export default function ResultsPage() {
  const { id } = useParams();
  const [audit, setAudit] = useState(null);
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchAudit = async () => {
      try {
        const { data } = await api.get(`/audit/${id}`);
        setAudit(data.audit);
        
        // Fetch AI Summary asynchronously
        const summaryRes = await api.post('/audit/generate-summary', { auditId: data.audit._id });
        setSummary(summaryRes.data.summary);
      } catch (error) {
        console.error('Error fetching audit:', error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchAudit();
  }, [id]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!audit) {
    return <div className="p-8 text-center text-destructive">Audit not found.</div>;
  }

  const pieData = audit.tools.map((t) => ({ name: t.name, value: Number(t.spend) }));
  const shareUrl = `${window.location.origin}/report/${audit.publicShareId}`;

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="border-b border-white/10 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <span className="font-bold">SpendWise AI</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={copyLink} className="gap-2">
              {copied ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <LinkIcon className="h-4 w-4" />}
              {copied ? 'Copied!' : 'Copy Link'}
            </Button>
            <Button size="sm" className="gap-2">
              <Download className="h-4 w-4" /> Export PDF
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 pt-12 max-w-6xl space-y-8">
        {/* Hero Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 col-span-1 md:col-span-2 bg-gradient-to-br from-primary/10 to-transparent border-primary/30 relative overflow-hidden">
            <div className="absolute -right-10 -top-10 text-primary/10">
              <TrendingDown className="h-64 w-64" />
            </div>
            <div className="relative z-10">
              <p className="text-muted-foreground font-medium mb-1">Total Potential Savings</p>
              <h2 className="text-5xl font-bold text-white mb-4">${(audit.savings?.annual || 0).toLocaleString()} <span className="text-2xl text-muted-foreground font-normal">/ year</span></h2>
              <p className="text-lg text-primary">${(audit.savings?.monthly || 0).toLocaleString()} monthly savings identified across {audit.tools.length} tools.</p>
            </div>
          </Card>
          
          <Card className="p-6 flex flex-col justify-center">
            <p className="font-medium text-muted-foreground mb-4">Current Monthly Spend</p>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => `$${value}`} contentStyle={{ backgroundColor: '#111827', borderColor: '#374151' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* AI Insight */}
        <Card className="p-6 border-l-4 border-l-primary bg-primary/5">
          <div className="flex items-start gap-4">
            <div className="bg-primary/20 p-2 rounded-full mt-1">
              <SparklesIcon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2 text-white">AI Executive Summary</h3>
              {summary ? (
                <p className="text-muted-foreground leading-relaxed">{summary}</p>
              ) : (
                <div className="animate-pulse flex space-x-4">
                  <div className="flex-1 space-y-4 py-1">
                    <div className="h-2 bg-slate-700 rounded w-3/4"></div>
                    <div className="h-2 bg-slate-700 rounded w-full"></div>
                    <div className="h-2 bg-slate-700 rounded w-5/6"></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Recommendations */}
        <div>
          <h3 className="text-2xl font-bold mb-6">Optimization Plan</h3>
          {audit.recommendations && audit.recommendations.length > 0 ? (
            <div className="grid gap-4">
              {audit.recommendations.map((rec, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={i}
                >
                  <Card className="p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-white/20 transition-all">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-xl font-semibold">{rec.toolName}</h4>
                        <span className="px-2 py-1 text-xs font-medium bg-red-500/10 text-red-400 rounded-full border border-red-500/20">
                          Overpaying
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm mb-4">
                        <span className="text-muted-foreground line-through decoration-red-500">{rec.currentPlan}</span>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        <span className="text-green-400 font-medium">{rec.recommendedPlan}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{rec.reasoning}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground mb-1">Potential Savings</p>
                      <p className="text-2xl font-bold text-green-400">+${(rec.estimatedSavings || 0).toFixed(2)}<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center flex flex-col items-center">
              <CheckCircle2 className="h-12 w-12 text-green-500 mb-4" />
              <h4 className="text-xl font-medium mb-2">Your Stack is Optimized!</h4>
              <p className="text-muted-foreground max-w-md mx-auto">We didn't find any major overspending based on your current setup and seat counts. Great job managing your SaaS burn rate.</p>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}

function SparklesIcon(props) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
  );
}
