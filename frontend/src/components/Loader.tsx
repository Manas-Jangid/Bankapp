"use client";
import { motion } from "framer-motion";

function Loader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-primary">
      <motion.div
        className="loading loading-spinner loading-xl"
        animate={{ rotate: 360 }}
        transition={{