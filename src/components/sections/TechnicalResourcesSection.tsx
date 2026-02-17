import React from 'react';
import { FileText, Download, File, FileCode, ArrowRight } from 'lucide-react';
import type { TechnicalResource } from '../lib/wordpress';

interface TechnicalResourcesSectionProps {
    technicalResources: TechnicalResource[];
}

const getFileIcon = (format: string) => {
    const lowerFormat = format.toLowerCase();
    if (lowerFormat.includes('pdf')) return <FileText className="h-6 w-6" />;
    if (lowerFormat.includes('dwg') || lowerFormat.includes('cad')) return <FileCode className="h-6 w-6" />;
    return <File className="h-6 w-6" />;
};

const getFileColor = (format: string) => {
    const lowerFormat = format.toLowerCase();
    if (lowerFormat.includes('pdf')) return 'text-red-400';
    if (lowerFormat.includes('dwg') || lowerFormat.includes('cad')) return 'text-blue-400';
    if (lowerFormat.includes('xlsx') || lowerFormat.includes('xls')) return 'text-emerald-400';
    return 'text-cyan-400';
};

const TechnicalResourcesSection: React.FC<TechnicalResourcesSectionProps> = ({ technicalResources = [] }) => {
    if (technicalResources.length === 0) {
        return (
            <section className="py-24 bg-slate-900 relative overflow-hidden">
                <div class="absolute inset-0 grid-bg opacity-20"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 mb-4">
                            <span className="tag">
                                <FileText className="w-3 h-3 mr-1" />
                                Downloads
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Technical <span className="gradient-text">Resources</span>
                        </h2>
                        <p className="text-slate-400">暂无技术资源数据，请在 WordPress 后台添加。</p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-24 bg-slate-900 relative overflow-hidden">
            {/* 背景装饰 */}
            <div class="absolute inset-0 grid-bg opacity-20"></div>
            <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px]"></div>
            
            {/* 顶部光效 */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>

            <div className="container mx-auto px-6 relative z-10">
                {/* 标题区 */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <span className="tag bg-purple-500/10 border-purple-500/30 text-purple-400">
                            <FileText className="w-3 h-3 mr-1" />
                            Downloads
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Technical <span className="gradient-text">Resources</span>
                    </h2>
                    <p className="text-lg text-slate-400">
                        Access detailed specifications and engineering drawings instantly.
                    </p>
                </div>

                {/* 资源列表 */}
                <div className="max-w-4xl mx-auto space-y-4">
                    {technicalResources.map((item, index) => (
                        <div
                            key={index}
                            className="group glass rounded-xl p-5 transition-all duration-300 hover:border-purple-500/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/5"
                        >
                            <div className="flex items-center gap-5">
                                {/* 文件图标 */}
                                <div className={`w-14 h-14 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform ${getFileColor(item.format)}`}>
                                    {getFileIcon(item.format)}
                                </div>

                                {/* 文件信息 */}
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors truncate">
                                        {item.model} {item.type}
                                    </h3>
                                    <div className="flex items-center gap-3 mt-1">
                                        <span className="text-sm text-slate-400">{item.format}</span>
                                        <span className="w-1 h-1 rounded-full bg-slate-600"></span>
                                        <span className="text-sm text-slate-400">{item.fileSize}</span>
                                    </div>
                                </div>

                                {/* 下载按钮 */}
                                <a
                                    href={item.downloadFile}
                                    download
                                    className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-400 transition-all duration-300 hover:bg-purple-500 hover:border-purple-400 hover:text-white hover:scale-110 flex-shrink-0"
                                >
                                    <Download className="h-5 w-5" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 底部 CTA */}
                <div className="text-center mt-12">
                    <a
                        href="/contact"
                        className="inline-flex items-center gap-2 text-slate-400 hover:text-purple-400 font-medium transition-colors group"
                    >
                        <span>Need custom specifications? Contact our engineering team</span>
                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default TechnicalResourcesSection;
