import { parseKeyValuePairs, parseLines, parseSteps, parseFAQs, parseCertificates } from './data-transformer';
import { cachedFetch } from './cache';
import { fetchWithRetry, fetchWithTimeout } from './retry';
import { validateWordPressProduct, validateWordPressPost, validateWordPressProject, validateWordPressPartner } from './validator';
import { getAuthHeaders } from './auth';

export function toWebPUrl(url: string): string {
  if (!url) return url;
  if (url.includes('/wp-content/uploads/')) {
    return url.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  }
  return url;
}

export interface WordPressProduct {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  slug: string;
  featured_media: number;
  acf: {
    category?: string;
    capacity?: string;
    temperature_range?: string;
    specifications?: string; // WYSIWYG, HTML content
    variants?: string[];
    price?: string;
    min_order?: string;
    is_hot?: boolean;
    features?: string; // WYSIWYG, HTML content
    applications?: string;
    product_images?: string[] | string;
    key_attributes?: string;
    packaging_details?: string; // WYSIWYG, HTML content
    port?: string;
    lead_time?: string;
    lead_time_steps?: string; // WYSIWYG, HTML content
    packing_images?: string[];
    exhibition_images?: string[];
    exhibition_description?: string;
    certificates?: string;
    faqs?: string;
    important_attributes?: string; // WYSIWYG, HTML content
    packaging_info?: string; // WYSIWYG, HTML content
    product_pdf?: string; // PDF URL
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
    }>;
  };
}

export interface WordPressProject {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  slug: string;
  featured_media: number;
  acf: {
    location?: string;
    temperature?: string;
    capacity?: string;
    date?: string;
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
    }>;
  };
}

export interface WordPressPartner {
  id: number;
  date: string;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  acf: {
    cover_image?: string; // New field
    industry?: string;
    tags?: string;
    gallery?: string[] | string; // Can be array of URLs or IDs
    is_aerospace_featured?: boolean;
    website?: string;
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
    }>;
  };
}

// ... (existing code)

