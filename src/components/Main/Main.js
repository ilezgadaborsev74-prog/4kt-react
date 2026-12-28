import fb from "./img/facebook 1.png"
import yt from "./img/youtube 1.png"
import tw from "./img/twitter 1.png"
import pin from "./img/pinterest 1.png"
import clock from "./img/time.png"
import comment from "./img/comments.png"
import like from "./img/like.png"

import "./Main.css"

import { food, diet, bread } from "../../data"

// главная страница
function Main() {
    return (
        <div>
            <div className="banner">
                <div className="banner_content">
                <div>
                    <h2>Meat</h2>
                    <h1>Chicken</h1>
                </div>
                     <button>More</button>
                </div>
                <div className="banner_social">
                    <img src={fb}/>
                     <img src={yt}/>
                    <img src={tw}/>
                    <img src={pin}/>
                </div>
            </div>
            <div className="content_box">
                <div className="content_box_filter">
                    <h1>Filter Recipes</h1>
                    <div>
                        <h1>Diet</h1>
                        <p>Dairy Free</p>
                        <p className="green_p">Egg Free</p>
                      <p>Sugar Free</p>
                        <p>Gluten Free</p>
                    </div>
                    <div>
                        <h1>Allergies</h1>
                        <p>Glutten</p>
                        <p>Legumes</p>
                        <p>Grain</p>
                        <p>Fruite</p>
                    </div>
                    <div>
                    <h1>Cusine </h1>
                        <p>Asian</p>
                        <p>Italian</p>
                        <p>Chines</p>
                        <p>Thai</p>
                    </div>
                    <div>
                    <h1>Goals </h1>
                        <p className="green_p">Weight loss</p>
                        <p>Freshness</p>
                        <p>Activeness</p>
                        <p>Rich Nutritions</p>
                    </div>
                </div>
                <div className="content_box_cards">
                    <div className="content_box_navigation">
                        <a href="#">Home</a>
                         <a href="#">Explore</a>
                        <a href="#">Help</a>
                        <a href="#">Profile</a>
                  </div>
                    <div className="categoru_cards1">
                        <h1>Cusines</h1>
                        <div className="cards">
                            {food.map((item, i) => (
                            <div className="card" key={i}>
                                <div className="img_box">
                                     <img src={item.img}/>
                                    <h1>{item.text}</h1>
                                 </div>
                              
                                <div className="card_title">
                                     <div className="card_title_left">
                                        <h3>{item.name}</h3>
                                    </div>
                                    <div className="card_title_righr">
                                        <p>${item.price}</p>
                                  </div>
                                </div>
                                 <div className="card_time">
                                    <div>
                                        <img src={clock}/>
                                        <p>{item.time} minutes</p>
                                    </div>
                                     <p>{item.level}</p>
                                </div>
                                <div className="card_ocenks">
                                    <div className="card_ocenka_left">
                                        <img src={comment}/>
                                        <p>{item.comments}</p>
                                        <img className="like_png" src={like}/>
                                        <p>{item.likes}</p>
                                    </div>
                                    <div className="card_ocenka_right">
                                        <img src={item.star1}/>
                                        <img src={item.star2}/>
                                        <img src={item.star3}/>
                                        <img src={item.star4}/>
                                        <img src={item.star5}/>
                                    </div>
                                </div>
                            </div>
                            ))}
                        </div>
                    </div>
                     <div className="categoru_cards2">
                         <h1>Diet</h1>
                        <div className="cards">
                             {/* диетические */}
                            {diet.map((item, i) => (
                            <div className="card" key={i}>
                                <div className="img_box">
                                     <img src={item.img}/>
                                </div>
                              
                                <div className="card_title">
                                     <div className="card_title_left">
                                        <h3>{item.name}</h3>
                                    </div>
                                     <div className="card_title_righr">
                                         <p>${item.price}</p>
                                    </div>
                                </div>
                                <div className="card_time">
                                    <div>
                                        <img src={clock}/>
                                        <p>{item.time} minutes</p>
                                    </div>
                                    <p>{item.level}</p>
                                </div>
                                <div className="card_ocenks">
                                    <div className="card_ocenka_left">
                                        <img src={comment}/>
                                        <p>{item.comments}</p>
                                         <img className="like_png" src={like}/>
                                        <p>{item.likes}</p>
                                    </div>
                                    <div className="card_ocenka_right">
                                        <img src={item.star1}/>
                                        <img src={item.star2}/>
                                        <img src={item.star3}/>
                                        <img src={item.star4}/>
                                        <img src={item.star5}/>
                                    </div>
                              </div>
                            </div>
                            ))}
                        </div>
                    </div>
                    <div className="categoru_cards3">
                         <h1>Bakery</h1>
                        <div className="cards">
                            {bread.map((item, i) => (
                            <div className="card" key={i}>
                                <div className="img_box">
                                    <img src={item.img}/>
                                </div>
                              
                                <div className="card_title">
                                     <div className="card_title_left">
                                        <h3>{item.name}</h3>
                                    </div>
                                    <div className="card_title_righr">
                                        <p>${item.price}</p>
                                    </div>
                                </div>
                                <div className="card_time">
                                    <div>
                                        <img src={clock}/>
                                        <p>{item.time} minutes</p>
                                    </div>
                                    <p>{item.level}</p>
                                </div>
                                <div className="card_ocenks">
                                    <div className="card_ocenka_left">
                                        <img src={comment}/>
                                        <p>{item.comments}</p>
                                         <img className="like_png" src={like}/>
                                        <p>{item.likes}</p>
                                    </div>
                                    <div className="card_ocenka_right">
                                        <img src={item.star1}/>
                                        <img src={item.star2}/>
                                        <img src={item.star3}/>
                                        <img src={item.star4}/>
                                        <img src={item.star5}/>
                                    </div>
                                </div>
                            </div>
                            ))}
                        </div>
                    </div>
                 </div>
            </div>
        </div>
    )
}

export default Main