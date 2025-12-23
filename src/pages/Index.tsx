import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Shield, 
  Globe, 
  Code, 
  Server, 
  Lock, 
  Zap, 
  Eye, 
  Database,
  ArrowRight,
  Check,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export default function Index() {
  const { user } = useAuth();

  const features = [
    {
      icon: Globe,
      title: 'Technology Detection',
      description: 'Identify CMS, frameworks, JavaScript libraries, and server technologies instantly.',
    },
    {
      icon: Code,
      title: 'Framework Analysis',
      description: 'Detect React, Vue, Angular, and 1000+ other frameworks with version information.',
    },
    {
      icon: Server,
      title: 'Server Profiling',
      description: 'Uncover web servers, CDNs, hosting providers, and infrastructure details.',
    },
    {
      icon: Lock,
      title: 'Security Headers',
      description: 'Analyze security configurations, SSL certificates, and vulnerability indicators.',
    },
    {
      icon: Eye,
      title: 'Analytics & Tracking',
      description: 'Identify marketing tools, analytics platforms, and tracking scripts.',
    },
    {
      icon: Database,
      title: 'API Detection',
      description: 'Discover third-party APIs, integrations, and external service connections.',
    },
  ];

  const securityFeatures = [
    'Two-Factor Authentication (2FA)',
    'bcrypt Password Hashing',
    'Secure Session Management',
    'Rate Limiting Protection',
    'End-to-End Encryption',
    'GDPR Compliant',
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <span className="font-bold text-xl gradient-text">TechDetect</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#security" className="text-muted-foreground hover:text-foreground transition-colors">
              Security
            </a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </a>
          </nav>

          <div className="flex items-center gap-4">
            {user ? (
              <Link to="/dashboard">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Dashboard
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/auth">
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    Sign In
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-50" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Powered by Advanced Detection Algorithms</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Uncover the <span className="gradient-text">Tech Stack</span> Behind Any Website
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              TechDetect is a powerful browser extension that identifies technologies, 
              frameworks, and security configurations of any website in real-time.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/auth">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg animate-glow">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg border-border hover:bg-secondary">
                Watch Demo
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Everything You Need to <span className="gradient-text">Analyze Websites</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive technology detection with enterprise-grade accuracy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="glass-card p-6 hover:border-primary/50 transition-all duration-300 group animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-20 relative bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
                <Lock className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-accent">Enterprise Security</span>
              </div>
              
              <h2 className="text-4xl font-bold mb-6">
                Built with <span className="gradient-text-accent">Security First</span>
              </h2>
              
              <p className="text-lg text-muted-foreground mb-8">
                Your data is protected with industry-leading security measures. 
                We use bcrypt for password hashing and offer two-factor authentication 
                for an extra layer of protection.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {securityFeatures.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="p-1 rounded-full bg-primary/20">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="glass-card p-8 glow-border">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
                    <Shield className="w-10 h-10 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Secure Login</h3>
                    <p className="text-muted-foreground">Protected by 2FA + bcrypt</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="h-3 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full w-full bg-gradient-to-r from-primary to-accent animate-pulse" />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Password Strength</span>
                    <span className="text-primary font-medium">Very Strong</span>
                  </div>
                </div>

                <div className="mt-6 p-4 rounded-lg bg-secondary/50 border border-border">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Lock className="w-4 h-4 text-primary" />
                    </div>
                    <div className="text-sm">
                      <p className="font-medium">Two-Factor Authentication</p>
                      <p className="text-muted-foreground">Enable for enhanced security</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -z-10 inset-0 bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="glass-card p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10" />
            
            <div className="relative z-10">
              <h2 className="text-4xl font-bold mb-4">
                Ready to Detect Technologies?
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of developers and security researchers using TechDetect 
                to analyze websites and discover their tech stacks.
              </p>
              
              <Link to="/auth">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <span className="font-bold text-lg">TechDetect</span>
            </div>
            
            <p className="text-muted-foreground text-sm">
              © 2024 TechDetect. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
