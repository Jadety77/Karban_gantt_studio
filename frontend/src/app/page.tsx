"use client";

import { useEffect, useState } from "react";
import { KanbanBoard } from "@/components/KanbanBoard";
import LoginForm from "@/components/LoginForm";

export default function Home() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);

  const checkAuth = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/whoami", {
        credentials: "include",
      });
      setAuthenticated(res.ok);
    } catch (err) {
      setAuthenticated(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  if (authenticated === null) return <div>Checking authentication…</div>;
  if (!authenticated) return <LoginForm onLogin={checkAuth} />;

  return <KanbanBoard />;
}
