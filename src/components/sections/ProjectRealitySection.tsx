import React, { useState } from 'react';

interface ProjectData {
    id: number;
    title: string;
    location: string;
    product: string;
    capacity: string;
    tempRange: string;
    environment: string;
    image: string;
    isActive: boolean;
    osdDate: string;
}

const defaultProjects: ProjectData[] = [
    {
        id: 1,
        title: 'Ejin Banner Project',
        location: 'Ejin Banner, Inner Mongolia',
        product: '100m³ LO2 Storage Tanks',
        capacity: '100m³',
        tempRange: '-30°C to +50°C',
        environment: 'Extreme Desert Climate (-30°C to 40°C)',
        image: '/images/hero/workshop.jpg',
        isActive: true,
        osdDate: '2024.03'
    },
    {
        id: 2,
        title: 'Uzbekistan LNG Station',
        location: 'Uzbekistan, Central Asia',
        product: 'LNG Storage Station',
        capacity: '200m³',
        tempRange: '-25°C to 45°C',
        environment: 'Central Asia Logistics (-25°C to 45°C)',
        image: '/images/hero/factory-view.jpg',
        isActive: true,
        osdDate: '2024.01'
    }
];

const ProjectRealitySection: React.FC = () => {
    const [activeProject, setActiveProject] = useState(0);

    const activeProjects = defaultProjects;
    const project = activeProjects[activeProject] || activeProjects[0];

    const getCameraOSD = () => {
        const locationShort = project.location.split(',')[0].toUpperCase();
        const tempMatch = project.environment.match(/(-?\d+)°C/);
        const temp = tempMatch ? tempMatch[0] : "N/A";

        return (
            <div className="absolute bottom-4 right-4 bg-black/70 text-green-400 text-xs font-mono px-3 py-2 rounded-lg backdrop-blur-sm">
                📍 LOCATION: {locationShort} | 🌡 TEMP: {temp} | 📅 DATE: {project.osdDate}
            </div>
        );
    };

    return (
        <section className="py-24 bg-white relative">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                            Built for <span className="text-cyan-600">Extremes</span>
                        </h2>
                        <p className="text-slate-500 text-lg mb-8">
                            From the freezing deserts of Inner Mongolia to the logistics hubs of Central Asia. Our tanks maintain stability in {project.tempRange}.
                        </p>

                        <div className="mb-8">
                            {activeProjects.map((p, index) => (
                                <button
                                    key={index}
                                    className={`
                    block w-full text-left p-4 mb-3 rounded-lg transition-all duration-300
                    ${index === activeProject
                                            ? 'bg-cyan-50 border border-cyan-200 text-cyan-700'
                                            : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                                        }
                  `}
                                    onClick={() => setActiveProject(index)}
                                >
                                    <div className="font-bold">{p.location.split(',')[0]}</div>
                                    <div className="text-sm opacity-70">{p.product}</div>
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-4 bg-slate-50 rounded-lg">
                                <div className="text-3xl font-bold text-cyan-600">{project.capacity}</div>
                                <div className="text-slate-500 text-sm">Capacity</div>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-lg">
                                <div className="text-3xl font-bold text-cyan-600">{project.tempRange}</div>
                                <div className="text-slate-500 text-sm">Temp Range</div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-3 relative">
                        <div className="relative overflow-hidden rounded-xl shadow-2xl">
                            <img
                                src={project.image}
                                alt={`Runfeng cryogenic storage tank installation at ${project.location} - ${project.product} project`}
                                className="w-full h-[500px] object-cover transition-all duration-500 ease-in-out transform scale-100"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://placehold.co/800x500/1e293b/ffffff?text=Project+Image';
                                }}
                            />

                            {getCameraOSD()}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectRealitySection;
