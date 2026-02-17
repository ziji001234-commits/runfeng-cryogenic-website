
async function fetchRawProduct() {
    try {
        // Fetch products
        const res = await fetch('http://xinzhandian.local/wp-json/wp/v2/products?per_page=1&_embed');
        const products = await res.json();

        if (products.length > 0) {
            const product = products[0];
            console.log('Product Name:', product.title.rendered);
            console.log('Slug:', product.slug);
            console.log('ACF Key Attributes (Raw):', product.acf.key_attributes);
            console.log('ACF Key Attributes Type:', typeof product.acf.key_attributes);

        } else {
            console.log('No products found.');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

fetchRawProduct();
