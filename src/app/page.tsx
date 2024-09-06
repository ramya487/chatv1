"use client";

import { instance as AuthClient } from "@/axios/auth";
import { useLayoutEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const checkAuth = async () => {
    let msg;
    try {
      const response = await AuthClient.get("/"); // note: cookies will be received on the backend only when sent from client component
      msg = true;
    } catch (error: any) {
      msg = false;
    }
    if (msg) router.replace("/chats");
    else router.replace("/login");
  };

  useLayoutEffect(() => {
    checkAuth();
  }, []);

  return <main>Home</main>;
}
