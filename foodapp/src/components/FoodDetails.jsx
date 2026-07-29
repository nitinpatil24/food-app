import { useEffect, useState } from "react";
import ItemList from "./ItemList";
import styles from './fooddetails.module.css'

export default function FoodDetails({ foodId }) {
    console.log({ foodId });
    const URL = `https://api.spoonacular.com/recipes/${foodId}/information`;
    const API_KEY2 = "ff246135c95d45eeb2bcad2e63a064df";
    const API_KEY = "aefaf93affda4d1b9da0cdaa9619b35e";
    const [food, setFood] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    // useEffect(() => {
    //     async function getRecepe() {
    //         const res = await fetch(`${URL}?apiKey=${API_KEY}`);
    //         const data = await res.json();
    //         setFood(data.results);
    //        console.log("Getting live data");
    //        localStorage.setItem("pizza_info",JSON.stringify(data.results));
    //     }
    //     getRecepe()
    // }, [foodId])
    //Get the saved data 
    useEffect(() => {
        const savedRecepe = localStorage.getItem(`${foodId}_info`);

        if (savedRecepe && savedRecepe !== "undefined") {
            console.log("Getting saved data");
            setFood(JSON.parse(savedRecepe));
            setIsLoading(false);
            console.log(savedRecepe);
        }
        else {
            async function getRecepe() {
                const res = await fetch(`${URL}?apiKey=${API_KEY}`);
                const data = await res.json();
                setFood(data);
                setIsLoading(false);
                console.log("Getting live data");
                localStorage.setItem(`${foodId}_info`, JSON.stringify(data));
            }
            getRecepe();
        }
    }, [foodId]);


    return (
        <div>
            <div className={styles.recepeCard}>
                <h1 className={styles.recepeName}>{food.title}</h1>
                <img className={styles.recepeImage} src={food.image} alt=""></img>
                <div className={styles.recepeDetails}>
                    <span>
                        <strong>
                            ⌚   {food.readyInMinutes} Minutes
                        </strong>
                    </span>
                    <span>
                        <strong>
                            👪 Serves {food.servings}
                        </strong>
                    </span>
                    <span>
                        <strong>
                            {food.vegetarian ? "🥕Vegetarian" : "🍗Non Vegetarian"}
                        </strong>
                    </span>
                    <span>
                        <strong>
                            {food.vegan ? "Vegan" : ""}
                        </strong>
                    </span>
                </div>
                <div>
                    <span>
                        <strong>
                            💲{food.pricePerServing / 100} Per Serving
                        </strong>
                    </span>
                </div>
                <h2>Ingredients</h2>
                <h2>
                    <ItemList food={food} isLoading={isLoading}/>
                </h2>
                <h2>Instructions</h2>
                <div className={styles.recepeinstructions}>
                    <ol>
                        {isLoading ?
                            (
                                <p>Loading</p>
                            ) : (
                                food.analyzedInstructions[0].steps.map((step) => (
                                    <li>{step.step}</li>
                                ))
                            )}
                    </ol>
                </div>
            </div>
        </div>
    )
}