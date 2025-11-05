"use client";
 
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { AnimatedBackground } from "@/components/animated-background";
import { PageTransition } from "@/components/page-transition";


const EmployersPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <AnimatedBackground />
      <Header />
      <PageTransition>
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <motion.h1
              className="text-4xl font-bold text-foreground mb-4"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Employers
            </motion.h1>
            <motion.p
              className="text-muted-foreground text-lg"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Content coming soon. Add employer information and resources here. <span className="text-blue-500">Arshad will complete this page.</span>
            </motion.p>
            <motion.div
              className="mt-8 p-8 border border-border rounded-lg bg-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-muted-foreground">
                {" "}
                <span className="text-5xl text-red-800">
                  {" "}
                  Liverpool 1-0 Real Madrid
                </span>
              </p>
            </motion.div>
          </div>
        </div>
      </PageTransition>
      <Footer />
    </div>
  );
};

export default EmployersPage;
