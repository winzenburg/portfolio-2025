import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import ResponsiveNav from "@/components/ResponsiveNav";

/** Site header and the way back to the case study list. */
export default function CaseStudyTop() {
  return (
    <>
      <ResponsiveNav currentPage="work" />
      <div className="container pt-6 md:pt-8">
        <Link
          href="/work"
          className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Work
        </Link>
      </div>
    </>
  );
}
