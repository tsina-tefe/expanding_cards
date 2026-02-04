const cards = [
    {
        title: 'Enjoy Life',
        image: "images/leino194-street-7467503_640.jpg",
        id: 1,
        status: 'active'
    },
    {
        title: 'See Nature',
        image: "images/shogun-nature-6517866_640.jpg",
        id: 2,
        status: ''
    },
    {
        title: 'Travel The World',
        image: "images/pexels-asphalt-1867667_640.jpg",
        id: 3,
        status: ''
    },
    {
        title: 'Witness The Extremes',
        image: "images/anncapictures-train-3758523_640.jpg",
        id: 4,
        status: ''
    },
    {
        title: 'Watch Miracles',
        image: "images/macroshutter-bullfrog-9728505_640.jpg",
        id: 5,
        status: ''
    },
]

rederCards();

function rederCards() {
    let html = '';
    cards.forEach((card) => {
        html += 
            `
                <div class="card ${card.status}" data-card-id="${card.id}"><img src="${card.image}" alt=""><h2 class="title">${card.title}</h2></div>
            `;
    });

    document.body.innerHTML = html;

    document.querySelectorAll('.card').forEach((card) => {
        card.addEventListener('click', () => {
            const cardId = card.dataset.cardId;
            
            cards.forEach((card) => {
                if(card.status === 'active') {
                    card.status = '';
                }
                if(card.id == cardId) {
                    card.status = 'active';
                }
            });
            console.log(card);
            rederCards();
        }); 
    });
}