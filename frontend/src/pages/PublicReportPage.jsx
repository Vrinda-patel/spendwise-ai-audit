import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Bot, TrendingDown } from 'lucide-react';
import { Card, Button, Input } from '../components/ui';
import api from '../services/api';

export default function PublicReportPage() {
  const { id } = useParams();
  const [audit, setAudit] = useState(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAudit = async () => {
      try {
        const { data } = await api.get(`/audit/${id}`);
        setAudit(data.audit);
      } catch (error) {
        console.error('Error fetching audit:', error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchAudit();
  }, [id]);

  const handleCapture = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      await api.post('/lead/capture', { email, auditId: audit._id });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="flex-1 flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;
  if (!audit) return <div className="p-8 text-center">Report not found.</div>;

  return (
    <div className="flex-1 min-h-screen bg-background">
      <header className="border-b border-white/10 bg-card p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Bot className="h-6 w-6 text-primary" />
          <span className="font-bold">SpendWise AI Report</span>
        </div>
        <Link to="/audit">
          <Button variant="outline" size="sm">Create Your Own</Button>
        </Link>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-3xl">
        <Card className="p-8 text-center space-y-6 bg-gradient-to-br from-primary/10 to-transparent">
          <TrendingDown className="h-16 w-16 text-primary mx-auto" />
          <h1 className="text-3xl font-bold">AI Spend Optimization Report</h1>
          <p className="text-xl text-muted-foreground">This startup can save <strong className="text-white">${(audit.savings?.annual || 0).toLocaleString()}</strong> annually on their AI tools.</p>
          
          {audit.aiSummary && (
            <div className="text-left mt-8 p-6 bg-background/50 rounded-lg border border-white/5">
              <p className="text-muted-foreground italic">"{audit.aiSummary}"</p>
            </div>
          )}

          {!submitted ? (
            <div className="mt-8 pt-8 border-t border-white/10">
              <h3 className="font-medium mb-4">Want to see the full breakdown?</h3>
              <form onSubmit={handleCapture} className="flex gap-2 max-w-md mx-auto">
                <Input 
                  type="email" 
                  placeholder="Enter your email" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  required
                />
                <Button type="submit">Unlock Report</Button>
              </form>
            </div>
          ) : (
            <div className="mt-8 p-4 bg-green-500/10 text-green-400 rounded-lg border border-green-500/20">
              <p>Thanks! We've sent the full breakdown to your email.</p>
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}
