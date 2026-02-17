import React from "react";
import { Award, Users, Globe, Calendar, Play, ArrowRight } from 'lucide-react';
import type { FactoryInfo } from '../lib/wordpress';

interface FactorySectionProps {
    factoryInfo: FactoryInfo | null;
}

const FactorySection: React.FC<FactorySectionProps> = ({ factoryInfo }) => {
    if (!factoryInfo) {
        return (
            <section className="py-24 bg-slate-900 relative overflow-hidden">
                <div class="absolute inset-0 grid-bg opacity-20"></div>
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Leading Manufacturer of <span className="gradient-text">Cryogenic Pressure Vessels</span>
                    </h2>
                    <p className="text-slate-400">暂无工厂信息数据，请在 WordPress 后台添加。</p>
                </div>
            </section>
        );
    }

    const features = [
        { icon: Award, text: 'ASME U-Stamp certified manufacturing' },
        { icon: Award, text: 'ISO 9001:2015 quality management system' },
        { icon: Award, text: 'Complete in-house testing laboratory' },
        { icon: Award, text: 'Custom engineering solutions' },
    ];

    const stats = [
        { icon: Calendar, value: `${factoryInfo.years}+`, label: 'Years Experience' },
        { icon: Globe, value: `${factoryInfo.countriesServed}+`, label: 'Countries Served' },
        { icon: Users, value: `${factoryInfo.staffCount}+`, label: 'Professional Staff' },
    ];

    return (
        <section className="py-24 bg-slate-900 relative overflow-hidden">
            {/* 背景装饰 */}
            <div class="absolute inset-0 grid-bg opacity-20"></div>
            <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[128px]"></div>
            
            {/* 顶部光效 */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* 左侧内容 */}
                    <div>
                        {/* 标签 */}
                        <div className="inline-flex items-center gap-2 mb-4">
                            <span className="tag">
                                <Award className="w-3 h-3 mr-1" />
                                Manufacturing Excellence
                            </span>
                        </div>

                        {/* 标题 */}
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            Leading Manufacturer of <span className="gradient-text">Cryogenic Pressure Vessels</span>
                        </h2>

                        {/* 描述 */}
                        <div className="space-y-4 mb-8">
                            <p className="text-slate-300 leading-relaxed">
                                Hebei Runfeng Low Temperature Equipment Co., Ltd. was established in 2005, specializing in design, manufacture, installation, and technical service of cryogenic liquid storage tanks and related equipment.
                            </p>
                            <p className="text-slate-300 leading-relaxed">
                                Our state-of-the-art production base covers an area of 50,000 square meters, equipped with advanced manufacturing facilities including CNC cutting machines, automatic welding equipment, and comprehensive testing systems.
                            </p>
                        </div>

                        {/* 特性列表 */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/30 border border-slate-700/30">
                                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                                        <feature.icon className="w-4 h-4" />
                                    </div>
                                    <span className="text-sm text-slate-300">{feature.text}</span>
                                </div>
                            ))}
                        </div>

                        {/* 统计数据 */}
                        <div className="grid grid-cols-3 gap-6 mb-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center p-4 glass rounded-xl">
                                    <stat.icon className="w-5 h-5 text-cyan-400 mx-auto mb-2" />
                                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                                    <div className="text-xs text-slate-400">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <a
                            href="/factory"
                            className="btn-primary inline-flex items-center gap-2"
                        >
                            Explore Our Factory
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>

                    {/* 右侧视频 */}
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                        <div className="relative rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl shadow-cyan-500/10">
                            <video
                                src={factoryInfo.videoUrl}
                                autoPlay
                                muted
                                loop
                                playsInline
                                className="w-full h-full object-cover"
                                title="Runfeng Cryogenic Video"
                                suppressHydrationWarning
                            />
                            
                            {/* 播放按钮覆盖层 */}
                            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="w-16 h-16 rounded-full bg-cyan-500/80 flex items-center justify-center backdrop-blur-sm">
                                    <Play className="w-6 h-6 text-white ml-1" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FactorySection;
