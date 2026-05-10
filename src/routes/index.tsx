import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Features } from "@/components/site/Features";
import { Contact } from "@/components/site/Contact";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Nova Dania – Influencer marketing med fuld gennemsigtighed" },
      {
        name: "description",
        content:
          "Nova Dania arbejder for jer – ikke for influencerne. Bedre samarbejder, bedre vilkår og fuld gennemsigtighed.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="bg-[#020817]">
      <Hero />
      <Services />
      <Features />
      <Contact />
    </main>
  );
}
