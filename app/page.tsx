import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { homePath, languages } from "@/lib/lang";

export const metadata: Metadata = { alternates: { canonical: "/", languages: languages(homePath) } };

export default function Page() {
  return <HomePage lang="ru" />;
}
