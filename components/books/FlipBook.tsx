"use client";

import dynamic from "next/dynamic";
import React, { forwardRef } from "react";
import PageOne from "./pages/PageOne";
import PageTwo from "./pages/PageTwo";
import PageThree from "./pages/PageThree";
import PageFour from "./pages/PageFour";
import PageFive from "./pages/PageFive";
import PageSix from "./pages/PageSix";

// Cargar solo en cliente (evita problemas con SSR/hydration)
const HTMLFlipBook = dynamic(
  async () => (await import("react-pageflip")).default as any,
  {
    ssr: false,
  }
) as any;

type PageProps = {
  children: React.ReactNode;
  noPadding?: boolean;
};

// IMPORTANTE: PageFlip necesita que cada página sea un componente con ref
const Page = forwardRef<HTMLDivElement, PageProps>(function Page(
  { children },
  ref
) {
  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden">
      {/* Fondo (capa 1) */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: "url('/textures/paper.jpg')" }}
      />

      {/* Contenido (capa 2) */}
      <div className="relative z-10 h-full w-full p-6">{children}</div>
    </div>
  );
});

export default function FlipBook() {
  
  return (
    <HTMLFlipBook
      width={900}
      height={600}
      size="stretch"
      minWidth={600}
      maxWidth={1400}
      minHeight={400}
      maxHeight={900}
      maxShadowOpacity={0.25}
      showCover={true}
      mobileScrollSupport={true}
    
    >
      <Page noPadding>
        <div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: "url('/covers/cover.jpg')" }}
        />
      </Page>

      <Page>
        <PageOne />
      </Page>

      <Page>
        <PageTwo />
      </Page>

      <Page>
        <PageThree />
      </Page>

      <Page>
        <PageFour/>
      </Page>

        <Page>
          <PageFive/>
        </Page>

      <Page>
        <PageSix/>
      </Page>

      <Page>
        <div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: "url('/covers/anti-cover.jpg')" }}
        />
      </Page>
    </HTMLFlipBook>
  );
}
