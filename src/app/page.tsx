import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  Users,
  TrendingUp,
  Zap,
  Award,
  BarChart3,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import HomeNavbar from "./_components/HomeNavbar";

export default function Home() {
  return (
    <main className="min-h-screen pageBackgroundColor">
      {/* Navigation */}
      <HomeNavbar />
      {/* Hero Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-4 py-2 mb-8">
            <Sparkles className="text-green-400" size={16} />
            <span className="text-green-400 text-sm font-medium">
              Welcome to Creator Hub
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance">
            Connect Influencers with{" "}
            <span className="text-green-400">Brands</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto text-balance">
            The ultimate platform for influencers to showcase their talent and
            for brands to find the perfect partnerships. Grow your influence,
            monetize your content, and scale your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth">
              <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white gap-2"
              >
                Start as Influencer <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/auth">
              <Button
                size="lg"
                className="border-green-600 text-green-400 hover:bg-slate-700 bg-transparent border"
              >
                Start as Brand
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            Our Services
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* For Influencers */}
            <div className="bg-gradient-to-br from-green-900/20 to-green-800/10 rounded-lg p-8 border border-green-500/30 hover:border-green-500/60 transition-colors">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                For Influencers
              </h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-green-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-slate-300">
                    Showcase your portfolio and reach
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-green-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-slate-300">
                    Connect with brands seeking partnerships
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-green-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-slate-300">
                    Manage collaborations and campaigns
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-green-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-slate-300">
                    Track performance and analytics
                  </span>
                </li>
              </ul>
              <Link href="/auth">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Join as Influencer
                </Button>
              </Link>
            </div>

            {/* For Companies */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-700/50 rounded-lg p-8 border border-slate-600 hover:border-slate-500 transition-colors">
              <div className="w-12 h-12 bg-slate-600 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="text-green-400" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">For Brands</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-green-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-slate-300">
                    Find influencers that match your brand
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-green-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-slate-300">
                    Manage multiple campaigns easily
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-green-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-slate-300">
                    Access detailed analytics and ROI tracking
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-green-400 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-slate-300">
                    Streamline collaboration workflows
                  </span>
                </li>
              </ul>
              <Link href="/auth">
                <Button className="w-full bg-slate-600 hover:bg-slate-500 text-white">
                  Join as Brand
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 border-t border-slate-700">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            Why Choose Creator Hub?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 hover:border-green-500/30 transition-colors">
              <div className="w-16 h-16 bg-green-600/20 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-green-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Fast & Easy</h3>
              <p className="text-slate-400">
                Get started in minutes with our intuitive platform
              </p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 hover:border-green-500/30 transition-colors">
              <div className="w-16 h-16 bg-green-600/20 rounded-lg flex items-center justify-center mb-4">
                <Award className="text-green-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Verified Profiles
              </h3>
              <p className="text-slate-400">
                All influencers are verified for authenticity
              </p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 hover:border-green-500/30 transition-colors">
              <div className="w-16 h-16 bg-green-600/20 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="text-green-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Real Analytics
              </h3>
              <p className="text-slate-400">
                Track performance with detailed insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 border-t border-slate-700">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            What Our Users Say
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "Fashion Influencer",
                content:
                  "Creator Hub helped me connect with amazing brands and grow my collaborations. The platform is so easy to use!",
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
              },
              {
                name: "Alex Rodriguez",
                role: "Beauty Creator",
                content:
                  "The analytics dashboard is incredible. I can track every collaboration and see exactly what's working.",
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
              },
              {
                name: "Emma Thompson",
                role: "Brand Manager",
                content:
                  "Finding the right influencers used to take weeks. Now I can discover perfect matches in minutes.",
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-slate-800/50 border border-slate-700 rounded-lg p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-green-400">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-slate-300 mb-4">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full border border-green-500/30"
                  />
                  <div>
                    <p className="text-white font-semibold">
                      {testimonial.name}
                    </p>
                    <p className="text-slate-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Companies Section */}
      <section className="py-20 px-4 border-t border-slate-700">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            Trusted by Leading Brands
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
            {[
              { name: "Nike", logo: "🏃" },
              { name: "Adidas", logo: "⚽" },
              { name: "Puma", logo: "🐆" },
              { name: "Gucci", logo: "👜" },
              { name: "Zara", logo: "👗" },
              { name: "H&M", logo: "🛍️" },
              { name: "Sephora", logo: "💄" },
              { name: "Starbucks", logo: "☕" },
            ].map((company, idx) => (
              <div
                key={idx}
                className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 w-full flex flex-col items-center justify-center hover:border-green-500/30 transition-colors"
              >
                <div className="text-4xl mb-2">{company.logo}</div>
                <p className="text-slate-300 font-semibold text-center">
                  {company.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Carousel Section */}
      <section className="py-20 px-4 border-t border-slate-700">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            Platform Showcase
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Influencer Dashboard",
                description:
                  "Manage your profile, collaborations, and analytics in one place",
                image: "/influencer-dashboard-interface.jpg",
              },
              {
                title: "Brand Discovery",
                description:
                  "Find the perfect influencers that match your brand values",
                image: "/brand-discovery-search-interface.jpg",
              },
              {
                title: "Campaign Management",
                description:
                  "Track campaigns, monitor performance, and measure ROI",
                image: "/campaign-analytics-dashboard.png",
              },
            ].map((item, idx) => (
              <div key={idx} className="group">
                <div className="relative overflow-hidden rounded-lg mb-4 border border-slate-700 hover:border-green-500/30 transition-colors">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 px-4 border-t border-slate-700">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            By The Numbers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "50K+", label: "Active Influencers" },
              { number: "10K+", label: "Brands Partnered" },
              { number: "$100M+", label: "Collaborations Value" },
              { number: "95%", label: "Success Rate" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-green-400 mb-2">
                  {stat.number}
                </div>
                <p className="text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 border-t border-slate-700">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-green-600/20 to-green-500/10 border border-green-500/30 rounded-lg p-12">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join thousands of influencers and brands already using Creator Hub
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth">
              <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                Create Account
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-green-600 text-green-400 hover:bg-slate-700 bg-transparent"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 text-slate-400 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-4">Creator Hub</h4>
              <p className="text-sm">
                Connecting influencers with brands worldwide
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">For Influencers</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Sign Up
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">For Brands</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Sign Up
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Find Influencers
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-sm">
            <p>&copy; 2025 Creator Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
