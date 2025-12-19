"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useStore } from "@/lib/store/zustand";
import AILoader from "@/components/AILoader";

const ChatMessages = () => {
  const userInput = useStore((state: any) => state.userInput);
  const aiResponse = useStore((state: any) => state.aiResponse);
  const aiLoading = useStore((state: any) => state.aiLoading);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (scrollEl) {
      scrollEl.scrollTo({ top: scrollEl.scrollHeight, behavior: "smooth" });
    }
  }, [userInput, aiResponse, aiLoading]);

  const messages = [
    ...(userInput ? [{ sender: "user", text: userInput }] : []),
    ...(aiResponse ? [{ sender: "ai", text: aiResponse }] : []),
  ];

  const noMessages = messages.length === 0 && !aiLoading;

  return (
    <div
      ref={scrollRef}
      className="flex flex-col gap-3 sm:gap-4 md:gap-6 w-full 
                 px-3 py-4 
                 sm:px-4 sm:py-6 
                 md:px-6 md:py-8 
                 lg:px-8 lg:py-10 
                 xl:px-10 xl:py-12
                 transition-all duration-300 
                 max-h-[calc(100vh-200px)] 
                 overflow-y-auto 
                 scrollbar-thin scrollbar-thumb-muted scrollbar-track-background"
    >
      {noMessages && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full flex justify-center items-center min-h-[200px] sm:min-h-[250px] md:min-h-[300px]"
        >
          <div className="text-center max-w-md mx-auto px-4">
            <p
              className="text-muted-foreground 
                         text-sm sm:text-base md:text-lg lg:text-xl 
                         font-medium leading-relaxed"
            >
              Start by telling me how you're feeling today 😊
            </p>
            <p
              className="text-muted-foreground/70 
                         text-xs sm:text-sm md:text-base 
                         mt-2 sm:mt-3"
            >
              I'm here to listen and help
            </p>
          </div>
        </motion.div>