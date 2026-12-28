import food1 from "./imagesCards/Cusines_1.png"
import food2 from "./imagesCards/Cusines_2.png"
import food3 from "./imagesCards/Cusines_3.png"
import diet1 from "./imagesCards/Diet_1.png"
import diet2 from "./imagesCards/Diet_2.png"
import diet3 from "./imagesCards/Diet_3.png"
import bread1 from "./imagesCards/Bakery_1.png"
import bread2 from "./imagesCards/Bakery_2.png"
import bread3 from "./imagesCards/Bakery_3.png"
import fullStar from "./imagesCards/ЗакрашеннаяЗвездочка.png"
import emptyStar from "./imagesCards/БезЦветаЗвездочка.png"


export const food = [
    {
        img: food1,
        text: "Thai",
        name: "Thai Basil Tofu Stir Fry",
        price: 123,
        time: 30,
        level: "Super Dry",
        comments: 35,
        likes: 55,
        star1: fullStar, star2: fullStar, star3: fullStar, star4: fullStar, star5: emptyStar
    },
      {
        img: food2,
        text: "Chines",
        name: "Kung Pao Shrimp",
        price: 123,
        time: 30,
        level: "Super Dry",
        comments: 35,
        likes: 55,
        star1: fullStar, star2: fullStar, star3: fullStar, star4: fullStar, star5: emptyStar
    },
      {
        img: food3,
        text: "Mexican",
        name: "Mexican Chicken",
        price: 123,
        time: 40,
        level: "Super Dry",
        comments: 80,
        likes: 100,
        star1: fullStar, star2: fullStar, star3: fullStar, star4: fullStar, star5: fullStar
    },
    
]

export const diet = [
    {
        img: diet1,
        name: "Egg White Bites",
        price: 123,
        time: 10,
        level: "Super Easy",
        comments: 80,
        likes: 100,
        star1: fullStar, star2: fullStar, star3: fullStar, star4: fullStar, star5: fullStar
    },
     {
        img: diet2,
        name: "Greek Faro salad",
        price: 123,
        time: 15,
        level: "Super Dry",
        comments: 80,
        likes: 100,
        star1: fullStar, star2: fullStar, star3: fullStar, star4: fullStar, star5: fullStar
    },
     {
        img: diet3,
        name: "Mediterranian Diet Snack",
        price: 123,
        time: 30,
        level: "Super Dry",
        comments: 80,
        likes: 100,
        star1: fullStar, star2: fullStar, star3: fullStar, star4: fullStar, star5: fullStar
    },
]



// выпечка
export const bread = [
    {
        img: bread1,
        name: "Cookies Set",
        price: 123,
        time: 25,
        level: "Super Dry",
        comments: 35,
        likes: 60,
        star1: fullStar, star2: fullStar, star3: fullStar, star4: fullStar, star5: emptyStar
    },
        {
        img: bread2,
        name: "Chocolate Cupcake",
        price: 123,
        time: 40,
        level: "Super Dry",
        comments: 52,
        likes: 110,
        star1: fullStar, star2: fullStar, star3: fullStar, star4: fullStar, star5: emptyStar
    },
        {
        img: bread3,
        name: "Oat Bread",
        price: 123,
        time: 60,
        level: "Super Dry",
        comments: 38,
        likes: 75,
        star1: fullStar, star2: fullStar, star3: fullStar, star4: fullStar, star5: emptyStar
    },
]