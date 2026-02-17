
async function fetchProduct() {
    try {
        const response = await fetch('http://xinzhandian.local/wp-json/wp/v2/products?per_page=1&_embed');
        const data = await response.json();
        if (data.length > 0) {
            const product = data[0];
            console.log('Product ID:', product.id);

            const fields = [
                'features',
                'specifications',
                'important_attributes',
                'packaging_details',
                'packaging_info',
                'lead_time_steps'
            ];

            fields.forEach(field => {
                const content = product.acf[field];
                console.log(`\n\n--- Field: ${field} (Length: ${content ? content.length : 0}) ---`);
                if (content) {
                    console.log(content);
                } else {
                    console.log('[EMPTY]');
                }
            });

            console.log(`\n\n--- Standard Content (Length: ${product.content.rendered.length}) ---`);
            console.log(product.content.rendered || '[EMPTY]');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

fetchProduct();
