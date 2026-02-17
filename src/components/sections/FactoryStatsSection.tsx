import React from 'react';
import { Thermometer, Globe, Award, Shield } from 'lucide-react';

interface FactoryStat {
    id: string;
    title: string;
    value: string;
    unit: string;
    label: string;
    displayOrder: number;
}

const defaultStats: FactoryStat[] = [
    { id: '1', title: '20+ Years Experience', value: '20', unit: '+', label: 'Years Experience', displayOrder: 1 },
    { id: '2', title: '50+ Countries', value: '50', unit: '+', label: 'Countries Served', displayOrder: 2 },
    { id: '3', title: '500+ Projects', value: '500', unit: '+', label: 'Projects Completed', displayOrder: 3 },
    { id: '4', title: 'ISO 9001', value: 'ISO', unit: '9001', label: 'Certified Quality', displayOrder: 4 },
];

const statIcons = [Thermometer, Globe, Award, Shield];

const FactoryStatsSection: React.FC = () => {
    return (
        <section className="relative py-24 overflow-hidden">
            {/* 背景图片 */}
            <div className="absolute inset-0">
                <img 
                    src="/images/hero/workshop.jpg" 
                    alt="Factory Workshop"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://placehold.co/1920x600/0f172a/06b6d4?text=Factory';
                    }}
                />
                <div className="absolute inset-0 bg-slate-950/85"></div>
            </div>

            {/* 网格背景 */}
            <div class="absolute inset-0 grid-bg opacity-10"></div>

            {/* 内容 */}
            <div className="container mx-auto px-6 relative z-10">
                {/* 标题 */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Trusted by <span className="gradient-text">Industry Leaders</span>
                    </h2>
                    <p className="text-slate-400">
                        Our track record speaks for itself
                    </p>
                </div>

                {/* 统计卡片 */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {defaultStats.map((stat, index) => {
                        const IconComponent = statIcons[index] || Shield;
                        return (
                            <div
                                key={index}
                                className="group glass rounded-2xl p-6 text-center hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/10"
                            >
                                {/* 图标 */}
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mx-auto mb-4 group-hover:scale-110 transition-transform">
                                    <IconComponent className="w-6 h-6" />
                                </div>
                                
                                {/* 数值 */}
                                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                                    {stat.value}
                                    {stat.unit && <span className="text-2xl text-cyan-400 ml-1">{stat.unit}</span>}
                                </div>
                                
                                {/* 标签 */}
                                <div className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">
                                    {stat.label}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* 顶部和底部光效 */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
        </section>
    );
};

export default FactoryStatsSection;
