import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { GetCategoriesName } from "../Services/Categories";

export default function Navbar() {
  const [ctegories, setCategories] = useState([]);
  const navigate = useNavigate();

  async function getCtegories() {
    const response = await GetCategoriesName();
    if (response.meals) {
      setCategories(response.meals);
    }
  }

  useEffect(() => {
    getCtegories();
  }, []);

  return (
    <>
      <div>
        <h1 className=" text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#F29725] to-[#E1673F] ">
          Learn, Cook, Eat Your Food
        </h1>

        <div className="border-b border-gray-400/30 mt-8">
          <div className=" flex-wrap sm:flex hidden">
            <NavLink
              to={"/"}
              className="text-gray-500 border border-gray-600 rounded-full py-2 px-5  hover:shadow-xl shadow duration-300 hover:text-gray-600 hover:bg-gray-50 me-5 mb-2"
            >
              All
            </NavLink>
            {ctegories.map((cteg, index) => (
              <NavLink
                key={index}
                to={`/category/${cteg.strCategory}`}
                className="text-gray-500 border border-gray-600 rounded-full py-2 px-5  hover:shadow-xl shadow duration-300 hover:text-gray-600 hover:bg-gray-50 me-5 mb-2"
              >
                {cteg.strCategory}
              </NavLink>
            ))}
          </div>

          {
            <select
              onChange={(e) => {
                const value = e.target.value;
                value === "" ? navigate("/") : navigate(`/category/${value}`);
              }}
              className="w-full outline-0 border border-gray-400/30 rounded-lg py-2 pl-2 mb-2  sm:hidden flex"
            >
              <option value="">All</option>
              {ctegories.map((cteg, index) => (
                <option key={index} value={cteg.strCategory}>
                  {cteg.strCategory}
                </option>
              ))}
            </select>
          }
        </div>
      </div>
    </>
  );
}
