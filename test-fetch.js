
async function fetchProduct() {
    try {
        const response = await fetch('http://xinzhandian.local/wp-json/wp/v2/products?per_page=1&_embed');
        if (!response.ok) {
            console.error('Failed to fetch:', response.status, response.statusText);
            return;
        }
        const data = await response.json();
        if (data.length > 0) {
            const product = data[0];
            console.log('Product ID:', product.id);
            console.log('Slug:', product.slug);

            // Check featured media
            if (product._embedded && product._embedded['wp:featuredmedia']) {
                console.log('Featured Media URL:', product._embedded['wp:featuredmedia'][0].source_url);
            } else {
                console.log('No featured media found in _embedded');
            }

            // Check ACF product images
            if (product.acf && product.acf.product_images) {
                console.log('ACF Product Images:', JSON.stringify(product.acf.product_images, null, 2));
            } else {
                console.log('No ACF product images found');
            }
        } else {
            console.log('No products found');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

fetchProduct();
