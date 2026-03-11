"use client";

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SellerIndex() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/seller/proceed");
  }, [router]);

  return null;
}