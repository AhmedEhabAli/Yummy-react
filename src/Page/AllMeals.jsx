import { useEffect, useState } from "react";
import { GetAllMeals } from "../Services/AllMeals";
import { Link } from "react-router-dom";

export default function Allmeals() {
  const [getMeal, setGetMeal] = useState([]);

  async function showMeal() {
    const response = await GetAllMeals();
    if (response.meals) {
      setGetMeal(response.meals);
    }
  }
  useEffect(() => {
    showMeal();
  }, []);
  return (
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
          <div className="flex items-center text-emerald-600 gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m6.115 5.19.319 1.913A6 6 0 0 0 8.11 10.36L9.75 12l-.387.775c-.217.433-.132.956.21 1.298l1.348 1.348c.21.21.329.497.329.795v1.089c0 .426.24.815.622 1.006l.153.076c.433.217.956.132 1.298-.21l.723-.723a8.7 8.7 0 0 0 2.288-4.042 1.087 1.087 0 0 0-.358-1.099l-1.33-1.108c-.251-.21-.582-.299-.905-.245l-1.17.195a1.125 1.125 0 0 1-.98-.314l-.295-.295a1.125 1.125 0 0 1 0-1.591l.13-.132a1.125 1.125 0 0 1 1.3-.21l.603.302a.809.809 0 0 0 1.086-1.086L14.25 7.5l1.256-.837a4.5 4.5 0 0 0 1.528-1.732l.146-.292M6.115 5.19A9 9 0 1 0 17.18 4.64M6.115 5.19A8.965 8.965 0 0 1 12 3c1.929 0 3.716.607 5.18 1.64"
              />
            </svg>
            <h5>{meal.strArea}</h5>
          </div>
          <button className="bg-green-600 py-2 px-4 text-slate-100 rounded-full hover:bg-green-800 duration-300 transition-all hover:scale-105 mt-1">
            <Link to={`/mealdetails/${meal.idMeal}`}>View Recipe</Link>
          </button>
        </div>
      ))}
    </div>
  );
}
