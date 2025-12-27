import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { GetAllCategories } from "../Services/AllCategories";

export default function Home() {
  const { category } = useParams();
  const [getMeal, setGetMeal] = useState([]);

  async function showMeal() {
    const response = await GetAllCategories(category);
    if (response.meals) {
      setGetMeal(response.meals);
    }
  }

  useEffect(() => {
    showMeal();
  }, [category]);

  return (
    <>
      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-15 mt-20">
        {getMeal.map((meal) => (
          <div
            key={meal.idMeal}
            className="flex flex-col justify-center items-center bg-white p-15 pb-4 rounded-4xl group hover:scale-105 hover:shadow-xl duration-300 transition-all  "
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="rounded-full w-full group-hover:rotate-360 duration-700 transition-all drop-shadow-xl -translate-y-20"
            />
            <h3 className="-mt-13">{meal.strMeal}</h3>

            <button className="bg-green-600 py-2 px-4 text-slate-100 rounded-full hover:bg-green-800 duration-300 transition-all hover:scale-105 mt-1">
              <Link to={`/mealdetails/${meal.idMeal}`}>View Recipe</Link>
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
