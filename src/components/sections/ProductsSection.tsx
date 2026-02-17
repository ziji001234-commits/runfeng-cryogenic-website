
import React, { useState, useMemo } from 'react';
import { ArrowRight, ChevronRight, Snowflake, Cylinder, Container, Settings } from 'lucide-react';

const PRODUCTS_SECTION_STYLES = `
.products-container .product-item {
  flex: 1 1 0%;
  transition: flex 0.7s cubic-bezier(0.25, 0.1, 0.25, 1);
}
.products-container .product-item-first {
  flex: 3.5 1 0%;
}
.products-container:hover .product-item {
  flex: 1 1 0%;
}
.products-container:hover .product-item:hover {
  flex: 3.5 1 0%;
}
/* 背景图片 - hover 时显示 */
.products-container .product-item .product-bg {
  opacity: 0;
  transition: opacity 0.7s ease;
}
.products-container .product-item-first .product-bg {
  opacity: 1;
}
.products-container:hover .product-item .product-bg {
  opacity: 0;
}
.products-container:hover .product-item:hover .product-bg {
  opacity: 1;
}
/* 非激活状态覆盖层 - hover 时隐藏 */
.products-container .product-item .product-inactive {
  opacity: 1;
  transition: opacity 0.5s ease;
}
.products-container .product-item-first .product-inactive {
  opacity: 0;
  pointer-events: none;
}
.products-container:hover .product-item .product-inactive {
  opacity: 1;
}
.products-container:hover .product-item:hover .product-inactive {
  opacity: 0;
  pointer-events: none;
}
/* 激活状态内容 - hover 时显示 */
.products-container .product-item .product-active {
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.5s ease 0.1s;
}
.products-container .product-item-first .product-active {
  opacity: 1;
  pointer-events: auto;
}
.products-container:hover .product-item .product-active {
  opacity: 0;
  pointer-events: none;
}
.products-container:hover .product-item:hover .product-active {
  opacity: 1;
  pointer-events: auto;
}
@media (min-width: 1024px) {
  .products-container .product-item {
    flex: 1 1 0%;
    transition: flex 0.7s cubic-bezier(0.25, 0.1, 0.25, 1);
  }
  .products-container .product-item-first {
    flex: 3.5 1 0%;
  }
  .products-container:hover .product-item {
    flex: 1 1 0%;
  }
  .products-container:hover .product-item:hover {
    flex: 3.5 1 0%;
  }
}
`;

interface ProductData {
    id: string;
    name: string;
    category: string;
    model: string;
    image: string;
    capacity?: string;
}

interface ProductVariant {
    name: string;
    specs: string[];
    image: string;
}

interface ProductCategory {
    id: string;
    name: string;
    description: string;
    specs?: string[];
    variants?: ProductVariant[];
    image: string;
    icon: React.ReactNode;
    gradient: string;
}

interface ProductsSectionProps {
    products: ProductData[];
}

const CATEGORY_MAP: Record<string, string> = {
    'tanks': 'tanks',
    'tank': 'tanks',
    'storage-tank': 'tanks',
    'cylinders': 'dewars',
    'cylinder': 'dewars',
    'dewar': 'dewars',
    'dewars': 'dewars',
    'microbulk': 'microbulk',
    'microbulk-tank': 'microbulk',
    'components': 'components',
    'valves': 'components',
    'instruments': 'components'
};

const SPEC_NORMALIZE_MAP: Record<string, string> = {
    '5m3': '5m³',
    '10m3': '10m³',
    '15m3': '15m³',
    '20m3': '20m³',
    '30m3': '30m³',
    '50m3': '50m³',
    '60m3': '60m³',
    '100m3': '100m³',
    '150m3': '150m³',
    '1000l': '1000L',
    '2000l': '2000L',
    '3000l': '3000L',
    '5000l': '5000L',
    '80l': '80L',
    '100l': '100L',
    '175l': '175L',
    '195l': '195L',
    '210l': '210L',
    '410l': '410L',
    '500l': '500L'
};

