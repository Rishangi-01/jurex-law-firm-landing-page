import { Suspense } from "react";
import { connection } from "next/server";

import FooterClient from "@/components/FooterClient";
import { footerContent } from "@/data";

async function CurrentYearFooter() {
  await connection();
  return <FooterClient currentYear={new Date().getFullYear()} />;
}

export default function Footer() {
  return (
    <Suspense
      fallback={<FooterClient currentYear={footerContent.copyrightYear} />}
    >
      <CurrentYearFooter />
    </Suspense>
  );
}
