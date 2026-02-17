
async function fetchProduct() {
    try {
        const response = await fetch('http://xinzhandian.local/wp-json/wp/v2/products?per_page=1&_embed');
        const data = await response.json();
        if (data.length > 0) {
            const product = data[0];
            console.log('Product ID:', product.id);

            const features = product.acf.features;
            const description = product.content.rendered;

            console.log('--- ACF Features (Length: ' + (features ? features.length : 0) + ') ---');
            if (features) {
                console.log(features.substring(0, 2000));
            } else {
                console.log('Features is empty/null');
            }

            console.log('\n\n--- Description (Length: ' + (description ? description.length : 0) + ') ---');
            if (description) {
                console.log(description.substring(0, 500));
            }
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

fetchProduct();