export function transformWordPressPartner(wpPartner: WordPressPartner): Partner {
  const thumbnail = getFeaturedImage(wpPartner);

  // Replace localhost URLs with production URL
  const replaceLocalhost = (url: string): string => {
    return url.replace(/http:\/\/xinzhandian\.local/g, 'http://huaxiascm.com')
              .replace(/http:\/\/45\.114\.124\.25/g, 'http://huaxiascm.com');
  };

  // Process content to handle lazy loading and fix URLs
  let processedContent = wpPartner.content?.rendered || '';

  // Fix: Replace data-src with src for lazy-loaded images
  processedContent = processedContent.replace(/<img([^>]*?)data-src="([^"]+)"([^>]*?)>/gi, (match, before, src, after) => {
    return `<img${before}src="${replaceLocalhost(src)}"${after}>`;
  });

  // Fix: Replace data-srcset with srcset
  processedContent = processedContent.replace(/<img([^>]*?)data-srcset="([^"]+)"([^>]*?)>/gi, (match, before, srcset, after) => {
    return `<img${before}srcset="${replaceLocalhost(srcset)}"${after}>`;
  });

  // Fix: Replace lazyload src placeholders (data:image/svg+xml) with actual images
  processedContent = processedContent.replace(/<img([^>]*?)src="data:image\/svg\+[^"]*?"([^>]*?)>/gi, (match, before, after) => {
    return `<img${before}${after}>`;
  });

  // Fix: Replace all localhost URLs in content
  processedContent = replaceLocalhost(processedContent);

  // Try to find first image in content if no other images exist
  let contentImage = '';
  const srcMatch = processedContent.match(/<img[^>]+src="([^">]+)"/);
  if (srcMatch) {
    contentImage = srcMatch[1];
  }

  // Priority: ACF Cover Image > Featured Image > First Content Image > Placeholder
  const image = wpPartner.acf.cover_image || (thumbnail ? replaceLocalhost(thumbnail) : '') || contentImage || '/images/placeholder-client.jpg';

  // Parse gallery
  let gallery: string[] = [];
  if (Array.isArray(wpPartner.acf.gallery)) {
    gallery = wpPartner.acf.gallery.map((img: any) => {
      const imgUrl = typeof img === 'string' ? img : (img.url || img.source_url || '');
      return toWebPUrl(replaceLocalhost(imgUrl));
    });
  } else if (typeof wpPartner.acf.gallery === 'string') {
    gallery = [toWebPUrl(replaceLocalhost(wpPartner.acf.gallery))];
  } else {
    // If no gallery, use main image as single gallery item
    gallery = [toWebPUrl(replaceLocalhost(image))];
  }

  // Parse tags
  const tags = wpPartner.acf.tags
    ? wpPartner.acf.tags.split(/[,，]/).map(t => t.trim()).filter(t => t.length > 0)
    : [];

  let content = processedContent;

  // Clean up content: Remove figcaptions (which often contain camera metadata)
  content = content.replace(/<figcaption.*?<\/figcaption>/gs, '');

  // Clean up content: Remove legacy template headings
  content = content.replace(/<h3[^>]*>Project Challenge.*?<\/h3>/gs, '');
  content = content.replace(/<h3[^>]*>Solution Provided.*?<\/h3>/gs, '');
  content = content.replace(/<h3[^>]*>On-Site Gallery.*?<\/h3>/gs, '');
  content = content.replace(/<p[^>]*>.*?Introduction.*?<\/p>/gs, ''); // Potential placeholder residue

  // Clean up content: Remove fixed width/height attributes from images to allow full-width CSS
  content = content.replace(/(<img[^>]+)width="[^"]+"([^>]*>)/gi, '$1$2');
  content = content.replace(/(<img[^>]+)height="[^"]+"([^>]*>)/gi, '$1$2');

  // CRITICAL FIX: Force browser to download High-Res image by rewriting 'sizes' attribute
  // The editor defaults to "300px" which makes full-width images blurry/small.
  // We replace any sizes="..." with sizes="100vw" (Full Viewport Width)
  content = content.replace(/sizes="[^"]*"/gi, 'sizes="100vw"');

  // Convert all images in content to WebP format
  content = content.replace(/src="(http[^"]+\.(jpg|jpeg|png))"/gi, (match, url) => {
    return `src="${url.replace(/\.(jpg|jpeg|png)$/i, '.webp')}"`;
  });
  content = content.replace(/srcset="([^"]+)"/gi, (match, srcset) => {
    return `srcset="${srcset.replace(/\.(jpg|jpeg|png)/gi, '.webp')}"`;
  });

  return {
    id: wpPartner.slug,
    name: wpPartner.title.rendered,
    industry: wpPartner.acf.industry || 'General',
    website: wpPartner.acf.website || '#',
    image: toWebPUrl(replaceLocalhost(image)) as string,
    tags: tags,
    gallery: gallery,
    isAerospaceFeatured: wpPartner.acf.is_aerospace_featured || false,
    content: content
  };
}

export interface Partner {
  id: string;
  name: string;
  industry: string;
  website: string;
  image: string;
  tags: string[];
  gallery: string[];
  isAerospaceFeatured: boolean;
  content: string;
}

export interface WordPressPost {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  slug: string;
  date: string;
  modified: string;
  featured_media: number;
  acf: {
    subtitle?: string;
    category?: string;
    read_time?: string;
    hero_image?: string;
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
    }>;
  };
}

export function transformWordPressPost(wpPost: WordPressPost): Post {
  const date = new Date(wpPost.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Handle hero_image: if it's a string (URL), use it. If it's undefined/null, fallback to featured image.
  // Note: Standard ACF Image field 'return_format' => 'url' returns a string.
  const heroImage = wpPost.acf?.hero_image || getFeaturedImage(wpPost) || "https://placehold.co/800x400/003366/ffffff?text=News";

  return {
    id: wpPost.slug,
    title: wpPost.title.rendered,
    content: wpPost.content.rendered,
    excerpt: wpPost.acf?.subtitle || stripHtml(wpPost.excerpt.rendered).substring(0, 150) + "...",
    date: date,
    image: heroImage,
    category: wpPost.acf?.category || "company",
    readTime: wpPost.acf?.read_time || "3 min read",
    modified: wpPost.modified,
  };
}

export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  date: string;
  modified: string;
  image: string;
  category: string;
  readTime: string;
}

export interface WordPressPage {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  slug: string;
  featured_media: number;
  acf: {
    subtitle?: string;
    hero_image?: string;
    title?: string;
    description?: string;
    products?: Array<{
      id: string;
      name: string;
      description: string;
      image: string;
      link?: string;
      specs?: Array<{
        spec: string;
      }>;
      variants?: Array<{
        name: string;
        specs?: Array<{
          spec: string;
        }>;
        image: string;
      }>;
    }>;
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
    }>;
  };
}

const WORDPRESS_API_URL = import.meta.env.WORDPRESS_API_URL || 'http://localhost:8888/wp-json/wp/v2';

async function fetchWordPressAPI<T>(endpoint: string): Promise<T | null> {
  try {
    const response = await fetchWithTimeout(
      () => fetch(`${WORDPRESS_API_URL}${endpoint}`, {
        headers: getAuthHeaders()
      }),
      30000
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error fetching from WordPress API: ${endpoint}`, error);
    return null;
  }
}

export async function getProducts(): Promise<WordPressProduct[]> {
  return cachedFetch(
    'products',
    () => fetchWordPressAPI<WordPressProduct[]>('/products?per_page=100&_embed&orderby=date&order=asc'),
    5 * 60 * 1000
  ).then(products => products || []);
}

export async function getProductBySlug(slug: string): Promise<WordPressProduct | null> {
  const products = await fetchWordPressAPI<WordPressProduct[]>(
    `/products?slug=${slug}&_embed`
  );
  return products && products.length > 0 ? products[0] : null;
}

export async function getProductById(id: number): Promise<WordPressProduct | null> {
  const product = await fetchWordPressAPI<WordPressProduct>(
    `/products/${id}?_embed`
  );
  return product;
}

export async function getProjects(): Promise<WordPressProject[]> {
  return cachedFetch(
    'projects',
    () => fetchWordPressAPI<WordPressProject[]>('/projects?per_page=100&_embed'),
    5 * 60 * 1000
  ).then(projects => projects || []);
}

export async function getProjectBySlug(slug: string): Promise<WordPressProject | null> {
  const projects = await fetchWordPressAPI<WordPressProject[]>(
    `/projects?slug=${slug}&_embed`
  );
  return projects && projects.length > 0 ? projects[0] : null;
}

export async function getPartners(): Promise<WordPressPartner[]> {
  return cachedFetch(
    'partners',
    () => fetchWordPressAPI<WordPressPartner[]>('/partners?per_page=100&_embed'),
    5 * 60 * 1000
  ).then(partners => partners || []);
}

export async function getPartnerBySlug(slug: string): Promise<WordPressPartner | null> {
  const partners = await getPartners();
  return partners.find(p => p.slug === slug) || null;
}

export async function getPosts(): Promise<WordPressPost[]> {
  return cachedFetch(
    'posts',
    () => fetchWordPressAPI<WordPressPost[]>('/posts?per_page=100&_embed'),
    5 * 60 * 1000
  ).then(posts => posts || []);
}

export async function getPostBySlug(slug: string): Promise<WordPressPost | null> {
  const posts = await fetchWordPressAPI<WordPressPost[]>(
    `/posts?slug=${slug}&_embed`
  );
  return posts && posts.length > 0 ? posts[0] : null;
}

/**
 * Get related products based on the same category
 * @param currentProductSlug - slug of the current product to exclude
 * @param category - category to match
 * @param limit - maximum number of related products to return (default: 4)
 */
export async function getRelatedProducts(
  currentProductSlug: string,
  category: string,
  limit: number = 4
): Promise<WordPressProduct[]> {
  const allProducts = await getProducts();

  // Filter: same category, exclude current product
  const related = allProducts
    .filter(p => p.acf.category === category && p.slug !== currentProductSlug)
    .slice(0, limit);

  return related;
}

/**
 * Get related posts based on the same category, sorted by date
 * Falls back to latest posts if no same-category posts exist
 * @param currentPostSlug - slug of the current post to exclude
 * @param category - category to match
 * @param limit - maximum number of related posts to return (default: 3)
 */
export async function getRelatedPosts(
  currentPostSlug: string,
  category: string,
  limit: number = 3
): Promise<WordPressPost[]> {
  const allPosts = await getPosts();

  // Filter: same category, exclude current post
  const sameCategoryPosts = allPosts
    .filter(p => p.acf?.category === category && p.slug !== currentPostSlug);

  // Sort by date (newest first)
  sameCategoryPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // If we have enough same-category posts, return them
  if (sameCategoryPosts.length >= limit) {
    return sameCategoryPosts.slice(0, limit);
  }

  // Otherwise, fill with other posts (excluding current post)
  const otherPosts = allPosts
    .filter(p => p.slug !== currentPostSlug && !sameCategoryPosts.some(s => s.slug === p.slug))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return [...sameCategoryPosts, ...otherPosts].slice(0, limit);
}

export async function getPage(slug: string): Promise<WordPressPage | null> {
  const pages = await fetchWordPressAPI<WordPressPage[]>(
    `/pages?slug=${slug}&_embed`
  );
  return pages && pages.length > 0 ? pages[0] : null;
}

export function getFeaturedImage(
  post: WordPressProduct | WordPressProject | WordPressPartner | WordPressPost | WordPressPage
): string | null {
  if (post._embedded?.['wp:featuredmedia']?.[0]) {
    return post._embedded['wp:featuredmedia'][0].source_url;
  }
  return null;
}

export function stripHtml(html: string): string {
  if (!html) return "";
  return html.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim();
}

export function transformWordPressProduct(wpProduct: WordPressProduct): Product {
  const validation = validateWordPressProduct(wpProduct);
  if (!validation.success) {
    console.error('[Validation] Product validation failed:', validation.errors);
    throw new Error(`Invalid product data: ${validation.errors?.join(', ')}`);
  }

  return {
    id: wpProduct.slug,
    name: wpProduct.title.rendered,
    category: wpProduct.acf.category || 'tanks',
    model: wpProduct.acf.capacity || '',
    image: getFeaturedImage(wpProduct) ||
      (Array.isArray(wpProduct.acf.product_images) && wpProduct.acf.product_images.length > 0
        ? (typeof wpProduct.acf.product_images[0] === 'string'
          ? wpProduct.acf.product_images[0]
          : ((wpProduct.acf.product_images[0] as any).url || (wpProduct.acf.product_images[0] as any).source_url || ''))
        : (typeof wpProduct.acf.product_images === 'string' ? wpProduct.acf.product_images : null)) ||
      'https://placehold.co/600x400/003366/ffffff?text=Product',
    images: Array.isArray(wpProduct.acf.product_images)
      ? wpProduct.acf.product_images.map((img: any) => typeof img === 'string' ? img : (img.url || img.source_url || ''))
      : (typeof wpProduct.acf.product_images === 'string'
        ? [wpProduct.acf.product_images]
        : [getFeaturedImage(wpProduct) || 'https://placehold.co/600x400/003366/ffffff?text=Product']),
    description: wpProduct.content.rendered, // Keep HTML
    specifications: wpProduct.acf.specifications || '', // WYSIWYG HTML
    features: wpProduct.acf.features || '', // WYSIWYG HTML
    applications: parseLines(wpProduct.acf.applications || ''),
    isHot: wpProduct.acf.is_hot || false,
    price: wpProduct.acf.price,
    minOrder: wpProduct.acf.min_order,
    keyAttributes: parseKeyValuePairs(wpProduct.acf.key_attributes || ''),
    packagingAndDelivery: {
      packagingDetails: wpProduct.acf.packaging_details, // WYSIWYG HTML
      port: wpProduct.acf.port,
      leadTime: wpProduct.acf.lead_time,
    },
    leadTimeSteps: wpProduct.acf.lead_time_steps || '', // WYSIWYG HTML
    productImages: Array.isArray(wpProduct.acf.product_images)
      ? wpProduct.acf.product_images.map((img: any) => typeof img === 'string' ? img : (img.url || img.source_url || ''))
      : (typeof wpProduct.acf.product_images === 'string' ? [wpProduct.acf.product_images] : []),
    packingImages: wpProduct.acf.packing_images,
    exhibitionImages: wpProduct.acf.exhibition_images,
    exhibitionDescription: wpProduct.acf.exhibition_description,
    certificates: parseCertificates(wpProduct.acf.certificates || ''),
    faqs: parseFAQs(wpProduct.acf.faqs || ''),
    importantAttributes: wpProduct.acf.important_attributes || '', // WYSIWYG HTML
    packagingInfo: wpProduct.acf.packaging_info || '', // WYSIWYG HTML
    pdf: wpProduct.acf.product_pdf || '',
  };
}

export interface Product {
  id: string;
  name: string;
  category: string;
  model: string;
  image: string;
  images: string[];
  description: string;
  specifications: string; // HTML from WYSIWYG
  features: string; // HTML from WYSIWYG
  applications: string[];
  isHot: boolean;
  price?: string;
  minOrder?: string;
  keyAttributes?: Array<{ label: string; value: string }>;
  packagingAndDelivery?: {
    packagingDetails?: string; // HTML from WYSIWYG
    port?: string;
    leadTime?: string;
  };
  leadTimeSteps?: string; // HTML from WYSIWYG
  productImages?: string[];
  packingImages?: string[];
  exhibitionImages?: string[];
  exhibitionDescription?: string;
  certificates?: Array<{ name: string; image: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  importantAttributes?: string; // HTML from WYSIWYG
  packagingInfo?: string; // HTML from WYSIWYG
  pdf?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  location: string;
  temperature: string;
  capacity: string;
  date: string;
  image: string;
}





export interface Page {
  id: string;
  title: string;
  content: string;
  subtitle: string;
  heroImage: string;
}

export interface WordPressCertificate {
  id: number;
  title: { rendered: string };
  featured_media: number;
  acf: {
    verification_link?: string;
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
    }>;
  };
}

export interface Certificate {
  id: string;
  title: string;
  image: string;
  verificationLink: string;
}

export interface WordPressProjectReality {
  id: number;
  title: { rendered: string };
  featured_media: number;
  acf: {
    location?: string;
    environment?: string;
    product?: string;
    client?: string;
    capacity?: string;
    temp_range?: string;
    osd_date?: string;
    display_order?: number;
    is_active?: boolean;
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
    }>;
  };
}

export interface ProjectReality {
  id: string;
  title: string;
  image: string;
  location: string;
  environment: string;
  product: string;
  client: string;
  capacity: string;
  tempRange: string;
  osdDate: string;
  displayOrder: number;
  isActive: boolean;
}

export interface WordPressTechnicalResource {
  id: number;
  title: { rendered: string };
  featured_media: number;
  acf: {
    model?: string;
    type?: string;
    format?: string;
    file_size?: string;
    download_file?: string;
    display_order?: number;
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
    }>;
  };
}

export interface TechnicalResource {
  id: string;
  title: string;
  image: string;
  model: string;
  type: string;
  format: string;
  fileSize: string;
  downloadFile: string;
  displayOrder: number;
}

export interface WordPressFactoryInfo {
  id: number;
  title: { rendered: string };
  acf: {
    video_url?: string;
    years?: number;
    countries_served?: number;
    staff_count?: number;
    engineer_count?: number;
  };
}

export interface FactoryInfo {
  id: string;
  title: string;
  videoUrl: string;
  years: number;
  countriesServed: number;
  staffCount: number;
  engineerCount: number;
}

export interface WordPressFactoryStat {
  id: number;
  title: { rendered: string };
  acf: {
    value?: string;
    unit?: string;
    label?: string;
    display_order?: number;
  };
}

export interface FactoryStat {
  id: string;
  title: string;
  value: string;
  unit: string;
  label: string;
  displayOrder: number;
}

export interface WordPressServiceStep {
  id: number;
  title: { rendered: string };
  acf: {
    step_title?: string;
    step_description?: string;
    step_icon?: string;
    display_order?: number;
  };
}

export interface ServiceStep {
  id: string;
  title: string;
  stepTitle: string;
  stepDescription: string;
  stepIcon: string;
  displayOrder: number;
}

export function transformWordPressCertificate(wpCertificate: WordPressCertificate): Certificate {
  return {
    id: wpCertificate.id.toString(),
    title: wpCertificate.title.rendered,
    image: getFeaturedImage(wpCertificate) || '/images/placeholder-certificate.jpg',
    verificationLink: wpCertificate.acf.verification_link || '',
  };
}

export function transformWordPressProjectReality(wpProject: WordPressProjectReality): ProjectReality {
  return {
    id: wpProject.id.toString(),
    title: wpProject.title.rendered,
    image: getFeaturedImage(wpProject) || 'https://placehold.co/800x600/003366/ffffff?text=Project',
    location: wpProject.acf.location || '',
    environment: wpProject.acf.environment || '',
    product: wpProject.acf.product || '',
    client: wpProject.acf.client || '',
    capacity: wpProject.acf.capacity || '',
    tempRange: wpProject.acf.temp_range || '',
    osdDate: wpProject.acf.osd_date || '',
    displayOrder: wpProject.acf.display_order || 0,
    isActive: wpProject.acf.is_active !== undefined ? wpProject.acf.is_active : true,
  };
}

export function transformWordPressTechnicalResource(wpResource: WordPressTechnicalResource): TechnicalResource {
  return {
    id: wpResource.id.toString(),
    title: wpResource.title.rendered,
    image: getFeaturedImage(wpResource) || '/images/placeholder-resource.jpg',
    model: wpResource.acf.model || '',
    type: wpResource.acf.type || 'Technical Drawing',
    format: wpResource.acf.format || 'PDF',
    fileSize: wpResource.acf.file_size || '',
    downloadFile: wpResource.acf.download_file || '',
    displayOrder: wpResource.acf.display_order || 0,
  };
}

export function transformWordPressFactoryInfo(wpInfo: WordPressFactoryInfo): FactoryInfo {
  return {
    id: wpInfo.id.toString(),
    title: wpInfo.title.rendered,
    videoUrl: wpInfo.acf.video_url || '/videos/factory.mp4',
    years: wpInfo.acf.years || 20,
    countriesServed: wpInfo.acf.countries_served || 50,
    staffCount: wpInfo.acf.staff_count || 200,
    engineerCount: wpInfo.acf.engineer_count || 30,
  };
}

export function transformWordPressFactoryStat(wpStat: WordPressFactoryStat): FactoryStat {
  return {
    id: wpStat.id.toString(),
    title: wpStat.title.rendered,
    value: wpStat.acf.value || '',
    unit: wpStat.acf.unit || '',
    label: wpStat.acf.label || '',
    displayOrder: wpStat.acf.display_order || 0,
  };
}

export function transformWordPressServiceStep(wpStep: WordPressServiceStep): ServiceStep {
  return {
    id: wpStep.id.toString(),
    title: wpStep.title.rendered,
    stepTitle: wpStep.acf.step_title || '',
    stepDescription: wpStep.acf.step_description || '',
    stepIcon: wpStep.acf.step_icon || 'DraftingCompass',
    displayOrder: wpStep.acf.display_order || 0,
  };
}

export async function getCertificates(): Promise<WordPressCertificate[]> {
  return cachedFetch(
    'certificates',
    () => fetchWordPressAPI<WordPressCertificate[]>('/certificates?per_page=100&_embed'),
    5 * 60 * 1000
  ).then(certificates => certificates || []);
}

export async function getProjectRealities(): Promise<WordPressProjectReality[]> {
  return cachedFetch(
    'project-realities',
    () => fetchWordPressAPI<WordPressProjectReality[]>('/project-realities?per_page=100&_embed'),
    5 * 60 * 1000
  ).then(realities => realities || []);
}

export async function getTechnicalResources(): Promise<WordPressTechnicalResource[]> {
  return cachedFetch(
    'technical-resources',
    () => fetchWordPressAPI<WordPressTechnicalResource[]>('/technical-resources?per_page=100&_embed'),
    5 * 60 * 1000
  ).then(resources => resources || []);
}

export async function getFactoryInfo(): Promise<WordPressFactoryInfo | null> {
  const infos = await fetchWordPressAPI<WordPressFactoryInfo[]>('/factory-info?per_page=1&_embed');
  return infos && infos.length > 0 ? infos[0] : null;
}

export async function getFactoryStats(): Promise<WordPressFactoryStat[]> {
  return cachedFetch(
    'factory-stats',
    () => fetchWordPressAPI<WordPressFactoryStat[]>('/factory-stats?per_page=100'),
    5 * 60 * 1000
  ).then(stats => stats || []);
}

export async function getServiceSteps(): Promise<WordPressServiceStep[]> {
  return cachedFetch(
    'service-steps',
    () => fetchWordPressAPI<WordPressServiceStep[]>('/service-steps?per_page=100'),
    5 * 60 * 1000
  ).then(steps => steps || []);
}
