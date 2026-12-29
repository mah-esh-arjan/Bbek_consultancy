import type { Metadata } from "next";
import { Listing } from "@/components/listing";

export const metadata: Metadata = {
  title: "Colleges in Canada",
  description: "Colleges in Canada for students from Nepal.",
  alternates: { canonical: "/colleges/canada" },
};

export default function Page() {
  return <Listing kind="colleges" country="Canada" title="Colleges in Canada" lead="Placeholder: diploma and certificate options at Canadian colleges." />;
}
