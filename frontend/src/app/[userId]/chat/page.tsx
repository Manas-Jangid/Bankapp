  "use client";

  import { useParams, useRouter } from "next/navigation";
  import Sidebar from "@/components/Sidebar";
  import { useEffect } from "react";
  import { useStore } from "@/lib/store/zustand";
  import ChatPage from "@/components/ChatPage";
  import { Pointer } from "@/components/magicui/pointer";
  import { ToastContainer } from "react-toastify";

  function Page() {
    const { userId } = useParams();
    const checkAuth = useStore((state: any) => state.checkAuth);
    const isCheckingAuth = useStore((state: any) => state.isCheckingAuth);
    const authUser = useStore((state: any) => state.authUser);
    const router = useRouter();
