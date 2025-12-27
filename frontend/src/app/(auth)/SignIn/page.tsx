"use client";

import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pointer } from "@/components/magicui/pointer";
import { TextAnimate } from "@/components/magicui/text-animate";
import { useEffect, useMemo, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store/zustand";
import Loader from "@/components/Loader";
import Link from "next/link";

export default function SignInPage() {
  const router = useRouter();
  const { signIn, isLoggingIn, uid, authUser } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Check if user is already authenticated on mount
  useEffect(() => {
    const checkExistingAuth = () => {
      try {
        const token = localStorage.getItem("jwt_token");
        const storedUid = localStorage.getItem("user_uid");

        if (token && storedUid) {
          console.log(
            "User already authenticated, redirecting to:",
            `/${storedUid}/chat`
          );
          router.replace(`/${storedUid}/chat`);
          return;
        }
      } catch (error) {
        console.error("Error checking existing auth:", error);
        // Clear potentially corrupted data
        localStorage.removeItem("jwt_token");
        localStorage.removeItem("user_uid");
      } finally {
        setIsCheckingAuth(false);
      }
    };

    checkExistingAuth();
  }, [router]);

  // Handle successful auth after sign in
  useEffect(() => {
    if (authUser && uid) {
      console.log("Sign in successful, redirecting to:", `/${uid}/chat`);
      router.replace(`/${uid}/chat`);
    }
  }, [authUser, uid, router]);

  const animatedTitle = useMemo(
    () => (
      <TextAnimate
        as="span"
        by="word"
        animation="fadeIn"
        duration={1}
        className="text-primary"
      >
        Welcome Back
      </TextAnimate>
    ),
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
