// let obj = {}
// let newObj = new Object()

// console.log(obj);
// console.log(newObj);

let user = {name: "Fadil", age: 17}

user.name = "Altynai"
user["age"] = "16";

user.student = false;
delete user.name

console.log(user.name);
console.log(user);

let admin = {
    name: "Esterbek",
    age: 17,
    address: {
        street: "Manas",
        number:148,
    }
}

admin.address.street = "chuy"
admin. address. sity = "Biskek"

delete admin.address.number

// console.log(admin);

let user1 = {
    name: "Abdynur",
    age: 15
}

let about = {
    city: "Chui",
    student: false,
    ...user1
}


console.log(about);

let item = document.querySelector(".item")

item.innerHTML = `<div>
    <h1>${about.name}</h1>
    <p>15</p>
</div>`

let product = [
    {
        title: "BAnan",
        print: 100,
        Image: "https://upload.wikimedia.org/wikipedia/commons/8/87/Bananes_%28baie_dHalong_terrestre%29_%284369177548%29.jpg"
    },
    {
        title: "Darbyz",
        print: 20,
        Image: "https://happypen-photos.s3.eu-north-1.amazonaws.com/355958/arbuz-1kg-ukraina0"
    },
    {
        title: "Mandarin",
        print: 100,
        Image: "https://m.dom-eda.com/uploads/images/catalog/item/53275a4f46/c4f7252f9e_500.jpg"
    },
    {
        title: "Алча",
        print: 212,
        Image: "https://upload.wikimedia.org/wikipedia/commons/1/14/Prunus_cerasifera_ukr._-_alycha_ukraine_08-2008.jpg"
    },
    {
        title: "Америка",
        print: 312,
        Image: "https://www.onetwotrip.com/ru/blog/static/images/natural-beauty-of-united-states/grand-canyon-national-park.jpg"
    }, 
    {
        title: "ChatGPT",
        print: 412,
        Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/ChatGPT-Logo.svg/1280px-ChatGPT-Logo.svg.png"
    }, 
    {
        title: "Telegram",
        print: 545,
        Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Telegram_2019_Logo.svg/1280px-Telegram_2019_Logo.svg.png"
    }, 
    {
        title: "MBANK",
        print: 100,
        Image: "https://play-lh.googleusercontent.com/xf5_bSz5pNxQHd2K9yig3wM8LAaDigaLhMWdjsVKwSPW0CoyFXoJNUr7Iix1hzTgyg0=w480-h960-rw"
    }, 
    {
        title: "Google",
        print: 1000,
        Image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1280px-Google_%22G%22_logo.svg.png"
    }, 
    {
        title: "Фото ос",
        print: 2000,
        Image: "https://насекомых.net/upload/cssinliner_webp/iblock/488/bolshaya-osa-foto.webp"
    }, 
    {
        title: "Xiaomi Redmi",
        print: 15790,
        Image: "https://www.myphone.kg/cache/files/13172.jpg_w800_h800_resize.jpg?t=1751542609"
    },
]

let result = document.querySelector(".result")

result.innerHTML = product.map((card) => {
    return `<div>
               <p>${card.title}</p>
               <div class="discount">
                  <h3>15%</h3>
                  <img src="${card.Image}" alt="${card.title}">
                   <div class="ok">
                     <p>${card.print}</p>
                      <button class="btn1">купить</button>
                   </div>
               </div>
            </div>`
})