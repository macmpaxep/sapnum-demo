import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { homePath, languages } from "@/lib/lang";

const title = "SAPNUM: компаниялардың тауарлары мен қызметтерінің каталогы";
const description = "Компаниялар тауарлары мен қызметтерін көрсетеді, тапсырыс берушілер оларды іздеп, тікелей хабарласады. Бір жылдық орналастыру мен академия: 15 000 ₸.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/kk", languages: languages(homePath) },
  openGraph: { title, description, type: "website", locale: "kk_KZ", url: "/kk", siteName: "SAPNUM", images: ["/og.png"] },
};

export default function Page() {
  return <HomePage lang="kk" />;
}
