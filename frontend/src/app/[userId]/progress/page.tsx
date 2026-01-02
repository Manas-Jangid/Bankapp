"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store/zustand";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TextAnimate } from "@/components/magicui/text-animate";
import { Pointer } from "@/components/magicui/pointer";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Sidebar from "@/components/Sidebar";
import { ToastContainer } from "react-toastify";

const Page = () => {
  const { getProgressData, progressData } = useStore();

  useEffect(() => {
    getProgressData();
  }, [getProgressData]);

  const scores = progressData
    ? [
        {
          label: "Emotional Regulation",
          value: progressData.emotionalRegulation,
        },
        { label: "Self-Awareness", value: progressData.selfAwareness },
        { label: "Coping Skills", value: progressData.copingSkills },
        { label: "Goal Achievement", value: progressData.goalAchievement },
        { label: "Overall Wellbeing", value: progressData.overallWellbeing },
      ]
    : [];

  return (
    <div className="relative min-h-screen bg-background text-text overflow-hidden">
      <Pointer className="fill-accent" />
      <ToastContainer />
      <Sidebar />

      <main className="px-4 sm:px-6 md:px-8 pt-6 pb-12">
        <Card className="max-w-4xl mx-auto w-full shadow-xl border-none bg-muted/60 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl text-primary font-bold text-center">
              <TextAnimate by="word" animation="fadeIn" duration={0.6}>
                Mentalist Progress Tracker
              </TextAnimate>
            </CardTitle>
          </CardHeader>

          <CardContent>
            {!progressData ? (
              <p className="text-center text-muted-foreground">
                Loading progress...
              </p>
            ) : (
              <Tabs defaultValue="table" className="w-full">
                <TabsList className="grid grid-cols-2 w-full mb-6 text-sm sm:text-base">
                  <TabsTrigger value="table">Evaluation Table</TabsTrigger>
                  <TabsTrigger value="chart">Visual Chart</TabsTrigger>
                </TabsList>

                <TabsContent value="table">
                  <div className="overflow-x-auto">