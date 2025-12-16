"use client";

import { Keyboard, Mic, SendHorizonal } from "lucide-react";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store/zustand";
import { toast } from "react-toastify";

const ChatInput = () => {
  const [showTextarea, setShowTextarea] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const sendMessageToAI = useStore((state: any) => state.sendMessageToAI);

  const handleSubmit = async () => {
    const trimmed = userInput.trim();
    if (!trimmed) {
      toast.warning("Please type a message before sending.", {
        autoClose: 1500,
        pauseOnHover: false,
      });
      return;
    }

    try {
      await sendMessageToAI({ message: trimmed });
      setUserInput("");
    } catch (err) {
      toast.error("Failed to send message.");
      console.error(err);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };