import React, { useState, useMemo, useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ExternalLink, Library } from 'lucide-react';

import {
  AUTORES,
  LIBROS,
  ALPHABET,
  UMSA_LIBRARY_MORE_URL,
  loadBibliotecaPageData,
} from '../services/recursosBibliotecaData';

import LibraryHeroSection from '../components/organisms/resources/LibraryHeroSection';
import LibraryToggleSearch from '../components/molecules/resources/LibraryToggleSearch';
import BooksCatalogGrid from '../components/organisms/resources/BooksCatalogGrid';
import AuthorsDirectoryGrid from '../components/organisms/resources/AuthorsDirectoryGrid';
import BookDetailModal from '../components/organisms/resources/BookDetailModal';
import AuthorDetailModal from '../components/organisms/resources/AuthorDetailModal';

export default function RecursosBibliotecaPage() {
  const [activeTab, setActiveTab] = useState('libros');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');

  const [books, setBooks] = useState(LIBROS);
  const [authors, setAuthors] = useState(AUTORES);
  const [heroData, setHeroData] = useState(null);

  const [currentPageBooks, setCurrentPageBooks] = useState(1);
  const [currentPageAuthors, setCurrentPageAuthors] = useState(1);
  const itemsPerPage = 12;

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedLetter, setSelectedLetter] = useState(null);

  const [selectedBookDetail, setSelectedBookDetail] = useState(null);
  const [selectedAuthorDetail, setSelectedAuthorDetail] = useState(null);
  const exploreRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    loadBibliotecaPageData().then((data) => {
      if (!isMounted) return;
      if (data.libros) setBooks(data.libros);
      if (data.autores) setAuthors(data.autores);
      if (data.hero) setHeroData(data.hero);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Efecto de Debounce para optimizar el rendimiento de la búsqueda
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 250);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  const scrollToExplore = (tab) => {
    setActiveTab(tab);
    if (exploreRef.current) {
      const yOffset = -100;
      const y = exploreRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleSimpleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== '') {
      setSelectedCategory(null);
      setCurrentPageBooks(1);
      setCurrentPageAuthors(1);
    }
  };

  const filteredBooks = useMemo(() => {
    let result = books;
    if (debouncedSearchQuery) {
      const q = debouncedSearchQuery.toLowerCase();
      result = result.filter(
        (l) =>
          (l.titulo || '').toLowerCase().includes(q) ||
          (l.categoria || '').toLowerCase().includes(q) ||
          (l.temas || '').toLowerCase().includes(q) ||
          (l.autor || '').toLowerCase().includes(q),
      );
    }
    if (selectedCategory) {
      const cat = selectedCategory.toLowerCase();
      result = result.filter(
        (l) =>
          (l.categoria || '').toLowerCase().includes(cat) ||
          (l.temas || '').toLowerCase().includes(cat),
      );
    }
    return result;
  }, [books, debouncedSearchQuery, selectedCategory]);

  const paginatedBooks = filteredBooks.slice((currentPageBooks - 1) * itemsPerPage, currentPageBooks * itemsPerPage);
  const totalBooksPages = Math.ceil(filteredBooks.length / itemsPerPage);

  const filteredAuthors = useMemo(() => {
    let result = authors;
    if (selectedLetter) {
      result = result.filter(a => a.letra_inicial === selectedLetter);
    }
    if (debouncedSearchQuery) {
      result = result.filter(a => a.nombre_completo.toLowerCase().includes(debouncedSearchQuery.toLowerCase()));
    }
    return result.sort((a, b) => a.nombre_completo.localeCompare(b.nombre_completo));
  }, [authors, debouncedSearchQuery, selectedLetter]);

  const paginatedAuthors = filteredAuthors.slice((currentPageAuthors - 1) * itemsPerPage, currentPageAuthors * itemsPerPage);
  const totalAuthorsPages = Math.ceil(filteredAuthors.length / itemsPerPage);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900 selection:bg-[#ea580c] selection:text-white relative">

      <LibraryHeroSection scrollToExplore={scrollToExplore} hero={heroData} />

      <main ref={exploreRef} className="max-w-[1400px] mx-auto px-6 py-16 min-h-screen">

        <LibraryToggleSearch
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          handleSimpleSearch={handleSimpleSearch}
          selectedLetter={selectedLetter}
          setSelectedLetter={setSelectedLetter}
          setCurrentPageAuthors={setCurrentPageAuthors}
          autores={authors}
          alphabet={ALPHABET}
        />

        <AnimatePresence mode="wait">
          {activeTab === 'libros' ? (
            <BooksCatalogGrid 
              key="books-grid-main"
              paginatedBooks={paginatedBooks}
              filteredBooks={filteredBooks}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              searchQuery={searchQuery}
              autores={authors}
              setSelectedBookDetail={setSelectedBookDetail}
              currentPageBooks={currentPageBooks}
              setCurrentPageBooks={setCurrentPageBooks}
              totalBooksPages={totalBooksPages}
            />
          ) : (
            <AuthorsDirectoryGrid
              key="authors-grid-main"
              paginatedAuthors={paginatedAuthors}
              filteredAuthors={filteredAuthors}
              libros={books}
              setSelectedAuthorDetail={setSelectedAuthorDetail}
              currentPageAuthors={currentPageAuthors}
              setCurrentPageAuthors={setCurrentPageAuthors}
              totalAuthorsPages={totalAuthorsPages}
            />
          )}
        </AnimatePresence>

        {/* Botón para buscar más libros en el Catálogo KOHA de la Biblioteca UMSA */}
        <section className="mt-16 rounded-[2.5rem] border border-slate-200 bg-white p-8 text-center shadow-lg md:p-12">
          <div className="mx-auto flex max-w-2xl flex-col items-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#001d3d] text-white shadow-md">
              <Library size={28} aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tighter text-[#001d3d] md:text-3xl">
              ¿Buscas más libros?
            </h3>
            <p className="mt-3 text-sm font-medium italic leading-relaxed text-slate-500 md:text-base">
              Explora el catálogo completo de la Biblioteca de la Carrera de Estadística en el sistema oficial de Bibliotecas UMSA.
            </p>
            <a
              href={UMSA_LIBRARY_MORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-[#ea580c] px-8 py-4 text-xs font-black uppercase tracking-widest text-white shadow-xl transition-colors hover:bg-[#001d3d] sm:text-sm"
            >
              <span>Buscar más libros en Biblioteca UMSA</span>
              <ExternalLink size={18} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      {/* ================================================================= */}
      {/* MODALES UX */}
      {/* ================================================================= */}
      <AnimatePresence>
        {selectedBookDetail && (
          <BookDetailModal 
            key="book-modal-view"
            selectedBookDetail={selectedBookDetail} 
            setSelectedBookDetail={setSelectedBookDetail} 
          />
        )}
        {selectedAuthorDetail && (
          <AuthorDetailModal 
            key="author-modal-view"
            selectedAuthorDetail={selectedAuthorDetail} 
            setSelectedAuthorDetail={setSelectedAuthorDetail}
            libros={books}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
