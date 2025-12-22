/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { ArrowRightIcon } from "lucide-react";
import { Pointer } from "./magicui/pointer";
import { ScrollProgress } from "./magicui/scroll-progress";
import { TextAnimate } from "./magicui/text-animate";
import { motion } from "framer-motion";
import { VelocityScroll } from "./magicui/scroll-based-velocity";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Loader from "./Loader";
import { useState } from "react";

function Hero() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleClick = () => {
    setLoading(true);
    router.push("/SignUp");
  };

  if (loading) return <Loader />;

  return (
    <div className="relative overflow-hidden bg-background">
      {/* Scroll Progress */}
      <ScrollProgress className="fixed top-0 left-0 w-full h-[5px] bg-gradient-to-r from-primary via-accent to-secondary transition-all duration-300" />

      {/* Animated Pointer */}
      <Pointer>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-8 h-8 rounded-full"
          style={{
            backgroundColor: "var(--accent)",
            boxShadow: "0 0 10px var(--accent)",
          }}
        />
      </Pointer>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center relative px-4 sm:px-6 lg:px-8">
        <div className="text-center relative z-10 w-full max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            {/* Animated Title */}
            <TextAnimate
              by="text"
              animation="scaleUp"
              duration={3}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-primary"
            >
              Mentalist
            </TextAnimate>

            {/* Animated Subtitle */}
            <TextAnimate
              by="word"
              animation="slideUp"
              duration={1}
              className="mt-4 sm:mt-6 text-xl sm:text-2xl md:text-3xl font-semibold text-secondary-foreground max-w-4xl mx-auto"
            >
              Your AI Companion for a Healthier Mind.
            </TextAnimate>

            {/* CTA Button */}
            <div className="flex items-center justify-center mt-8 sm:mt-12">
              <Button
                variant="default"
                onClick={handleClick}
                className="group relative rounded-full px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-medium bg-[var(--primary)] text-[var(--primary-foreground)] shadow-md transition-all duration-300 hover:bg-[var(--primary-dark)] hover:shadow-lg hover:text-[var(--secondary-foreground)]"
              >
                <div className="inline-flex items-center">
                  <span>✨ Try Mentalist</span>
                  <ArrowRightIcon className="ml-2 size-5 transition-transform duration-300 ease-in-out group-hover:translate-x-1" />
                </div>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <motion.section
        className="bg-background min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 lg:px-12 text-center"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl w-full">
          <TextAnimate
            as="h2"
            by="text"
            animation="fadeIn"
            duration={1.2}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary"
          >
            About Mentalist
          </TextAnimate>

          <TextAnimate
            as="p"
            by="word"
            animation="slideUp"
            duration={1.5}
            delay={0.3}
            className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl lg:text-2xl text-secondary-foreground leading-relaxed max-w-3xl mx-auto"
          >
            At Mentalist, we believe that mental wellness should be accessible,
            personalized, and private. Our AI-powered therapist supports your
            journey to a healthier mind with intelligent conversations, guided
            reflections, and progress tracking. Your path to mental wellness
            starts here. 💙