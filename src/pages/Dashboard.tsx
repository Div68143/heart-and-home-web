import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { 
  Shield, 
  LogOut, 
  Globe, 
  Code, 
  Server, 
  Lock,
  Search,
  BarChart3,
  Settings,
  Bell
} from 'lucide-react';

export default function Dashboard() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [scannedSites] = useState(0);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  if (!user) return null;

  const features = [
    { icon: Globe, label: 'Websites Scanned', value: scannedSites, color: 'text-primary' },
    { icon: Code, label: 'Technologies Found', value: 0, color: 'text-accent' },
    { icon: Server, label: 'Servers Detected', value: 0, color: 'text-warning' },
    { icon: Lock, label: 'Security Issues', value: 0, color: 'text-destructive' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <span className="font-bold text-lg">TechDetect</span>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
            <Button 
              variant="ghost" 
              onClick={handleSignOut}
              className="text-muted-foreground hover:text-foreground"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user.user_metadata?.full_name || user.email?.split('@')[0]}
          </h1>
          <p className="text-muted-foreground">
            Here's an overview of your technology detection activity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {features.map((feature) => (
            <div 
              key={feature.label}
              className="glass-card p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg bg-secondary ${feature.color}`}>
                  <feature.icon className="w-5 h-5" />
                </div>
                <span className="text-muted-foreground text-sm">{feature.label}</span>
              </div>
              <p className="text-3xl font-bold">{feature.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <Search className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Quick Scan</h2>
            </div>
            <p className="text-muted-foreground mb-4">
              Enter a URL to detect technologies, frameworks, and security configurations.
            </p>
            <div className="flex gap-2">
              <input
                type="url"
                placeholder="https://example.com"
                className="flex-1 px-4 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Scan
              </Button>
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-5 h-5 text-accent" />
              <h2 className="text-xl font-semibold">Recent Activity</h2>
            </div>
            <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
              <Globe className="w-12 h-12 mb-4 opacity-50" />
              <p>No recent scans</p>
              <p className="text-sm">Start by scanning a website above</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
