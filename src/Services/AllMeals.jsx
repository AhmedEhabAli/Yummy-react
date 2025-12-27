import axios from "axios";

export async function GetAllMeals() {
  const { data } = await axios.get(
    "https://www.themealdb.com/api/json/v1/1/search.php?s="
  );
  return data;
}
