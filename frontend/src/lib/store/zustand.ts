import { create } from "zustand";
import { axiosInstance } from "../axios";
import { toast } from "react-toastify";

type ProgressData = {
  emotionalRegulation: number;
  selfAwareness: number;
  copingSkills: number;
  goalAchievement: number;
  overallWellbeing: number;
  assessment: string;
};

type StoreState = {
  uid: string;
  setUid: (uid: string) => void;

  loading: boolean;
  authUser: any;
  isSigningUp: boolean;
  isLoggingIn: boolean;
  isCheckingAuth: boolean;

  aiLoading: boolean;
  aiError: string | null;
  userInput: string | null;
  aiResponse: string | null;

  progressData: ProgressData | null;

  hasShownQuotaToast: boolean;
  setHasShownQuotaToast: (v: boolean) => void;

  useBrowserTTS: boolean;
  setUseBrowserTTS: (v: boolean) => void;