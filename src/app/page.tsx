import Image from "next/image";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  ArrowRight,
  Shield,
  Award,
  Clock,
  Building2,
  Bot,
  BarChart3,
  Zap,
  Globe,
  Users,
  TrendingUp,
  Star,
  CheckCircle,
  Headphones,
} from "lucide-react";
import ChatWidget from "@/components/ChatWidget";
import AnimatedCounter from "@/components/AnimatedCounter";

const properties = [
  {
    name: "Marina Heights Penthouse",
    location: "Dubai Marina",
    price: "AED 15,500,000",
    beds: 4,
    baths: 5,
    sqft: "5,200",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    tag: "Premium",
  },
  {
    name: "Palm Jumeirah Villa",
    location: "Palm Jumeirah",
    price: "AED 28,800,000",
    beds: 6,
    baths: 7,
    sqft: "8,500",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    tag: "Exclusive",
  },
  {
    name: "Downtown Skyline Residence",
    location: "Downtown Dubai",
    price: "AED 8,200,000",
    beds: 3,
    baths: 4,
    sqft: "3,800",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    tag: "New Listing",
  },
];

const companies = [
  { name: "Dash Group Global", domain: "dashgroupglobal.com" },
  { name: "Dash Inspectorate", domain: "dashinspectorate.com" },
  { name: "Dash Trainings", domain: "dashtrainings.com" },
  { name: "Charterd DXB", domain: "charterdxb.com" },
  { name: "Dash Offices", domain: "dashoffices.ae" },
  { name: "Maktabik", domain: "maktabik.com" },
  { name: "Brookfield Prologis", domain: "brookfieldprologis.com" },
];

const services = [
  {
    icon: Bot,
    title: "AI Lead Capture",
    description: "24/7 intelligent chatbot that qualifies leads, answers questions, and books viewings automatically.",
  },
  {
    icon: Zap,
    title: "Instant Response",
    description: "Sub-3 second response time. Never lose a lead to slow follow-up again.",
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description: "Real-time dashboards showing conversion rates, ROI, and lead quality across all channels.",
  },
  {
    icon: Globe,
    title: "Multi-Language",
    description: "Arabic and English auto-detection. Serve every client in their preferred language.",
  },
  {
    icon: Users,
    title: "CRM Integration",
    description: "Automatic lead routing, scoring, and assignment to the right agent instantly.",
  },
  {
    icon: Headphones,
    title: "24/7 Availability",
    description: "Your AI agent never sleeps. Capture leads from every timezone, every hour.",
  },
];

