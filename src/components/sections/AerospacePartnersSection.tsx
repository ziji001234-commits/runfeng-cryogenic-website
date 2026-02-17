import React, { useState } from 'react';
import { Camera, X } from 'lucide-react';

interface AerospaceClient {
    id: string;
    name: string;
    industry: string;
    desc: string;
    cover: string;
    gallery: string[];
    content?: string;
}

interface Props {
    partners?: any[];
}

const AerospacePartnersSection: React.FC<Props> = ({ partners }) => {
    const [selectedClient, setSelectedClient] = useState<AerospaceClient | null>(null);

    // 静态托底数据
    const STATIC_CLIENTS: AerospaceClient[] = [
        {
            id: '1',
            name: 'SpaceX - Starship',
            industry: 'Aerospace',
            desc: 'Providing cryogenic storage solutions for next-gen launch vehicles.',
            cover: '/images/case/spacex.jpg',
            gallery: ['/images/case/spacex.jpg', '/images/case/spacex-2.jpg']
        },
        {
            id: 'tianbing',
            name: 'Tianbing Technology',
            industry: 'Aerospace',
            desc: 'Rocket Fuel Storage',
            cover: '/images/clients/tianbing/1.jpg',
            gallery: [
                '/images/clients/tianbing/1.jpg',
                '/images/clients/tianbing/2.jpg',
                '/images/clients/tianbing/3.jpg',
                '/images/clients/tianbing/4.jpg',
                '/images/clients/tianbing/5.jpg'
            ]
        },
        {
            id: 'institute',
            name: 'Aerospace Testing Institute',
            industry: 'Scientific Research',
            desc: 'Testing Lab',
            cover: '/images/clients/institute/1.jpg',
            gallery: [
                '/images/clients/institute/1.jpg',
                '/images/clients/institute/2.jpg',
                '/images/clients/institute/3.jpg',
                '/images/clients/institute/4.jpg',
                '/images/clients/institute/5.jpg'
            ]
        },
        {
            id: 'dongfang',
            name: 'Dongfang Space',
            industry: 'Commercial Aerospace',
            desc: 'Launch Support',
            cover: '/images/clients/dongfang/1.jpg',
            gallery: [
                '/images/clients/dongfang/1.jpg',
                '/images/clients/dongfang/2.jpg',
                '/images/clients/dongfang/3.jpg',
                '/images/clients/dongfang/4.jpg',
                '/images/clients/dongfang/5.jpg'
            ]
        },
        {
            id: 'shaanxi',
            name: 'Shaanxi Aerospace',
            industry: 'Military/Defense',
            desc: 'Cryogenic Systems',
            cover: '/images/clients/shaanxi/1.jpg',
            gallery: [
                '/images/clients/shaanxi/1.jpg',
                '/images/clients/shaanxi/2.jpg',
                '/images/clients/shaanxi/3.jpg',
                '/images/clients/shaanxi/4.jpg',
                '/images/clients/shaanxi/5.jpg'
            ]
        }
    ];

    // 优先使用动态数据，否则使用静态数据
    const displayClients: AerospaceClient[] = (partners && partners.length > 0)
        ? partners.map(p => ({
            id: p.id,
            name: p.name,
            industry: p.industry,
            desc: p.tags ? p.tags.join(', ') : '',
            cover: p.image,
            gallery: p.gallery && p.gallery.length > 0 ? p.gallery : [p.image],
            content: p.content
        }))
        : STATIC_CLIENTS;

    // 关闭模态框
    const closeModal = () => {
        setSelectedClient(null);
    };

    return (
        <section className="py-24 bg-gradient-to-r from-slate-900 to-slate-800 relative">
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-10 gap-12 items-center">
                    {/* 左侧标题区 (30%) */}
                    <div className="lg:col-span-3">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                            Powering the <span className="text-cyan-400">Aerospace</span> Industry
                        </h2>
                        <p className="text-slate-300 text-lg leading-relaxed">
                            Selected by Tianbing Tech & National Institutes for critical missions.
                        </p>
                    </div>

                    {/* 右侧客户卡片区 (70%) */}
                    <div className="lg:col-span-7">
                        {/* 横向滚动容器 */}
                        <div className="relative overflow-hidden">
                            {/* 滚动轨道 */}
                            <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x">
                                {displayClients.map((client, index) => (
                                    <div
                                        key={index}
                                        className="flex-shrink-0 w-full sm:w-[320px] lg:w-[300px] h-[450px] rounded-2xl cursor-pointer relative overflow-hidden group snap-center"
                                        onClick={() => {
                                            setSelectedClient(client);
                                        }}
                                    >
                                        {/* Background Image with Parallax Zoom */}
                                        <div
                                            className="absolute inset-0 bg-cover bg-top transition-transform duration-700 ease-out group-hover:scale-110"
                                            style={{ backgroundImage: `url(${client.cover})` }}
                                        />

                                        {/* Dynamic Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                                        {/* Card Content - Vertical Layout */}
                                        <div className="absolute inset-x-0 bottom-0 p-6 z-20 transform transition-transform duration-500 group-hover:-translate-y-2">
                                            {/* Industry Tag */}
                                            <span className="inline-block px-3 py-1 bg-cyan-500/20 backdrop-blur-md border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider rounded-full mb-3 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                                                {client.industry}
                                            </span>

                                            {/* Client Name */}
                                            <h3 className="text-2xl font-bold text-white mb-2 leading-tight drop-shadow-lg group-hover:text-cyan-50 transition-colors">
                                                {client.name}
                                            </h3>

                                            {/* Description / Services */}
                                            <p className="text-slate-300 text-sm border-l-2 border-cyan-500 pl-3 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                                                {client.desc}
                                            </p>
                                        </div>

                                        {/* Hover Glow Effect */}
                                        <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-500/50 rounded-2xl transition-colors duration-500 z-30 pointer-events-none" />

                                        {/* View Gallery Indicator */}
                                        <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-[-10px] group-hover:translate-y-0 z-30">
                                            <Camera className="w-5 h-5 text-cyan-400" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Full Screen Scrollable Modal (Vertical Flow) */}
            {selectedClient && (
                <div
                    className="fixed inset-0 bg-slate-950/95 z-50 overflow-y-auto backdrop-blur-md animate-in fade-in duration-300 cursor-zoom-out"
                    onClick={closeModal}
                >
                    {/* Fixed Headers/Controls */}
                    <div className="fixed top-0 left-0 right-0 p-6 flex justify-between items-start z-50 pointer-events-none">
                        {/* Title Info */}
                        <div className="pointer-events-auto">
                            <h2 className="text-3xl font-bold text-white mb-1 drop-shadow-md">{selectedClient.name}</h2>
                            <span className="inline-block px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider rounded-full">
                                {selectedClient.industry}
                            </span>
                        </div>

                        {/* Close Button */}
                        <button
                            className="text-white/80 hover:text-cyan-400 transition-colors bg-black/20 hover:bg-black/40 backdrop-blur-md p-3 rounded-full pointer-events-auto"
                            onClick={closeModal}
                        >
                            <X className="h-8 w-8" />
                        </button>
                    </div>

                    {/* Scrollable Content Container */}
                    <div
                        className="min-h-screen py-32 px-4 md:px-8 lg:px-16 container mx-auto max-w-[90rem] cursor-auto"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Description / Content Text */}
                        <div className="mb-12 max-w-full mx-auto">
                            {selectedClient.content ? (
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
                                    dangerouslySetInnerHTML={{ __html: selectedClient.content }}
                                />
                            ) : (
                                <p className="text-slate-300 text-lg leading-relaxed border-l-4 border-cyan-500 pl-6 text-center lg:text-left bg-slate-900/50 p-6 rounded-r-xl">
                                    {selectedClient.desc}
                                </p>
                            )}
                        </div>

                        {/* Vertical Image Stack - Only show if we have actual gallery images (more than 1 or different from cover) OR if no content is present */}
                        {(!selectedClient.content || (selectedClient.gallery.length > 1 || (selectedClient.gallery[0] !== selectedClient.cover))) && (
                            <div className="max-w-5xl mx-auto space-y-12">
                                {selectedClient.gallery.map((imgSrc, idx) => (
                                    <div key={idx} className="relative group">
                                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                                        <div className="relative w-full max-w-4xl mx-auto rounded-xl shadow-2xl border border-slate-800 bg-slate-900 overflow-hidden">
                                            <img
                                                src={imgSrc}
                                                alt={`${selectedClient.name} - Detail ${idx + 1}`}
                                                className="w-full h-auto object-contain"
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-4 py-1 rounded-full text-white/70 text-sm">
                                            {idx + 1} / {selectedClient.gallery.length}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Footer / End Marker */}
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

export default AerospacePartnersSection;
