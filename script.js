const cigarettes = [

    {
        brand: "Marlboro Red",
        country: "USA",
        nicotine: "0.8 mg",
        tar: "10 mg"
    },

    {
        brand: "Marlboro Gold",
        country: "USA",
        nicotine: "0.6 mg",
        tar: "8 mg"
    },

    {
        brand: "Camel Blue",
        country: "USA",
        nicotine: "0.7 mg",
        tar: "9 mg"
    },

    {
        brand: "Winston",
        country: "USA",
        nicotine: "0.7 mg",
        tar: "8 mg"
    },

    {
        brand: "Lucky Strike",
        country: "USA",
        nicotine: "0.8 mg",
        tar: "10 mg"
    },

    {
        brand: "Pall Mall",
        country: "USA",
        nicotine: "0.7 mg",
        tar: "9 mg"
    },

    {
        brand: "Esse",
        country: "South Korea",
        nicotine: "0.3 mg",
        tar: "3 mg"
    },

    {
        brand: "Mevius",
        country: "Japan",
        nicotine: "0.5 mg",
        tar: "6 mg"
    },

    {
        brand: "Parliament",
        country: "USA",
        nicotine: "0.8 mg",
        tar: "10 mg"
    },

    {
        brand: "Chesterfield",
        country: "USA",
        nicotine: "0.7 mg",
        tar: "9 mg"
    }

];

const cards = document.getElementById("cards");

function display(list) {

    cards.innerHTML = "";

    list.forEach(cig => {

        cards.innerHTML += `
        <div class="card">

            <h2>${cig.brand}</h2>

            <p><strong>Country:</strong> ${cig.country}</p>

            <p><strong>Nicotine:</strong> ${cig.nicotine}</p>

            <p><strong>Tar:</strong> ${cig.tar}</p>

        </div>
        `;

    });

}

display(cigarettes);

document.getElementById("search").addEventListener("keyup", function () {

    const keyword = this.value.toLowerCase();

    const filtered = cigarettes.filter(cig =>
        cig.brand.toLowerCase().includes(keyword)
    );

    display(filtered);

});