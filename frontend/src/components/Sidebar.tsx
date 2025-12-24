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