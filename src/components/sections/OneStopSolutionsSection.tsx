import React from 'react';
import * as LucideIcons from 'lucide-react';
import { ArrowRight, CheckCircle } from 'lucide-react';

interface ServiceStep {
    id: string;
    stepTitle: string;
    stepDescription: string;
    stepIcon: string;
    displayOrder: number;
}

const defaultServiceSteps: ServiceStep[] = [
    {
        id: '1',
        stepTitle: 'Consultation',
        stepDescription: 'Our engineers analyze your requirements and recommend optimal cryogenic solutions tailored to your specific needs.',
        stepIcon: 'MessageSquare',
        displayOrder: 1
    },
    {
        id: '2',
        stepTitle: 'Custom Design',
        stepDescription: 'We create detailed engineering drawings and specifications based on your operational parameters and site conditions.',
        stepIcon: 'PenTool',
        displayOrder: 2
    },
    {
        id: '3',
        stepTitle: 'Manufacturing',
        stepDescription: 'State-of-the-art production facility with ASME/GB certified welding and rigorous quality control at every stage.',
        stepIcon: 'Factory',
        displayOrder: 3
    },
    {
        id: '4',
        stepTitle: 'Delivery & Install',
        stepDescription: 'Global logistics network with professional installation team ensuring proper setup and commissioning.',
        stepIcon: 'Truck',
        displayOrder: 4
    },
    {
        id: '5',
        stepTitle: 'Lifetime Support',
        stepDescription: '24/7 technical support, maintenance services, and spare parts supply for the entire equipment lifecycle.',
        stepIcon: 'Headphones',
        displayOrder: 5
    }
];

const stepColors = [
    'from-cyan-500 to-blue-600',
    'from-emerald-500 to-teal-600',
    'from-purple-500 to-indigo-600',
    'from-orange-500 to-red-600',
    'from-pink-500 to-rose-600',
];

interface OneStopSolutionsSectionProps {
    serviceSteps?: ServiceStep[];
}

const OneStopSolutionsSection: React.FC<OneStopSolutionsSectionProps> = ({ serviceSteps }) => {
    const steps = serviceSteps && serviceSteps.length > 0 ? serviceSteps : defaultServiceSteps;

    const getIcon = (iconName: string) => {
        const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.Settings;
        return <IconComponent className="h-6 w-6" />;
    };

    return (
        <section className="py-24 bg-slate-950 relative overflow-hidden">
            {/* 背景装饰 */}
            <div class="absolute inset-0 grid-bg opacity-20"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[128px]"></div>
            
            {/* 顶部光效 */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

            <div className="container mx-auto px-6 relative z-10">
                {/* 标题区 */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <span className="tag">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Our Service
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        One-Stop <span className="gradient-text">Cryogenic Solutions</span>
                    </h2>
                    <p className="text-lg text-slate-400">
                        We provide complete lifecycle services, not just equipment. From initial concept to final operation.
                    </p>
                </div>

                {/* 步骤卡片 */}
                <div className="relative">
                    {/* 连接线 - 桌面端 */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-slate-700 to-transparent -translate-y-1/2 z-0"></div>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-10">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className="group"
                            >
                                <div className="glass rounded-2xl p-6 h-full relative overflow-hidden transition-all duration-300 hover:border-cyan-500/30 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/10">
                                    {/* 步骤编号 */}
                                    <div className="absolute top-0 right-0 bg-slate-800/50 border-l border-b border-slate-700/50 px-3 py-1.5 rounded-bl-xl">
                                        <span className="text-xs font-mono font-bold text-slate-500 group-hover:text-cyan-400 transition-colors">
                                            STEP 0{index + 1}
                                        </span>
                                    </div>

                                    {/* 底部渐变线 */}
                                    <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${stepColors[index]} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>

                                    {/* 图标 */}
                                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stepColors[index]} flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                        {getIcon(step.stepIcon)}
                                    </div>

                                    {/* 标题 */}
                                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                                        {step.stepTitle}
                                    </h3>
                                    
                                    {/* 描述 */}
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        {step.stepDescription}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <a href="/contact" className="btn-primary inline-flex items-center gap-2">
                        Start Your Project
                        <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default OneStopSolutionsSection;
