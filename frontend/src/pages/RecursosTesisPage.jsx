import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, GraduationCap } from 'lucide-react';
import {
  tesisData,
  loadTesisPageData,
  UMSA_CYBER_TESIS_URL,
} from '../services/recursosTesisData';
import TesisHeroSection from '../components/organisms/resources/TesisHeroSection';
import TesisSearchBar from '../components/organisms/resources/TesisSearchBar';
import TesisThesisList from '../components/organisms/resources/TesisThesisList';
import TesisDetailModal from '../components/organisms/resources/TesisDetailModal';

export default function RecursosTesisPage() {
  const [data, setData] = useState(tesisData);
  const [selectedTesis, setSelectedTesis] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let isMounted = true;
    loadTesisPageData().then((res) => {
      if (isMounted && res) {
        setData(res);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredTheses = useMemo(() => {
    const list = data.investigaciones || [];
    const searchLower = searchQuery.trim().toLowerCase();
    return list
      .filter((item) => {
        if (!searchLower) return true;
        return (
          (item.titulo || '').toLowerCase().includes(searchLower) ||
          (item.autor || '').toLowerCase().includes(searchLower) ||
          (item.tutor || '').toLowerCase().includes(searchLower) ||
          (item.palabrasClave || []).some((kw) => kw.toLowerCase().includes(searchLower))
        );
      })
      .sort((a, b) => b.anoDefensa - a.anoDefensa);
  }, [searchQuery, data.investigaciones]);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900 selection:bg-[#ea580c] selection:text-white">
      <TesisHeroSection hero={data.hero} />

      <main className="max-w-[1400px] mx-auto px-6 py-12 relative z-20">
        <TesisSearchBar
          activeTab="general"
          placeholder={data.texts?.placeholder}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <TesisThesisList theses={filteredTheses} onSelectTesis={setSelectedTesis} />

        {/* Botón para buscar más tesis en Cyber-Tesis UMSA */}
        <div className="mt-12 rounded-[2.5rem] border border-slate-200 bg-white p-8 text-center shadow-lg md:p-10">
          <div className="mx-auto flex max-w-2xl flex-col items-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#001d3d] text-white shadow-md">
              <GraduationCap size={28} aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tighter text-[#001d3d] md:text-3xl">
              {data.texts?.moreTitle || '¿Buscas más tesis?'}
            </h3>
            <p className="mt-3 text-sm font-medium italic leading-relaxed text-slate-500 md:text-base">
              {data.texts?.moreDesc || 'Consulta el repositorio completo de Cyber-Tesis y trabajos de grado en el portal oficial de la Carrera de Estadística UMSA.'}
            </p>
            <a
              href={/^(https?:\/\/|\/|mailto:)/i.test(data.texts?.moreUrl || '') ? data.texts.moreUrl : UMSA_CYBER_TESIS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-[#ea580c] px-8 py-4 text-xs font-black uppercase tracking-widest text-white shadow-xl transition-colors hover:bg-[#001d3d] sm:text-sm"
            >
              <span>{data.texts?.moreButton || 'Ver más tesis en Cyber-Tesis UMSA'}</span>
              <ExternalLink size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </main>

      <TesisDetailModal selectedTesis={selectedTesis} onClose={() => setSelectedTesis(null)} />
    </div>
  );
}
