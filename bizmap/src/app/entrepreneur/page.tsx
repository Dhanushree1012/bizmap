"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function EntrepreneurIndex() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/entrepreneur/analyze");
  }, [router]);

  return null;
}