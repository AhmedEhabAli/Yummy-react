import axios from "axios";

export async function GetCategoriesName() {
  const { data } = await axios.get(
    `https://www.themealdb.com/api/json/v1/1/list.php?c=list`
  );
  return data;
}
