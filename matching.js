// Fake lost items from the public reports
const lostItems = [
    {
        ref: 'LI-2024-001245',
        title: 'هاتف آيفون 14 برو',
        description: 'آيفون 14 برو ماكس - لون أسود - حالة ممتازة',
        location: 'مركز الرياض بارك التجاري',
        date: '2024/12/09'
    },
    {
        ref: 'LI-2024-001248',
        title: 'مفاتيح سيارة تويوتا',
        description: 'مفاتيح سيارة تويوتا كامري مع ريموت',
        location: 'حديقة الملك عبدالله',
        date: '2024/12/04'
    },
    {
        ref: 'LI-2024-001250',
        title: 'محفظة جلدية بنية',
        description: 'محفظة جلدية بنية تحتوي على بطاقات وهوية',
        location: 'مول العرب',
        date: '2024/12/08'
    },
    {
        ref: 'LI-2024-001252',
        title: 'جواز سفر سعودي',
        description: 'جواز سفر سعودي باللون الأخضر',
        location: 'مطار الملك خالد',
        date: '2024/12/06'
    },
    {
        ref: 'LI-2024-001254',
        title: 'سامسونج جالاكسي S23',
        description: 'هاتف سامسونج جالاكسي S23 أسود',
        location: 'جامعة الملك سعود',
        date: '2024/12/10'
    },
    {
        ref: 'LI-2024-001256',
        title: 'حقيبة ظهر سوداء',
        description: 'حقيبة ظهر سوداء تحتوي على لابتوب وكتب',
        location: 'مكتبة جرير',
        date: '2024/12/07'
    },
    {
        ref: 'LI-2024-001258',
        title: 'محفظة نسائية حمراء',
        description: 'محفظة نسائية حمراء صغيرة',
        location: 'مطعم نارسيس',
        date: '2024/12/05'
    }
];

// Select a random item
const randomItem = lostItems[Math.floor(Math.random() * lostItems.length)];

// Update the page with the matched item
document.getElementById('itemRef').textContent = `رقم المرجع: ${randomItem.ref}`;
document.getElementById('itemTitle').textContent = randomItem.title;
document.getElementById('itemDescription').textContent = randomItem.description;
document.getElementById('itemLocation').textContent = randomItem.location;
document.getElementById('itemDate').textContent = randomItem.date;

// Store the matched item in sessionStorage for the chat page
sessionStorage.setItem('matchedItem', JSON.stringify(randomItem));
