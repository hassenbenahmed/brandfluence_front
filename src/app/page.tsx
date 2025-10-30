"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import HomeNavbar from "./_components/HomeNavbar";
import HomeHero from "./_components/HomeHero";
import HomeService from "./_components/HomeService";
import HomeFeature from "./_components/HomeFeature";
import HomeTestimonials from "./_components/HomeTestimonials";
import HomeTopCompanies from "./_components/HomeTopCompanies";

export default function Home() {
  return (
    <main className="min-h-screen pageBackgroundColor">
      <HomeNavbar />
      <HomeHero />
      <HomeService />
      <HomeFeature />
      <HomeTestimonials />
      <HomeTopCompanies />

      {/* Top Companies Section */}

      {/* Image Carousel Section */}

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
