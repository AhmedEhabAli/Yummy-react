import axios from "axios";

export async function GetMealDetails(id) {
  const { data } = await axios.get(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
  console.log(data);
  return data;
}
