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