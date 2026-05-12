import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, ArrowRight, Calculator, Bot } from 'lucide-react';
import useAuditStore from '../store/useAuditStore';
import api from '../services/api';
import { Button, Input, Card } from '../components/ui';

const PREDEFINED_TOOLS = ['ChatGPT', 'Claude', 'Cursor', 'GitHub Copilot', 'Gemini', 'OpenAI API', 'Anthropic API', 'Windsurf'];
const PLANS = ['Individual / Free', 'Pro / Plus', 'Team', 'Business', 'Enterprise', 'Pay-as-you-go'];

export default function AuditDashboard() {
  const navigate = useNavigate();
  const { tools, addTool, removeTool, updateTool, useCase, setUseCase } = useAuditStore();
  const [loading, setLoading] = useState(false);

  const handleAddTool = () => {
    addTool({ name: PREDEFINED_TOOLS[0], plan: PLANS[1], spend: 20, seats: 1 });
  };

  const handleSubmit = async () => {
    if (tools.length === 0) return;
    setLoading(true);
    try {
      const { data } = await api.post('/audit/create', { tools, useCase });
      navigate(`/results/${data.audit._id}`);
    } catch (error) {
      console.error(error);
      // fallback if API fails
      alert("Error calculating audit. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const totalSpend = tools.reduce((sum, t) => sum + Number(t.spend), 0);

  return (
    <div className="flex-1 flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-white/10 bg-card/50 backdrop-blur-xl p-6">
        <Link to="/" className="flex items-center gap-2 mb-12">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Bot className="h-6 w-6 text-primary" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">SpendWise AI</span>
        </Link>
        <nav className="space-y-2 flex-1">
          <div className="px-4 py-3 bg-primary/10 text-primary rounded-lg font-medium flex items-center gap-3">
            <Calculator className="h-5 w-5" /> Audit Entry
          </div>
        </nav>
        <div className="mt-auto pt-6 border-t border-white/10">
          <p className="text-sm text-muted-foreground">Current Monthly Spend</p>
          <p className="text-3xl font-bold text-white mt-1">$\${totalSpend.toFixed(2)}</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl font-bold">Your AI Stack</h1>
            <p className="text-muted-foreground mt-2">Enter the tools your team currently uses to generate your custom savings report.</p>
          </div>

          <Card className="p-6 md:p-8 space-y-6">
            <div className="space-y-4">
              <label className="text-sm font-medium text-foreground">Primary Use Case</label>
              <select 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                value={useCase} 
                onChange={(e) => setUseCase(e.target.value)}
              >
                <option value="">Select a use case (Optional)</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Marketing & Content">Marketing & Content</option>
                <option value="Design & Media">Design & Media</option>
                <option value="General Operations">General Operations</option>
              </select>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Tools & Subscriptions</h3>
                <Button onClick={handleAddTool} variant="outline" size="sm" className="gap-2">
                  <Plus className="h-4 w-4" /> Add Tool
                </Button>
              </div>

              <div className="space-y-3">
                <AnimatePresence>
                  {tools.length === 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8 text-muted-foreground border border-dashed border-white/20 rounded-lg">
                      No tools added yet. Click 'Add Tool' to begin.
                    </motion.div>
                  )}
                  {tools.map((tool) => (
                    <motion.div 
                      key={tool.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-col md:flex-row gap-3 items-center bg-background/50 p-3 rounded-lg border border-white/5"
                    >
                      <select 
                        className="flex h-10 w-full md:w-1/4 rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={tool.name}
                        onChange={(e) => updateTool(tool.id, { name: e.target.value, id: e.target.value.toLowerCase().replace(' ', '-') })}
                      >
                        {PREDEFINED_TOOLS.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      
                      <select 
                        className="flex h-10 w-full md:w-1/4 rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={tool.plan}
                        onChange={(e) => updateTool(tool.id, { plan: e.target.value })}
                      >
                        {PLANS.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>

                      <div className="flex items-center gap-2 w-full md:w-1/4">
                        <span className="text-sm text-muted-foreground pl-2">$</span>
                        <Input 
                          type="number" 
                          value={tool.spend} 
                          onChange={(e) => updateTool(tool.id, { spend: e.target.value })}
                          placeholder="Monthly Spend"
                          className="pl-2"
                        />
                      </div>

                      <div className="flex items-center gap-2 w-full md:w-1/4">
                        <Input 
                          type="number" 
                          value={tool.seats} 
                          onChange={(e) => updateTool(tool.id, { seats: e.target.value })}
                          placeholder="Seats"
                        />
                      </div>

                      <Button variant="ghost" size="icon" onClick={() => removeTool(tool.id)} className="text-destructive hover:text-destructive hover:bg-destructive/10">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
            
            <div className="pt-6 flex justify-end">
              <Button 
                size="lg" 
                onClick={handleSubmit} 
                disabled={tools.length === 0 || loading}
                className="gap-2"
              >
                {loading ? 'Analyzing...' : 'Generate Audit'} 
                {!loading && <ArrowRight className="h-5 w-5" />}
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
