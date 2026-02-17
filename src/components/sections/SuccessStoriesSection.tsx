import React, { useState } from 'react';
import { Camera, X, Rocket, Heart, Factory, Zap, Grid, ChevronRight } from 'lucide-react';

interface Partner {
  id: string;
  name: string;
  industry: string;
  image: string;
  gallery: string[];
  content?: string;
  description?: string;
  tags?: string[];
}

interface Props {
  partners?: Partner[];
}

const SuccessStoriesSection: React.FC<Props> = ({ partners }) => {
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [activeIndustry, setActiveIndustry] = useState('all');

  const industries = [
    { id: 'all', label: 'All Projects', icon: Grid },
    { id: 'Aerospace', label: 'Aerospace', icon: Rocket },
    { id: 'Medical', label: 'Medical', icon: Heart },
    { id: 'Industrial', label: 'Industrial', icon: Factory },
    { id: 'Energy', label: 'Energy', icon: Zap },
  ];

  const filteredPartners = partners && partners.length > 0
    ? (activeIndustry === 'all' 
        ? partners 
        : partners.filter(p => p.industry === activeIndustry))
    : [];

  const closeModal = () => {
    setSelectedPartner(null);
  };

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-50/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-slate-100 to-transparent rounded-full blur-3xl opacity-60"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-cyan-50 to-teal-50 border border-cyan-100 text-cyan-700 rounded-full text-sm font-semibold mb-6">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            Trusted Worldwide
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Success Stories <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-teal-600">Across Industries</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            From aerospace to medical, from industrial gases to energy sector — our cryogenic solutions power critical operations worldwide.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveIndustry(ind.id)}
                className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                  activeIndustry === ind.id
                    ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-lg shadow-cyan-500/25'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-cyan-300 hover:text-cyan-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {ind.label}
              </button>
            );
          })}
        </div>

        {filteredPartners.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredPartners.slice(0, 6).map((partner, index) => (
              <div
                key={partner.id}
                onClick={() => setSelectedPartner(partner)}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl hover:border-cyan-200 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              >
                <div className="relative h-56 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${partner.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                  
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-bold rounded-full shadow-lg">
                      <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                      {partner.industry || 'Industrial'}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold text-sm border border-white/30">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="absolute top-4 right-16 bg-black/40 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-[-10px] group-hover:translate-y-0">
                    <Camera className="w-5 h-5 text-cyan-400" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-cyan-700 transition-colors">
                    {partner.name}
                  </h3>
                  
                  {partner.tags && partner.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {partner.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="overflow-hidden transition-all duration-500 max-h-0 group-hover:max-h-24">
                    <p className="text-slate-600 text-sm leading-relaxed pt-4 border-t border-slate-100">
                      {partner.description || 'Professional cryogenic solutions partner delivering excellence in quality and reliability.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-slate-400">Click to view gallery</span>
                    <div className="w-8 h-8 bg-slate-100 group-hover:bg-cyan-500 rounded-full flex items-center justify-center transition-all duration-300">
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-500 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
            <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <p className="text-slate-500 text-lg font-medium">No case studies available</p>
            <p className="text-slate-400 text-sm mt-2">Please add Partners in WordPress admin.</p>
          </div>
        )}

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          <div className="text-center p-6 bg-gradient-to-br from-cyan-50 to-white rounded-2xl border border-cyan-100">
            <div className="text-3xl lg:text-4xl font-bold text-cyan-600 mb-1">50+</div>
            <div className="text-sm text-slate-600">Countries Served</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-white rounded-2xl border border-teal-100">
            <div className="text-3xl lg:text-4xl font-bold text-teal-600 mb-1">500+</div>
            <div className="text-sm text-slate-600">Projects Delivered</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-white rounded-2xl border border-emerald-100">
            <div className="text-3xl lg:text-4xl font-bold text-emerald-600 mb-1">98%</div>
            <div className="text-sm text-slate-600">Client Satisfaction</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-100">
            <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-1">20+</div>
            <div className="text-sm text-slate-600">Years Experience</div>
          </div>
        </div>

        <div className="text-center mt-16">
          <a
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-600 to-teal-600 text-white font-semibold rounded-xl hover:from-cyan-500 hover:to-teal-500 transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Start Your Project
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>

      {selectedPartner && (
        <div
          className="fixed inset-0 bg-slate-950/95 z-50 overflow-y-auto backdrop-blur-md animate-in fade-in duration-300 cursor-zoom-out"
          onClick={closeModal}
        >
          <div className="fixed top-0 left-0 right-0 p-6 flex justify-between items-start z-50 pointer-events-none">
            <div className="pointer-events-auto">
              <h2 className="text-3xl font-bold text-white mb-1 drop-shadow-md">{selectedPartner.name}</h2>
              <span className="inline-block px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider rounded-full">
                {selectedPartner.industry || 'Industrial'}
              </span>
            </div>

            <button
              className="text-white/80 hover:text-cyan-400 transition-colors bg-black/20 hover:bg-black/40 backdrop-blur-md p-3 rounded-full pointer-events-auto"
              onClick={closeModal}
            >
              <X className="h-8 w-8" />
            </button>
          </div>

          <div
            className="min-h-screen py-32 px-4 md:px-8 lg:px-16 container mx-auto max-w-[90rem] cursor-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-12 max-w-full mx-auto">
              {selectedPartner.content ? (
                <div
                  className="prose prose-invert prose-2xl max-w-none 
                  prose-headings:text-cyan-400 prose-headings:font-bold prose-h3:text-3xl prose-h3:mt-12 prose-h3:mb-6
                  prose-p:text-slate-300 prose-p:leading-relaxed prose-p:text-xl
                  prose-strong:text-white prose-strong:font-bold
                  prose-ul:list-disc prose-ul:pl-5 marker:text-cyan-500
                  prose-img:rounded-xl prose-img:shadow-2xl prose-img:border prose-img:border-slate-800 prose-img:my-10 prose-img:w-full
                  prose-blockquote:border-l-4 prose-blockquote:border-cyan-500 prose-blockquote:bg-slate-800/50 prose-blockquote:py-6 prose-blockquote:px-8 prose-blockquote:rounded-r-lg prose-blockquote:text-slate-200 prose-blockquote:italic
                  [&_figure]:!w-full [&_figure]:!max-w-full [&_figure]:!m-0 
                  [&_img]:!w-full [&_img]:!max-w-full [&_img]:!h-auto [&_img]:!object-cover"
                  dangerouslySetInnerHTML={{ __html: selectedPartner.content }}
                />
              ) : (
                <p className="text-slate-300 text-lg leading-relaxed border-l-4 border-cyan-500 pl-6 text-center lg:text-left bg-slate-900/50 p-6 rounded-r-xl">
                  {selectedPartner.description || 'Professional cryogenic solutions partner delivering excellence in quality and reliability.'}
                </p>
              )}
            </div>

            {selectedPartner.gallery && selectedPartner.gallery.length > 0 && (
              <div className="max-w-5xl mx-auto space-y-12">
                {selectedPartner.gallery.map((imgSrc, idx) => (
                  <div key={idx} className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                    <div className="relative w-full max-w-4xl mx-auto rounded-xl shadow-2xl border border-slate-800 bg-slate-900 overflow-hidden">
                      <img
                        src={imgSrc}
                        alt={`${selectedPartner.name} - Detail ${idx + 1}`}
                        className="w-full h-auto object-contain"
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-4 py-1 rounded-full text-white/70 text-sm">
                      {idx + 1} / {selectedPartner.gallery.length}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-24 text-center pb-12">
              <div className="inline-flex items-center text-slate-500 text-sm uppercase tracking-widest gap-4">
                <span className="h-px w-12 bg-slate-700"></span>
                End of Gallery
                <span className="h-px w-12 bg-slate-700"></span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SuccessStoriesSection;
