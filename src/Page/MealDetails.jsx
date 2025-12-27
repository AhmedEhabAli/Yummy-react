import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GetMealDetails } from "../Services/MealDetails";

export default function MealDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [ingredients, setIngredients] = useState([]);

  async function showMealDetails() {
    const response = await GetMealDetails(id);
    if (response.meals) {
      setMeal(response.meals[0]);
    }
  }

  function getIngredients() {
    const arr = Array.from({ length: 20 }, (_, i) => {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        return { ingredient, measure };
      }
      return null;
    }).filter(Boolean);

    setIngredients(arr);
  }

  useEffect(() => {
    showMealDetails();
  }, [id]);

  useEffect(() => {
    if (meal) {
      getIngredients();
    }
  }, [meal]);

  if (!meal) {
    return;
  }

  return (
    <div className="p-8">
      <h1 className="text-5xl font-semibold mb-4">{meal.strMeal}</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        <div>
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="rounded-xl mb-3"
          />

          <a
            href={meal.strYoutube}
            target="_blank"
            rel="noreferrer"
            className="py-2 px-3 bg-red-500 text-white rounded-lg mr-2"
          >
            Youtube
          </a>

          <a
            href={meal.strSource}
            target="_blank"
            rel="noreferrer"
            className="py-2 px-3 bg-green-500 text-white rounded-lg"
          >
            Source
          </a>
        </div>

        <p className="font-semibold">{meal.strInstructions}</p>

        <div className="bg-white p-4 inline-block border rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Ingredients</h2>
          {ingredients.map((ing, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b border-gray-400/30"
            >
              <span>{ing.ingredient}</span>
              <span>{ing.measure}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
