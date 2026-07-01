import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Background } from "@/components/qamar/Background";
import { Loader } from "@/components/qamar/Loader";
import { Cursor } from "@/components/qamar/Cursor";
import { Navbar } from "@/components/qamar/Navbar";
import { Hero } from "@/components/qamar/Hero";
import {
  About,
  Education,
  Favorites,
  Gallery,
  Contact,
  Footer,
} from "@/components/qamar/Sections";
import { MusicPlayer } from "@/components/qamar/MusicPlayer";
import { BackToTop } from "@/components/qamar/BackToTop";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Qamar — A Little Corner of the Internet" },
      {
        name: "description",
        content:
          "A handcrafted, cinematic personal website made just for Qamar.",
      },
      { property: "og:title", content: "Qamar" },
      {
        property: "og:description",
        content:
          "A handcrafted, cinematic personal website made just for Qamar.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <Background />
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <Cursor />
      <Navbar />
      <main className="relative">
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Education />
        <Divider />
        <Gallery />
        <Divider />
        <Favorites />
        <Divider />
        <Contact />
      </main>
      <Footer />
      <MusicPlayer />
      <BackToTop />
    </>
  );
}

function Divider() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}
