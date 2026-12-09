"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export function ContactFormWrapper() {
  const searchParams = useSearchParams();
  const product = searchParams.get("product") ?? "";
  const topic = searchParams.get("topic") ?? "";
  const industry = searchParams.get("industry") ?? "";

  return (
    <EnquiryForm
      defaultProduct={product}
      defaultTopic={topic}
      defaultIndustry={industry}
    />
  );
}
