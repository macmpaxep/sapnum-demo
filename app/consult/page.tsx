import ConsultPage, { consultMetadata } from "@/components/consult/ConsultPage";

export const metadata = consultMetadata("ru");

export default function Page() {
  return <ConsultPage lang="ru" />;
}