function normalizeSpec(spec: string): string {
    const lower = spec.toLowerCase().replace(/\s+/g, '');
    return SPEC_NORMALIZE_MAP[lower] || spec;
}

function extractSpecFromModel(model: string): string | null {
    const patterns = [
        /(\d+)\s*m[³3]/i,
        /(\d+)\s*L/i,
        /(\d+)m[³3]/i,
        /(\d+)L/i
    ];
    
    for (const pattern of patterns) {
        const match = model.match(pattern);
        if (match) {
            const value = match[1];
            if (model.toLowerCase().includes('m')) {
                return normalizeSpec(`${value}m³`);
            } else {
                return normalizeSpec(`${value}L`);
            }
        }
    }
    return null;
}

function matchProductToSpec(
    product: ProductData,
    categoryId: string,
    spec: string,
    variantName?: string
): boolean {
    const productCategory = CATEGORY_MAP[product.category.toLowerCase()] || product.category.toLowerCase();
    if (productCategory !== categoryId) {
        return false;
    }
    
    const normalizedSpec = normalizeSpec(spec);
    const normalizedModel = normalizeSpec(product.model);
    
    if (normalizedModel === normalizedSpec) {
        return true;
    }
    
    if (product.model.toLowerCase().includes(spec.toLowerCase())) {
        return true;
    }
    
    const extractedSpec = extractSpecFromModel(product.model);
    if (extractedSpec && normalizeSpec(extractedSpec) === normalizedSpec) {
        return true;
    }
    
    if (product.name.toLowerCase().includes(spec.toLowerCase())) {
        return true;
    }
    
    return false;
}

