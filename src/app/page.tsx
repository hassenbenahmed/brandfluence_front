"use client";
import { motion } from "framer-motion";
import HomeNavbar from "./_components/HomeNavbar";
import HomeHero from "./_components/HomeHero";
import HomeService from "./_components/HomeService";
import HomeFeature from "./_components/HomeFeature";
import HomeTestimonials from "./_components/HomeTestimonials";
import HomeTopCompanies from "./_components/HomeTopCompanies";
import HomeCarousel from "./_components/HomeCarousel";
import HomeStatistics from "./_components/HomeStatistics";
import HomeCTA from "./_components/HomeCTA";
import HomeFooter from "./_components/HomeFooter";

// Different animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0 },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0 },
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const slideDown = {
  hidden: { opacity: 0, y: -60 },
  visible: { opacity: 1, y: 0 },
};

const viewportConfig = {
  once: false,
  amount: 0.2,
  margin: "0px 0px -100px 0px",
};

export default function Home() {
  return (
    <main className="min-h-screen pageBackgroundColor">
      <HomeNavbar />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        transition={{ duration: 0.8, ease: "easeOut" }}
        variants={fadeIn}
      >
        <HomeHero />
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        transition={{ duration: 0.6, ease: "easeOut" }}
        variants={fadeInLeft}
      >
        <HomeService />
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        transition={{ duration: 0.6, ease: "easeOut" }}
        variants={fadeInRight}
      >
        <HomeFeature />
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        transition={{ duration: 0.7, ease: "easeOut" }}
        variants={scaleUp}
      >
        <HomeTestimonials />
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        transition={{ duration: 0.6, ease: "easeOut" }}
        variants={fadeInUp}
      >
        <HomeTopCompanies />
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        transition={{ duration: 0.7, ease: "easeOut" }}
        variants={slideDown}
      >
        <HomeCarousel />
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        variants={scaleUp}
      >
        <HomeStatistics />
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        transition={{ duration: 0.6, ease: "easeOut" }}
        variants={fadeInLeft}
      >
        <HomeCTA />
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        transition={{ duration: 0.5, ease: "easeOut" }}
        variants={fadeIn}
      >
        <HomeFooter />
      </motion.div>
    </main>
  );
}
