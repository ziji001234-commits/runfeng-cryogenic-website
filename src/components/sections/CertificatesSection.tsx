import React, { useState } from "react";
import ImageViewer from "../ImageViewer";
import { CheckCircle, ArrowRight, Award, ExternalLink } from "lucide-react";
import type { Certificate } from '../lib/wordpress';

interface CertificatesSectionProps {
    certificates: Certificate[];
}

const CertificatesSection: React.FC<CertificatesSectionProps> = ({ certificates = [] }) => {
    const [viewer, setViewer] = useState<{ isOpen: boolean; src: string; alt: string }>({
        isOpen: false,
        src: '',
        alt: '',
    });

    const openViewer = (src: string, alt: string) => {
        setViewer({ isOpen: true, src, alt });
    };

    const closeViewer = () => {
        setViewer({ ...viewer, isOpen: false });
    };

    if (certificates.length === 0) {
        return (
            <section className="py-24 bg-slate-950 relative overflow-hidden">
                <div class="absolute inset-0 grid-bg opacity-20"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 mb-4">
                            <span className="tag">
                                <Award className="w-3 h-3 mr-1" />
                                Certifications
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Global Quality <span className="gradient-text">Standards</span>
                        </h2>
                        <p className="text-slate-400">暂无证书数据，请在 WordPress 后台添加。</p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-24 bg-slate-950 relative overflow-hidden">
            {/* 背景装饰 */}
            <div class="absolute inset-0 grid-bg opacity-20"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[128px]"></div>
            
            {/* 顶部光效 */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>

            <div className="container mx-auto px-6 relative z-10">
                {/* 标题区 */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <span className="tag bg-emerald-500/10 border-emerald-500/30 text-emerald-400">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Internationally Certified
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Global Quality <span className="gradient-text-cyan">Standards</span>
                    </h2>
                    <p className="text-lg text-slate-400">
                        We hold the highest level of manufacturing certifications to ensure compliance with international pressure vessel codes.
                    </p>
                </div>

                {/* 证书网格 */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
                    {certificates.map((cert, index) => (
                        <div
                            key={index}
                            className="group relative cursor-pointer"
                            onClick={() => openViewer(cert.image, cert.title)}
                        >
                            {/* 卡片容器 */}
                            <div className="glass rounded-2xl p-4 h-full transition-all duration-300 hover:border-emerald-500/30 hover:-translate-y-2 hover:shadow-xl hover:shadow-emerald-500/10">
                                {/* 证书图片 */}
                                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-slate-800/50 mb-4">
                                    <img
                                        src={cert.image}
                                        alt={cert.title}
                                        className="w-full h-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = 'https://placehold.co/300x400/1e293b/10b981?text=Certificate';
                                        }}
                                    />
                                    
                                    {/* 悬浮遮罩 */}
                                    <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-full backdrop-blur-sm">
                                            <ExternalLink className="w-4 h-4 text-emerald-400" />
                                            <span className="text-sm font-medium text-emerald-400">View</span>
                                        </div>
                                    </div>
                                </div>

                                {/* 证书标题 */}
                                <h3 className="text-sm font-semibold text-white text-center group-hover:text-emerald-400 transition-colors line-clamp-2">
                                    {cert.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 验证链接 */}
                <div className="text-center">
                    <a
                        href="https://www.asme.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 font-medium transition-colors group"
                    >
                        <span>Verify our ASME status on asme.org</span>
                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>

            {/* 图片查看器 */}
            <ImageViewer
                src={viewer.src}
                alt={viewer.alt}
                isOpen={viewer.isOpen}
                onClose={closeViewer}
            />
        </section>
    );
};

export default CertificatesSection;
