import type { Meal, MealSummary } from '../utils/domain';
const ROOT = `https://www.themealdb.com/api/json/v1/${encodeURIComponent(process.env.EXPO_PUBLIC_MEALDB_KEY || '1')}`;
async function get<T>(path:string, signal?:AbortSignal):Promise<T> {
  const response=await fetch(`${ROOT}/${path}`,{signal});
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json() as Promise<T>;
}
async function meals<T>(path:string,signal?:AbortSignal):Promise<T[]> {
  const data=await get<{meals:T[] | null}>(path,signal);
  return Array.isArray(data.meals)?data.meals:[];
}
export type Category={idCategory:string;strCategory:string;strCategoryThumb:string};
export async function categories(signal?:AbortSignal) { return (await get<{categories:Category[]}>('categories.php',signal)).categories || []; }
export const byName=(name:string,signal?:AbortSignal)=>meals<Meal>(`search.php?s=${encodeURIComponent(name)}`,signal);
export const byIngredient=(name:string,signal?:AbortSignal)=>meals<MealSummary>(`filter.php?i=${encodeURIComponent(name.trim().replace(/\s+/g,'_'))}`,signal);
export const byCategory=(name:string,signal?:AbortSignal)=>meals<MealSummary>(`filter.php?c=${encodeURIComponent(name)}`,signal);
export const lookup=async(id:string,signal?:AbortSignal)=>(await meals<Meal>(`lookup.php?i=${encodeURIComponent(id)}`,signal))[0] || null;
export const random=async(signal?:AbortSignal)=>(await meals<Meal>('random.php',signal))[0] || null;
