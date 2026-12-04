import React from 'react';
import { ChevronRight, GraduationCap, User, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TesisThesisList({ theses, onSelectTesis }) {
  if (!theses || theses.length === 0) {
    return (
      <div className="rounded-[3rem] border-2 border-dashed border-slate-200 bg-white py-20 px-8 text-center shadow-sm">
        <GraduationCap size={48} className="mx-auto mb-4 text-slate-300" aria-hidden="true" />
        <h3 className="text-2xl font-black uppercase tracking-tighter text-[#001d3d]">
          No se encontraron trabajos de grado
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm font-medium italic text-slate-500">
          No hay coincidencias en los registros actuales del portal. Puedes explorar el repositorio completo en Cyber-Tesis UMSA más abajo.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full">
      {theses.map((tesis) => (
        <motion.div
          layout
          key={`${tesis.id}-${tesis.materia}`}
          onClick={() => onSelectTesis(tesis)}
          className="bg-white border border-slate-200 rounded-[3rem] p-8 flex flex-col md:flex-row group hover:shadow-[0_15px_40px_-10px_rgba(234,88,12,0.15)] hover:border-[#ea580c] transition-all cursor-pointer relative overflow-hidden"
        >
          <div className="md:w-44 bg-slate-50 rounded-3xl flex flex-col items-center justify-center shrink-0 mb-6 md:mb-0 md:mr-10 border border-slate-100 shadow-inner relative overflow-hidden h-[240px] md:h-auto">
            {tesis.portada ? (
              <img 
                src={tesis.portada} 
                alt={tesis.titulo} 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-8 w-full h-full group-hover:bg-[#001d3d] transition-colors duration-500">
                <GraduationCap size={48} className="text-slate-300 mb-4 group-hover:text-[#ea580c] transition-colors" />
              </div>
            )}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
              <span className="bg-white/90 backdrop-blur-sm border border-slate-200 text-[#001d3d] px-4 py-2 rounded-xl text-sm font-black uppercase shadow-sm whitespace-nowrap">
                {tesis.anoDefensa}
              </span>
            </div>
          </div>
          <div className="flex-1 flex flex-col">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-2">
                {Array.isArray(tesis.materia) ? (
                  tesis.materia.map((mat) => (
                    <span key={mat} className="bg-[#ea580c]/10 text-[#ea580c] px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-orange-200">
                      {mat}
                    </span>
                  ))
                ) : (
                  <span className="bg-[#ea580c]/10 text-[#ea580c] px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-orange-200">
                    {tesis.materia}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{tesis.modalidad}</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-[#001d3d] uppercase tracking-tighter leading-tight mb-6 group-hover:text-[#ea580c] transition-colors">
              {tesis.titulo}
            </h3>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <User size={20} className="text-[#ea580c] shrink-0" />
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase">Investigador</p>
                  <p className="text-sm font-bold text-slate-700">{tesis.autor}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <Users size={20} className="text-[#001d3d] shrink-0" />
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase">Tutor</p>
                  <p className="text-sm font-bold text-slate-700">{tesis.tutor}</p>
                </div>
              </div>
            </div>
            <div className="mt-auto pt-6 border-t border-slate-100 flex justify-between items-center">
              <div className="flex flex-wrap gap-2">
                {tesis.palabrasClave.slice(0, 3).map((keyword) => (
                  <span key={keyword} className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
                    #{keyword}
                  </span>
                ))}
              </div>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#ea580c] flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-xl group-hover:bg-[#ea580c] group-hover:text-white transition-all">
                Ver Resumen <ChevronRight size={16} />
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
