import axios from "axios";

export async function GetAllCategories(category) {
  const { data } = await axios.get(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  );
  return data;
}
