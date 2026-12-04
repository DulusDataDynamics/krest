'use client';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import Link from 'next/link';
import { 
  ArrowRight, 
  Check, 
  LayoutDashboard, 
  UsersRound, 
  FileText, 
  TrendingUp, 
  Bot, 
  Sparkles, 
  FilePieChart, 
  X, 
  Youtube, 
  Instagram,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const problems = [
    { icon: X, text: "Invoices scattered everywhere" },
    { icon: X, text: "Sales written in notebooks" },
    { icon: X, text: "No idea how much profit you're making" },
    { icon: X, text: "Clients aren't organized" },
    { icon: X, text: "End of the month stress" },
];

const solutionFeatures = [
    {
        icon: FileText,
        title: 'Smart Invoicing',
        description: 'Create and send professional invoices in seconds. Get paid via one-click links.',
    },
    {
        icon: LayoutDashboard,
        title: 'Business Dashboard',
        description: 'See your sales, income, and business performance instantly in one clear view.',
    },
    {
        icon: UsersRound,
        title: 'Client Manager',
        description: 'Store, manage, and track all your customer information and history with ease.',
    },
    {
        icon: TrendingUp,
        title: 'Sales Tracking',
        description: 'Know exactly how your business is performing every day with real-time analytics.',
    },
];

const howItWorksSteps = [
  {
    number: "01",
    title: "Create Your Account",
    description: "Sign up in minutes with just your email. No credit card required to start.",
  },
  {
    number: "02",
    title: "Add Customers & Products",
    description: "Easily import or add your clients and the services or products you sell.",
  },
  {
    number: "03",
    title: "Manage & Grow",
    description: "Start sending invoices, tracking tasks, and using AI insights to grow your business.",
  },
];

const aiFeatures = [
    { icon: Bot, title: "AI Invoice Generation", description: "Let AI create draft invoices for you based on client history." },
    { icon: Sparkles, title: "Smart Business Insights", description: "Get daily, easy-to-understand summaries of your financial health." },
    { icon: FilePieChart, title: "Automated Reports", description: "Generate sales, revenue, and client reports automatically." },
];

const whoIsItFor = [
    "Small Businesses",
    "Freelancers",
    "Retail Shops",
    "Service-based Businesses",
    "Startups & Entrepreneurs",
    "Artisans & Creators"
];

const faqItems = [
  {
    question: 'Is there a free trial?',
    answer: 'Yes! All new accounts start with a special 1-month free trial of our Unlimited Plan, giving you full access to all features. No credit card is required to start.',
  },
  {
    question: 'What happens after my free trial ends?',
    answer: "After your trial, your account will be limited. You can choose to upgrade to our affordable paid plan at any time to continue using all features without interruption.",
  },
  {
    question: 'Can I cancel my subscription at any time?',
    answer: 'Absolutely. You can cancel your subscription at any time from your billing settings. You will retain access to your plan until the end of the current billing cycle.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Yes, security is our top priority. All your data is encrypted in transit and at rest. We use industry-standard security practices to ensure your business information is safe.',
  },
];


export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-md">
        <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm font-bold uppercase tracking-widest md:flex">
             <Link href="#solution" className="text-muted-foreground transition-colors hover:text-primary">Solution</Link>
             <Link href="#pricing" className="text-muted-foreground transition-colors hover:text-primary">Pricing</Link>
             <Link href="#faq" className="text-muted-foreground transition-colors hover:text-primary">FAQ</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="font-bold uppercase tracking-wider" asChild>
                <Link href="/login">Login</Link>
            </Button>
            <Button className="rounded-full px-6 font-black uppercase shadow-xl shadow-primary/20" asChild>
              <Link href="/signup">Free Trial</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b bg-secondary py-24 md:py-40">
             <div className="container relative z-10 mx-auto max-w-7xl px-4 text-center md:px-6">
                <Badge variant="outline" className="mb-6 border-primary/50 py-1.5 px-4 text-primary bg-primary/5 animate-pulse rounded-full">
                  Now with AI Insights
                </Badge>
                <h1 className="text-5xl font-black uppercase leading-[1.1] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl text-secondary-foreground">
                    Business <span className="text-primary italic">Management</span> <br className="hidden md:block" /> Made simple.
                </h1>
                <p className="mx-auto mt-8 max-w-2xl text-lg font-medium text-secondary-foreground/70 md:text-xl leading-relaxed">
                    KREST replaces your messy notebooks and scattered spreadsheets with one professional dashboard. Built for small businesses that mean business.
                </p>
                <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Button size="lg" className="h-14 rounded-full px-10 text-lg font-black uppercase tracking-tight shadow-2xl" asChild>
                        <Link href="/signup">Start Free Trial <ArrowRight className="ml-2 h-5 w-5" /></Link>
                    </Button>
                    <p className="text-sm font-bold uppercase tracking-widest text-secondary-foreground/40">
                      No Credit Card Required
                    </p>
                </div>
            </div>
             
             {/* Decorative Elements */}
             <div className="absolute left-0 top-0 h-full w-full opacity-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent)] pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
             </div>
             <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-primary/20 blur-[120px] pointer-events-none"></div>
             <div className="absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-primary/10 blur-[150px] pointer-events-none"></div>
        </section>
        
        {/* Problem Section */}
        <section id="problem" className="py-24 md:py-32">
            <div className="container mx-auto max-w-7xl px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-2 items-center">
                  <div>
                    <h2 className="text-4xl font-black uppercase tracking-tighter sm:text-5xl">Is your business <br /><span className="text-primary">Running You?</span></h2>
                    <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                        Most small business owners spend 40% of their time on admin. Notebooks get lost, messages are forgotten, and invoices go unpaid. KREST is the solution to the chaos.
                    </p>
                    <div className="mt-10 space-y-4">
                        {problems.map((problem) => (
                            <div key={problem.text} className="flex items-center gap-4 group">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive group-hover:scale-110 transition-transform">
                                    <problem.icon className="h-5 w-5" />
                                </div>
                                <span className="text-lg font-bold uppercase tracking-tight">{problem.text}</span>
                            </div>
                        ))}
                    </div>
                  </div>
                  <div className="relative">
                    <div className="aspect-square rounded-3xl bg-muted p-8 flex items-center justify-center overflow-hidden border shadow-2xl">
                        <div className="space-y-6 w-full">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-20 rounded-2xl bg-background border p-4 flex items-center justify-between opacity-40 group hover:opacity-100 transition-opacity">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-full bg-primary/10" />
                                        <div className="space-y-2">
                                            <div className="h-3 w-32 bg-muted rounded" />
                                            <div className="h-2 w-20 bg-muted rounded" />
                                        </div>
                                    </div>
                                    <div className="h-8 w-24 bg-primary/20 rounded-full" />
                                </div>
                            ))}
                            <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-sm">
                                <div className="text-center px-6">
                                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground mb-4 shadow-xl">
                                        <Zap className="h-8 w-8 fill-current" />
                                    </div>
                                    <h3 className="text-2xl font-black uppercase">Automate the boring stuff</h3>
                                    <p className="text-muted-foreground mt-2">Get back to doing what you love.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                  </div>
                </div>
            </div>
        </section>

        {/* Solution Section */}
        <section id="solution" className="py-24 md:py-32 bg-secondary text-secondary-foreground">
            <div className="container mx-auto max-w-7xl px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-20">
                    <span className="font-black uppercase tracking-[0.3em] text-primary mb-4">Core Platform</span>
                    <h2 className="text-4xl font-black uppercase tracking-tighter sm:text-6xl">Built for <span className="italic">Performance</span></h2>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {solutionFeatures.map((feature) => (
                        <Card key={feature.title} className="border-none bg-background/5 backdrop-blur-sm group hover:bg-background/10 transition-all duration-300">
                            <CardContent className="p-8">
                                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-500">
                                    <feature.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-black uppercase tracking-tight mb-3">{feature.title}</h3>
                                <p className="text-secondary-foreground/60 leading-relaxed font-medium">{feature.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-24 md:py-32">
            <div className="container mx-auto max-w-7xl px-4 md:px-6">
                <div className="grid lg:grid-cols-3 gap-16">
                    {howItWorksSteps.map((step) => (
                        <div key={step.number} className="relative">
                            <div className="text-8xl font-black text-primary/5 absolute -top-10 -left-6 pointer-events-none select-none">
                                {step.number}
                            </div>
                            <div className="relative z-10">
                                <div className="h-1 w-12 bg-primary mb-6" />
                                <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{step.title}</h3>
                                <p className="text-muted-foreground text-lg leading-relaxed">{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* AI Feature Section */}
        <section id="ai-features" className="py-24 md:py-32 bg-primary text-primary-foreground overflow-hidden relative">
            <div className="container relative z-10 mx-auto max-w-7xl px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl font-black uppercase tracking-tighter sm:text-6xl mb-8">The Smartest <br />Assistant You'll <br />Ever Hire.</h2>
                        <div className="space-y-8 mt-12">
                            {aiFeatures.map((feature) => (
                                <div key={feature.title} className="flex gap-6 group">
                                    <div className="h-12 w-12 shrink-0 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white text-white group-hover:text-primary transition-all duration-300">
                                        <feature.icon className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black uppercase tracking-tight mb-1">{feature.title}</h3>
                                        <p className="text-primary-foreground/70 text-lg leading-snug">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative hidden lg:block">
                        <div className="absolute inset-0 bg-white/5 rounded-full blur-[100px] scale-150" />
                        <div className="bg-white/10 backdrop-blur-md rounded-[3rem] p-12 border border-white/20 shadow-2xl relative z-10">
                            <div className="space-y-4">
                                <div className="h-10 w-3/4 bg-white/20 rounded-lg animate-pulse" />
                                <div className="h-4 w-1/2 bg-white/10 rounded-lg" />
                                <div className="grid grid-cols-2 gap-4 pt-8">
                                    <div className="h-32 bg-white/20 rounded-2xl" />
                                    <div className="h-32 bg-white/10 rounded-2xl" />
                                </div>
                                <div className="pt-8 flex justify-center">
                                    <div className="h-12 w-48 bg-primary-foreground text-primary rounded-full flex items-center justify-center font-black uppercase text-xs tracking-widest shadow-xl">
                                        Generating Insights...
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Background Accent */}
            <div className="absolute right-0 top-0 h-full w-1/2 bg-white/5 skew-x-[-15deg] transform translate-x-1/2" />
        </section>
        
        {/* Social Proof / Quote */}
        <section className="py-24 md:py-32 border-b">
             <div className="container mx-auto max-w-4xl px-4 md:px-6 text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-8">
                    <Sparkles className="h-6 w-6 fill-current" />
                </div>
                <blockquote className="text-3xl font-black uppercase tracking-tighter italic md:text-5xl text-foreground leading-[1.1]">
                    “KREST finally made me feel like the boss of my business again. No more lost receipts or missing totals.”
                </blockquote>
                <div className="mt-10 flex items-center justify-center gap-4">
                    <div className="h-px w-8 bg-border" />
                    <p className="font-black uppercase tracking-[0.2em] text-primary">AKR Freight Systems</p>
                    <div className="h-px w-8 bg-border" />
                </div>
             </div>
        </section>

        {/* Who It's For Section */}
        <section id="who-its-for" className="py-24 md:py-32 bg-muted/30">
            <div className="container mx-auto max-w-7xl px-4 md:px-6">
                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                    {whoIsItFor.map(who => (
                        <div key={who} className="flex flex-col items-center gap-4 group">
                           <div className="h-1 w-full bg-border group-hover:bg-primary transition-colors duration-500" />
                           <span className="text-sm font-black uppercase tracking-widest text-center group-hover:text-primary transition-colors">{who}</span>
                        </div>
                    ))}
                 </div>
            </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 md:py-40">
            <div className="container mx-auto max-w-7xl px-4 md:px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2">
                        <h2 className="text-5xl font-black uppercase tracking-tighter sm:text-6xl mb-6">Simple pricing <br />for big <span className="text-primary">Growth</span>.</h2>
                        <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                            We don't believe in confusing tiers. One plan, unlimited features, built to scale as your business does.
                        </p>
                        <div className="space-y-4">
                            {[
                                "Unlimited Clients & Invoices",
                                "AI-Powered Business Insights",
                                "Task & Inventory Management",
                                "Secure Cloud Data Storage",
                                "Premium Email & WhatsApp Support",
                            ].map((text, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="h-5 w-5 rounded-full bg-green-500/10 flex items-center justify-center text-green-600">
                                    <Check className="h-3 w-3 stroke-[4]" />
                                </div>
                                <span className="font-bold uppercase tracking-tight text-foreground/80">{text}</span>
                            </div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="lg:w-1/2 w-full max-w-md">
                        <div className="rounded-[2.5rem] bg-secondary p-12 text-center shadow-2xl relative">
                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-2 rounded-full font-black uppercase text-xs tracking-widest shadow-xl">
                              Most Popular
                            </div>
                            <h3 className="text-2xl font-black uppercase text-secondary-foreground mb-4">Unlimited Plan</h3>
                            <div className="my-8">
                                <span className="text-8xl font-black tracking-tighter text-secondary-foreground">R99</span>
                                <span className="text-xl font-bold text-secondary-foreground/40">/mo</span>
                            </div>
                            <p className="text-secondary-foreground/60 font-bold mb-10">Start with a 1-month free trial. <br />Cancel anytime.</p>
                            <Button size="lg" className="w-full h-16 rounded-full text-xl font-black uppercase tracking-tight shadow-xl" asChild>
                                <Link href="/signup">Start Free Trial</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 md:py-32 border-t bg-secondary/50 backdrop-blur-sm">
            <div className="container mx-auto max-w-3xl px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black uppercase tracking-tighter sm:text-5xl">Questions? <br /><span className="text-primary">Answers.</span></h2>
                </div>
                <Accordion type="single" collapsible className="w-full space-y-4">
                   {faqItems.map((item, index) => (
                      <AccordionItem value={`item-${index}`} key={index} className="border bg-background rounded-2xl px-6 px-6 overflow-hidden">
                        <AccordionTrigger className="text-lg font-black uppercase tracking-tight text-left hover:no-underline hover:text-primary transition-colors py-6">
                            {item.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-lg leading-relaxed pb-6">
                          {item.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
        
        {/* Final CTA Section */}
        <section className="py-24 md:py-40 border-t relative overflow-hidden">
             <div className="container relative z-10 mx-auto max-w-7xl px-4 md:px-6 text-center">
                <h2 className="text-5xl font-black uppercase tracking-tighter sm:text-7xl md:text-8xl mb-10 leading-[0.9]">
                    The boss of <br />your business <br /><span className="text-primary italic">is you.</span>
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-xl font-medium text-muted-foreground">
                    Stop letting admin hold you back. Start managing your business smarter today with KREST.
                </p>
                <div className="mt-12">
                    <Button size="lg" className="h-16 rounded-full px-12 text-xl font-black uppercase tracking-tight shadow-2xl" asChild>
                        <Link href="/signup">Claim Your Free Month <ArrowRight className="ml-2 h-6 w-6" /></Link>
                    </Button>
                </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        </section>
      </main>

      <footer className="w-full border-t bg-secondary py-12 md:py-20 text-secondary-foreground">
        <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 px-4 md:flex-row md:px-6">
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
                <Logo />
                <p className="mt-6 text-sm font-bold uppercase tracking-widest text-secondary-foreground/40">
                  &copy; {new Date().getFullYear()} KREST Business Solutions. <br /> Built for growth.
                </p>
            </div>
            
            <div className="flex flex-col items-center gap-10 md:items-end">
              <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4">
                  <Link href="/terms" className="text-sm font-black uppercase tracking-widest hover:text-primary transition-colors">Terms</Link>
                  <Link href="/privacy" className="text-sm font-black uppercase tracking-widest hover:text-primary transition-colors">Privacy</Link>
                  <a href="https://dulusdatadynamics.netlify.app" target="_blank" rel="noopener noreferrer" className="text-sm font-black uppercase tracking-widest hover:text-primary transition-colors">Developer</a>
              </nav>
              
              <div className="flex gap-6">
                  <a href="https://youtube.com/@dbmsa_yt?si=OgH9TxJo4hJ_87Es" target="_blank" rel="noopener noreferrer" className="h-12 w-12 rounded-full border border-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                      <Youtube className="h-5 w-5" />
                  </a>
                  <a href="https://www.instagram.com/dbm_sa?igsh=b2tpamVtNTg4Nmtk" target="_blank" rel="noopener noreferrer" className="h-12 w-12 rounded-full border border-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                      <Instagram className="h-5 w-5" />
                  </a>
                  <a href="#" className="h-12 w-12 rounded-full border border-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                      <Globe className="h-5 w-5" />
                  </a>
              </div>
            </div>
        </div>
      </footer>
    </div>
  );
}
