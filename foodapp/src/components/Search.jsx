import { useEffect, useState } from "react";
import styles from './search.module.css'; 

export default function Search({foodData,setFoodData}) {
    const [query, setQuery] = useState("pizza");
    const URL="https://api.spoonacular.com/recipes/complexSearch";
    const API_KEY="ff246135c95d45eeb2bcad2e63a064df";
  
    // useEffect(() => {
    //     async function fetchFood() {
    //         const res=  await fetch(`${URL}?query=${query}&apiKey=${API_KEY}`);
    //         const data= await res.json();
    //         setFoodData(data.results);
    //     }
    //     fetchFood()
    // }, []);
        // saved into local storage to reduce the live api calls
    useEffect(() => {
        const savedPizzaData =localStorage.getItem('pizza_info');

        if(savedPizzaData && savedPizzaData !== "undefined")
        {
            console.log("Getting saved data");
            setFoodData(JSON.parse(savedPizzaData));
        }
        else{
        async function fetchFood() {
            const res=  await fetch(`${URL}?query=${query}&apiKey=${API_KEY}`);
            const data= await res.json();
            setFoodData(data.results);
            console.log("Getting live data");
            localStorage.setItem("pizza_info",JSON.stringify(data.results));
        }
        fetchFood();
        }
        }, [query]);

    return (
        <div className={styles.searchContainer}>
            <input className={styles.input} value={query} onChange={(e) => setQuery(e.target.value)} type="Search" />
        </div>
    )
}