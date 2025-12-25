"use client";

import { Moon, PanelLeft, Sun, Volume2, VolumeX } from "lucide-react";
import { Button } from "./ui/button";
import { TextAnimate } from "./magicui/text-animate";
import { Switch } from "./ui/switch";
import clsx from "clsx";
import { useState, useEffect, useMemo } from "react";
import { useTheme } from "@/hooks/useThemeProvider";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useStore } from "@/lib/store/zustand";


type MenuItem = {
  label: string;
  variant?:
  | "default"
  | "ghost"
  | "outline"
  | "link"
  | "destructive"
  | "secondary";
  action: (router: ReturnType<typeof useRouter>, uid: string | null) => void;
};

const uid = localStorage.getItem("user_uid");

const menuItems: MenuItem[] = [
  {
    label: "Progress",
    variant: "default",
    action: (router) => {
      if (uid) {
        router.replace(`/${uid}/progress`);
      }
    },
  },
  {
    label: "Chat",
    variant: "secondary",
    action: (router) => {
      if (uid) {
        router.replace(`/${uid}/chat`);
      }
    },
  },
];

// Sidebar Content Component (DRY principle)
function SidebarContent({
  uid,
  router,
  theme,
  toggleTheme,
  useBrowserTTS,
  setUseBrowserTTS,
  onItemClick,
}: {
  uid: string | null;
  router: ReturnType<typeof useRouter>;
  theme: string;
  toggleTheme: () => void;
  useBrowserTTS: boolean;
  setUseBrowserTTS: (value: boolean) => void;
  onItemClick?: () => void;
}) {
  const animatedTitle = useMemo(
    () => (
      <TextAnimate
        as="h2"
        by="word"
        animation="fadeIn"
        duration={1}
        className="text-2xl font-bold text-primary"
      >
        Dashboard
      </TextAnimate>
    ),
    []
  );

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="space-y-6">
        {animatedTitle}
        <nav className="space-y-3">
          {menuItems.map((item, index) => (
            <Button
              key={index}
              variant={item.variant}
              className="w-full justify-start"
              onClick={() => {
                item.action(router, uid);
                onItemClick?.();
              }}
            >
              {item.label}
            </Button>
          ))}
        </nav>