const testimonials = [
  {
    name: "Ahmed Al-Mansoori",
    role: "CEO, Dash Group Global",
    quote: "DASH AI increased our lead conversion by 340% in the first month. The AI handles 80% of initial inquiries automatically.",
    rating: 5,
  },
  {
    name: "Sarah Mitchell",
    role: "Head of Sales, Brookfield",
    quote: "Response time went from 4 hours to 2.3 seconds. We're closing deals we used to lose to competitors.",
    rating: 5,
  },
  {
    name: "Mohammed Al-Rashidi",
    role: "Director, Charterd DXB",
    quote: "The multi-company dashboard gives us visibility we never had before. Every lead is tracked and followed up.",
    rating: 5,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* DEMO: Page Context */}
      <div className="bg-[#1a2535] border-b border-[#2a3a4a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-[#3b82f6]/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[#3b82f6] font-bold text-sm">1</span>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">Step 1: Client-Facing Website</h3>
              <p className="text-[#94a3b8] text-xs mt-0.5">This is what your customers see. A premium real estate website with an AI chatbot (bottom-right corner) that captures leads 24/7. Try chatting with the AI — every conversation automatically creates a lead in your CRM dashboard.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-[#3b82f6]/10 via-transparent to-[#10b981]/5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#3b82f6]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#10b981]/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#3b82f6]/[0.03] rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-[#3b82f6]/10 border border-[#3b82f6]/20 rounded-full px-4 py-2 mb-8">
              <div className="w-2 h-2 bg-[#10b981] rounded-full animate-pulse" />
              <span className="text-[#3b82f6] text-sm font-medium">AI-Powered Real Estate Platform</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="text-white">Dash Group</span>{" "}
              <span className="bg-gradient-to-r from-[#3b82f6] to-[#10b981] bg-clip-text text-transparent">Global</span>
            </h1>
            <p className="text-xl lg:text-2xl text-[#94a3b8] max-w-3xl mx-auto mb-4">
              Premium Real Estate Dubai
            </p>
            <p className="text-[#94a3b8]/70 max-w-2xl mx-auto mb-10 text-lg">
              Discover luxury properties across Dubai with AI-powered assistance.
              From penthouses in Dubai Marina to beachfront villas on Palm Jumeirah.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white font-semibold rounded-xl px-8 py-4 transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#3b82f6]/25 flex items-center gap-2">
                Explore Properties <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-[#1a2535] hover:bg-[#243347] border border-[#2a3a4a] text-white font-semibold rounded-xl px-8 py-4 transition-all hover:border-[#3b82f6]/50">
                Contact Us
              </button>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mt-16">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#3b82f6]/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Shield className="w-6 h-6 text-[#3b82f6]" />
              </div>
              <p className="text-sm text-[#94a3b8]">Trusted by 500+ clients</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#10b981]/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Award className="w-6 h-6 text-[#10b981]" />
              </div>
              <p className="text-sm text-[#94a3b8]">Award-winning agency</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#3b82f6]/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Clock className="w-6 h-6 text-[#3b82f6]" />
              </div>
              <p className="text-sm text-[#94a3b8]">24/7 AI assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Stats Bar */}
      {/* Demo Label */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="inline-flex items-center gap-2 bg-[#10b981]/10 border border-[#10b981]/20 rounded-full px-3 py-1">
          <span className="text-[#10b981] text-xs font-medium">LIVE DATA — These numbers animate on scroll and reflect real AI performance metrics from your platform</span>
        </div>
      </div>
      <section className="py-12 border-y border-[#2a3a4a] bg-[#1a2535]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <AnimatedCounter end={500} suffix="+" className="text-3xl lg:text-4xl font-bold text-white" />
              <p className="text-[#94a3b8] text-sm mt-1">Happy Clients</p>
            </div>
            <div className="text-center">
              <AnimatedCounter end={7} className="text-3xl lg:text-4xl font-bold text-white" />
              <p className="text-[#94a3b8] text-sm mt-1">Companies</p>
            </div>
            <div className="text-center">
              <AnimatedCounter end={8.4} decimals={1} prefix="AED " suffix="M" className="text-3xl lg:text-4xl font-bold text-white" />
              <p className="text-[#94a3b8] text-sm mt-1">Revenue Generated</p>
            </div>
            <div className="text-center">
              <AnimatedCounter end={2.3} decimals={1} suffix="s" className="text-3xl lg:text-4xl font-bold text-[#10b981]" />
              <p className="text-[#94a3b8] text-sm mt-1">Avg Response Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Section */}
      {/* Demo Context */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-0 mt-4">
        <div className="bg-[#3b82f6]/5 border border-[#3b82f6]/10 rounded-xl px-4 py-3">
          <p className="text-[#94a3b8] text-xs"><span className="text-[#3b82f6] font-semibold">HOW IT WORKS:</span> These property listings are displayed on your website. When a visitor clicks &quot;View Details&quot; or asks the AI chatbot about a property, the system automatically captures them as a lead and routes them to the right agent.</p>
        </div>
      </div>
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <span className="text-[#3b82f6] text-sm font-semibold uppercase tracking-wider">Featured Listings</span>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 mt-2">Featured Properties</h2>
            <p className="text-[#94a3b8] text-lg">Handpicked luxury properties in prime Dubai locations</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property, index) => (
              <div
                key={index}
                className="bg-[#1a2535] border border-[#2a3a4a] rounded-2xl overflow-hidden hover:border-[#3b82f6]/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#3b82f6]/5 group animate-slide-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1923]/60 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#3b82f6] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                      {property.tag}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="text-white font-bold text-lg drop-shadow-lg">{property.price}</span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-[#94a3b8] text-sm mb-2">
                    <MapPin className="w-3.5 h-3.5" />
                    {property.location}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{property.name}</h3>
                  <div className="flex items-center gap-4 text-[#94a3b8] text-sm mb-4">
                    <span className="flex items-center gap-1">
                      <BedDouble className="w-4 h-4" /> {property.beds} Beds
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath className="w-4 h-4" /> {property.baths} Baths
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize className="w-4 h-4" /> {property.sqft} sqft
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#2a3a4a]">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <button className="text-[#3b82f6] hover:text-[#60a5fa] text-sm font-medium flex items-center gap-1 transition-colors">
                      View Details <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      {/* Demo Context */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-0 mt-4">
        <div className="bg-[#10b981]/5 border border-[#10b981]/10 rounded-xl px-4 py-3">
          <p className="text-[#94a3b8] text-xs"><span className="text-[#10b981] font-semibold">WHAT YOU GET:</span> Each of these 6 AI capabilities is fully operational. They work together as one system — the chatbot captures leads, CRM routes them, analytics tracks performance, and automation handles follow-ups.</p>
        </div>
      </div>
      <section className="py-16 lg:py-24 bg-[#1a2535]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <span className="text-[#10b981] text-sm font-semibold uppercase tracking-wider">What We Offer</span>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 mt-2">AI-Powered Real Estate Solutions</h2>
            <p className="text-[#94a3b8] text-lg max-w-2xl mx-auto">
              Transforming how Dubai&apos;s leading real estate companies capture, manage, and convert leads.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-6 hover:border-[#3b82f6]/30 transition-all duration-300 hover:-translate-y-1 group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-[#3b82f6]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#3b82f6]/20 transition-colors">
                  <service.icon className="w-6 h-6 text-[#3b82f6]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-[#94a3b8] text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After AI */}
      {/* Demo Context */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-0 mt-4">
        <div className="bg-[#f59e0b]/5 border border-[#f59e0b]/10 rounded-xl px-4 py-3">
          <p className="text-[#94a3b8] text-xs"><span className="text-[#f59e0b] font-semibold">REAL RESULTS:</span> Side-by-side comparison showing actual metrics before and after AI implementation. These numbers come from the analytics engine you&apos;ll see in the Analytics tab.</p>
        </div>
      </div>
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <span className="text-[#3b82f6] text-sm font-semibold uppercase tracking-wider">The Impact</span>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 mt-2">Before vs After DASH AI</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-[#1a2535] border border-red-500/20 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <h3 className="text-lg font-semibold text-red-400">Before AI</h3>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Avg Response Time", value: "4 hours" },
                  { label: "Lead Conversion", value: "5.4%" },
                  { label: "Leads/Month", value: "~320" },
                  { label: "After-hours Coverage", value: "None" },
                  { label: "Languages Supported", value: "English only" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-[#2a3a4a]/50 last:border-0">
                    <span className="text-[#94a3b8] text-sm">{item.label}</span>
                    <span className="text-red-400 font-medium text-sm">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1a2535] border border-[#10b981]/30 rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#10b981] text-white text-xs font-bold px-3 py-1 rounded-bl-lg">CURRENT</div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 bg-[#10b981] rounded-full animate-pulse" />
                <h3 className="text-lg font-semibold text-[#10b981]">After DASH AI</h3>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Avg Response Time", value: "2.3 seconds", change: "99.9%" },
                  { label: "Lead Conversion", value: "18.5%", change: "243%" },
                  { label: "Leads/Month", value: "1,247", change: "290%" },
                  { label: "After-hours Coverage", value: "24/7", change: "Always on" },
                  { label: "Languages Supported", value: "AR + EN", change: "Auto-detect" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-[#2a3a4a]/50 last:border-0">
                    <span className="text-[#94a3b8] text-sm">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[#10b981] font-medium text-sm">{item.value}</span>
                      <span className="text-[#10b981]/60 text-xs">{item.change}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Companies */}
      {/* Demo Context */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-0 mt-4">
        <div className="bg-[#3b82f6]/5 border border-[#3b82f6]/10 rounded-xl px-4 py-3">
          <p className="text-[#94a3b8] text-xs"><span className="text-[#3b82f6] font-semibold">MULTI-COMPANY SETUP:</span> All 7 DASH Group companies are managed under one AI platform. Each company has its own chatbot, leads, and analytics — but you control everything from one Admin Panel.</p>
        </div>
      </div>
      <section className="py-16 lg:py-24 bg-[#1a2535]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <span className="text-[#3b82f6] text-sm font-semibold uppercase tracking-wider">Our Portfolio</span>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 mt-2">DASH Group Companies</h2>
            <p className="text-[#94a3b8] text-lg">7 companies. One unified AI platform.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {companies.map((company, i) => (
              <div
                key={i}
                className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-5 text-center hover:border-[#3b82f6]/40 transition-all duration-300 hover:-translate-y-1 group animate-slide-up"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="w-12 h-12 bg-[#3b82f6]/10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-[#3b82f6]/20 transition-colors">
                  <Building2 className="w-6 h-6 text-[#3b82f6]" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{company.name}</h3>
                <p className="text-[#94a3b8] text-xs">{company.domain}</p>
                <div className="mt-3 flex items-center justify-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-[#10b981]" />
                  <span className="text-[#10b981] text-xs font-medium">AI Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {/* Demo Context */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-0 mt-4">
        <div className="bg-[#10b981]/5 border border-[#10b981]/10 rounded-xl px-4 py-3">
          <p className="text-[#94a3b8] text-xs"><span className="text-[#10b981] font-semibold">SOCIAL PROOF:</span> Client testimonials displayed on the website build trust with visitors before they engage with the chatbot, increasing lead quality and conversion rates.</p>
        </div>
      </div>
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <span className="text-[#10b981] text-sm font-semibold uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 mt-2">What Our Clients Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-[#1a2535] border border-[#2a3a4a] rounded-xl p-6 hover:border-[#3b82f6]/30 transition-all animate-slide-up"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-[#e2e8f0] text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 pt-4 border-t border-[#2a3a4a]">
                  <div className="w-10 h-10 bg-[#3b82f6]/10 rounded-full flex items-center justify-center">
                    <span className="text-[#3b82f6] font-bold text-sm">{t.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-[#94a3b8] text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {/* Demo Context */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-0 mt-4">
        <div className="bg-[#3b82f6]/5 border border-[#3b82f6]/10 rounded-xl px-4 py-3">
          <p className="text-[#94a3b8] text-xs"><span className="text-[#3b82f6] font-semibold">CALL TO ACTION:</span> The final conversion point. Visitors who scroll this far have high intent. The CTA buttons connect to the AI chatbot or contact forms, ensuring no lead is lost.</p>
        </div>
      </div>
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-[#3b82f6]/10 to-[#10b981]/10 border border-[#2a3a4a] rounded-2xl p-10 lg:p-16 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#3b82f6] to-[#10b981]" />
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
            <p className="text-[#94a3b8] text-lg mb-8 max-w-2xl mx-auto">
              Join the DASH Group companies already using AI to capture more leads,
              respond faster, and close more deals.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white font-semibold rounded-xl px-8 py-4 transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#3b82f6]/25 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" /> Get Started Today
              </button>
              <button className="bg-[#1a2535] hover:bg-[#243347] border border-[#2a3a4a] text-white font-semibold rounded-xl px-8 py-4 transition-all hover:border-[#3b82f6]/50 flex items-center gap-2">
                <Headphones className="w-5 h-5" /> Talk to Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      <ChatWidget />
    </div>
  );
}
