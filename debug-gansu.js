
async function fetchPartner() {
    try {
        // 1. Fetch all partners to find "Gansu"
        const response = await fetch('http://xinzhandian.local/wp-json/wp/v2/partners?per_page=100');
        const partners = await response.json();

        const gansu = partners.find(p => p.title.rendered.includes('甘肃') || p.title.rendered.includes('酒泉'));

        if (gansu) {
            console.log(`Found Gansu: ID ${gansu.id}`);
            console.log('--- HTML Content ---');
            console.log(gansu.content.rendered);
            console.log('--- End HTML ---');
        } else {
            console.log('Gansu partner not found. Listing all titles:');
            partners.forEach(p => console.log(`${p.id}: ${p.title.rendered}`));
        }

    } catch (error) {
        console.error('Error:', error);
    }
}

fetchPartner();