const ProductsSection: React.FC<ProductsSectionProps> = ({ products: wpProducts }) => {
    const productCategories: ProductCategory[] = [
        {
            id: 'tanks',
            name: 'Cryogenic Storage Tanks',
            description: 'High-vacuum powder insulation storage tanks designed for LOX, LIN, LAr, and LNG. Available in vertical and horizontal configurations with ASME/GB standards.',
            image: '/images/products/storage-tank.jpg',
            icon: <Container className="w-6 h-6" />,
            gradient: 'from-cyan-500 to-blue-600',
            variants: [
                {
                    name: 'Vertical Type',
                    specs: ['5m³', '10m³', '15m³', '20m³', '30m³', '50m³', '100m³', '150m³'],
                    image: '/images/products/storage-tank.jpg'
                },
                {
                    name: 'Horizontal Type',
                    specs: ['5m³', '10m³', '20m³', '30m³', '50m³', '60m³', '100m³', '150m³'],
                    image: '/images/products/storage-tank.jpg'
                }
            ]
        },
        {
            id: 'dewars',
            name: 'Cryogenic Cylinders',
            description: 'Multi-layer super-insulated stainless steel cylinders for liquid gas storage and transport. Ideal for industrial welding and medical oxygen.',
            specs: ['80L', '100L', '175L', '195L', '210L', '410L', '500L'],
            image: '/images/products/cylinder.jpg',
            icon: <Cylinder className="w-6 h-6" />,
            gradient: 'from-emerald-500 to-teal-600'
        },
        {
            id: 'microbulk',
            name: 'Microbulk Systems',
            description: 'Integrated gas supply solution replacing high-pressure cylinders. Pallet design for on-site filling.',
            specs: ['1000L', '2000L', '3000L', '5000L', 'Smart Monitor', 'Telemetry'],
            image: '/images/products/microbulk.jpg',
            icon: <Snowflake className="w-6 h-6" />,
            gradient: 'from-purple-500 to-indigo-600'
        },
        {
            id: 'components',
            name: 'Precision Components',
            description: 'A complete range of cryogenic accessories ensuring system safety and stability.',
            image: '/images/products/lorry-tanker.jpg',
            icon: <Settings className="w-6 h-6" />,
            gradient: 'from-orange-500 to-red-600',
            variants: [
                {
                    name: 'Cryogenic Valves',
                    specs: ['Safety Valves', 'Globe Valves', 'Check Valves', 'Emergency Shut-off'],
                    image: '/images/products/lorry-tanker.jpg'
                },
                {
                    name: 'Instruments & Piping',
                    specs: ['Pressure Regulators', 'Level Gauges', 'VIP Vacuum Pipe', 'Connectors'],
                    image: '/images/products/lorry-tanker.jpg'
                }
            ]
        }
    ];

    const [activeId, setActiveId] = useState<string>('tanks');
    const [activeVariants, setActiveVariants] = useState<Record<string, number>>({});
    const [hoveredSpec, setHoveredSpec] = useState<string | null>(null);

    const handleVariantChange = (productId: string, variantIndex: number) => {
        setActiveVariants(prev => ({
            ...prev,
            [productId]: variantIndex
        }));
    };

    const productMap = useMemo(() => {
        const map = new Map<string, ProductData>();
        
        wpProducts.forEach(product => {
            productCategories.forEach(category => {
                const specs = category.variants 
                    ? category.variants.flatMap(v => v.specs)
                    : category.specs || [];
                
                specs.forEach(spec => {
                    if (matchProductToSpec(product, category.id, spec)) {
                        const key = `${category.id}-${normalizeSpec(spec)}`;
                        if (!map.has(key)) {
                            map.set(key, product);
                        }
                    }
                });
            });
        });
        
        return map;
    }, [wpProducts]);

    const getMatchedProduct = (
        categoryId: string,
        spec: string
    ): ProductData | null => {
        const key = `${categoryId}-${normalizeSpec(spec)}`;
        return productMap.get(key) || null;
    };

    const handleSpecClick = (
        e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
        product: ProductData | null
    ) => {
        if (!product) {
            e.preventDefault();
        }
    };

    return (
        <section id="products" className="py-24 bg-slate-950 relative overflow-hidden">
            {/* CSS 样式 */}
            <style dangerouslySetInnerHTML={{ __html: PRODUCTS_SECTION_STYLES }} />
            
            {/* 背景装饰 */}
            <div className="absolute inset-0 grid-bg opacity-30"></div>
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
            
            <div className="container mx-auto px-6 relative z-10">
                {/* 标题区 */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <span className="tag">
                            <Snowflake className="w-3 h-3 mr-1" />
                            Product Catalog
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Our Core <span className="gradient-text">Products</span>
                    </h2>
                    <p className="text-lg text-slate-400">
                        High-Performance Cryogenic Equipment & Solutions
                    </p>
                </div>

                {/* 产品展示区 */}
                <div className="products-container flex flex-col lg:flex-row h-auto lg:h-[600px] w-full overflow-hidden rounded-2xl border border-slate-800/50 shadow-2xl shadow-black/20">
                    {productCategories.map((product, index) => {
                        const activeVariantIndex = activeVariants[product.id] || 0;
                        const activeVariant = product.variants?.[activeVariantIndex];
                        const displayImage = activeVariant?.image || product.image;
                        const displaySpecs = activeVariant?.specs || product.specs || [];
                        const isActive = activeId === product.id;
                        const isFirst = index === 0;

                        return (
                            <div
                                key={product.id}
                                data-product-id={product.id}
                                onMouseEnter={() => setActiveId(product.id)}
                                onClick={() => setActiveId(product.id)}
                                className={`product-item relative h-full overflow-hidden border-r border-slate-800/50 last:border-r-0 group cursor-pointer min-h-[200px] lg:min-h-0 ${isFirst ? 'product-item-first' : ''}`}
                            >
                                {/* 背景图片 */}
                                <div className="product-bg absolute inset-0 transition-opacity duration-700">
                                    <img
                                        src={displayImage}
                                        alt={`${product.name} - cryogenic storage equipment for LOX LIN LAr LCO2 LNG by Runfeng`}
                                        className="w-full h-full object-cover object-center"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = 'https://placehold.co/800x600/1e293b/06b6d4?text=Product';
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-slate-950/30" />
                                </div>

                                {/* 非激活状态覆盖层 */}
                                <div className="product-inactive absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-900/95 backdrop-blur-sm transition-all duration-500">
                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                        {product.icon}
                                    </div>
                                    <span className="text-5xl font-black text-slate-800/50 mb-4">0{index + 1}</span>
                                    <h3 className="text-lg font-bold text-slate-300 tracking-widest uppercase text-center px-4">
                                        {product.name}
                                    </h3>
                                </div>

                                {/* 激活状态内容 */}
                                <div className="product-active absolute inset-0 z-30 flex items-center p-8 lg:p-12 transition-opacity duration-500 delay-100">
                                    <div className="max-w-2xl">
                                        {/* 序号和类型 */}
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center text-white shadow-lg`}>
                                                {product.icon}
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className={`text-sm font-bold bg-gradient-to-r ${product.gradient} bg-clip-text text-transparent tracking-widest`}>
                                                    0{index + 1} / PRODUCT
                                                </span>
                                                <div className="h-[1px] w-12 bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
                                            </div>
                                        </div>

                                        {/* 产品名称 */}
                                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                                            {product.name}
                                        </h2>

                                        {/* 描述 */}
                                        <p className="text-slate-300 mb-6 text-base max-w-lg leading-relaxed border-l-2 border-cyan-500 pl-4">
                                            {product.description}
                                        </p>

                                        {/* 变体选择 */}
                                        {product.variants && product.variants.length > 0 && (
                                            <div className="flex gap-4 mb-6 border-b border-slate-700/50 pb-4">
                                                {product.variants.map((variant, variantIndex) => (
                                                    <button
                                                        key={variantIndex}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleVariantChange(product.id, variantIndex);
                                                        }}
                                                        className={`
                                                            pb-2 text-base font-semibold transition-all relative
                                                            ${activeVariants[product.id] === variantIndex
                                                                ? 'text-cyan-400'
                                                                : 'text-slate-400 hover:text-white'}
                                                        `}
                                                    >
                                                        {variant.name}
                                                        {activeVariants[product.id] === variantIndex && (
                                                            <span className="absolute bottom-[-17px] left-0 w-full h-[2px] bg-gradient-to-r from-cyan-500 to-blue-500 rounded-t-full"></span>
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                        )}

                                        {/* 规格标签 */}
                                        <div className="mb-8">
                                            <div className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
                                                Available Specifications
                                            </div>
                                            <div className="flex flex-wrap gap-2 max-w-xl">
                                                {displaySpecs.map((spec, i) => {
                                                    const matchedProduct = getMatchedProduct(product.id, spec);
                                                    const isAvailable = !!matchedProduct;
                                                    const specKey = `${product.id}-${spec}-${i}`;

                                                    return isAvailable ? (
                                                        <a
                                                            key={specKey}
                                                            href={`/products/${matchedProduct.id}`}
                                                            className="group/spec px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm rounded-lg backdrop-blur-sm transition-all cursor-pointer hover:bg-cyan-500 hover:border-cyan-400 hover:text-white hover:shadow-lg hover:shadow-cyan-500/20"
                                                        >
                                                            {spec}
                                                            <ChevronRight className="w-3 h-3 inline ml-1 opacity-0 group-hover/spec:opacity-100 transition-opacity" />
                                                        </a>
                                                    ) : (
                                                        <span
                                                            key={specKey}
                                                            className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 text-slate-500 text-sm rounded-lg cursor-not-allowed relative group/spec"
                                                            onMouseEnter={() => setHoveredSpec(specKey)}
                                                            onMouseLeave={() => setHoveredSpec(null)}
                                                        >
                                                            {spec}
                                                            <span className={`
                                                                absolute -top-10 left-1/2 -translate-x-1/2 
                                                                bg-slate-800 text-slate-300 text-xs px-3 py-1.5 rounded-lg
                                                                whitespace-nowrap transition-all border border-slate-700
                                                                ${hoveredSpec === specKey ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}
                                                            `}>
                                                                Coming Soon
                                                            </span>
                                                        </span>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {/* CTA 按钮 */}
                                        <a
                                            href="/products"
                                            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 transition-all duration-300"
                                        >
                                            View All Products
                                            <ArrowRight className="w-4 h-4" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* 底部分隔线 */}
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent"></div>
        </section>
    );
};

export default ProductsSection;
