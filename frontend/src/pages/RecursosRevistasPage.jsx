import React, { useEffect, useState } from 'react';
import { revistasData, loadRevistasPageData } from '../services/recursosRevistasData';
import RevistasHeroSection from '../components/organisms/resources/RevistasHeroSection';
import RevistasPublicationsGrid from '../components/organisms/resources/RevistasPublicationsGrid';
import RevistasIetaLinkSection from '../components/organisms/resources/RevistasIetaLinkSection';

export default function RecursosRevistasPage() {
  const [data, setData] = useState(revistasData);

  useEffect(() => {
    let isMounted = true;
    loadRevistasPageData().then((res) => {
      if (isMounted && res) {
        setData(res);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900 selection:bg-[#ea580c] selection:text-white">
      <RevistasHeroSection hero={data.hero} />

      <main className="max-w-[1400px] mx-auto px-6 py-16">
        <RevistasPublicationsGrid publications={data.publicaciones || []} />
      </main>

      <RevistasIetaLinkSection section={data.ieta ?? revistasData.ieta} />
    </div>
  );
}
