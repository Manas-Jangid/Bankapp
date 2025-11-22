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

  checkAuth: () => Promise<void>;
  signUp: (data: { email: string; password: string }) => Promise<void>;
  signIn: (data: { email: string; password: string }) => Promise<void>;
  sendMessageToAI: ({ message }: { message: string }) => Promise<string | null>;
  getProgressData: () => Promise<ProgressData | null>;
};

export const useStore = create<StoreState>((set, get) => ({
  uid: "",
  setUid: (uid: string) => set({ uid }),

  loading: true,
  authUser: null,
  isSigningUp: false,
  isLoggingIn: false,
  isCheckingAuth: true,

  aiLoading: false,
  aiError: null,
  userInput: null,
  aiResponse: null,

  progressData: null,

  hasShownQuotaToast: false,
  setHasShownQuotaToast: (v) => set({ hasShownQuotaToast: v }),

  useBrowserTTS: true,
  setUseBrowserTTS: (v) => set({ useBrowserTTS: v }),

  checkAuth: async () => {
    set({ isCheckingAuth: true });
    try {
      // First check if we have token and uid in localStorage
      const token = localStorage.getItem("jwt_token");
      const storedUid = localStorage.getItem("user_uid");

      if (!token || !storedUid) {
        set({ authUser: null, uid: "", isCheckingAuth: false });
        return;
      }

      // Set uid from localStorage
      set({ uid: storedUid });

      // Verify token with backend
      const res = await axiosInstance.get("/auth/check");
      set({ authUser: res.data || null });
    } catch (error) {
      console.error("Error checking auth:", error);
      // Clear invalid tokens
      localStorage.removeItem("jwt_token");
      localStorage.removeItem("user_uid");
      set({ authUser: null, uid: "" });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signUp: async ({ email, password }) => {
    set({ isSigningUp: true });
    try {
      const res = await axiosInstance.post("/auth/signup", { email, password });

      // Store token and uid in localStorage
      if (res.data.token && res.data.customID) {
        localStorage.setItem("jwt_token", res.data.token);
        localStorage.setItem("user_uid", res.data.customID);
      }
