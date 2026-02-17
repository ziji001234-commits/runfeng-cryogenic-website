async function fetchProducts() {
    try {
        const response = await fetch('http://xinzhandian.local/wp-json/wp/v2/products?per_page=10&_embed');
        const products = await response.json();

        console.log(`Fetched ${products.length} products`);

        products.forEach(p => {
            console.log('------------------------------------------------');
            console.log(`ID: ${p.id}`);
            console.log(`Name: ${p.title.rendered}`);
            console.log(`Featured Media ID: ${p.featured_media}`);

            const hasEmbeddedMedia = p._embedded && p._embedded['wp:featuredmedia'] && p._embedded['wp:featuredmedia'][0];
            console.log(`Has Embedded Media: ${!!hasEmbeddedMedia}`);
            if (hasEmbeddedMedia) {
                console.log(`Featured Image URL: ${p._embedded['wp:featuredmedia'][0].source_url}`);
            }

            console.log(`ACF Product Images:`, JSON.stringify(p.acf.product_images, null, 2));
        });

    } catch (error) {
        console.error('Error fetching products:', error);
    }
}

fetchProducts();
