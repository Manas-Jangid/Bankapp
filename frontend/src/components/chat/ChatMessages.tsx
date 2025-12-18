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