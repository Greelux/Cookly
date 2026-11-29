export type Ingredient = { name: string; amount: string };
export type MealSummary = { idMeal: string; strMeal: string; strMealThumb: string };
export type Meal = MealSummary & { strCategory: string; strArea: string; strInstructions: string; strYoutube?: string | null; [key: string]: string | null | undefined };
export type ShoppingItem = Ingredient & { id: string; checked: boolean };
export function ingredients(meal: Meal): Ingredient[] {
  return Array.from({length:20}, (_,i)=>({name:meal[`strIngredient${i+1}`]?.trim() || '',amount:meal[`strMeasure${i+1}`]?.trim() || ''})).filter(x=>x.name);
}
export function steps(text: string): string[] {
  const clean = text.trim();
  if (!clean) return [];
  const paragraphs = clean.split(/\r?\n+/).map(s=>s.trim()).filter(Boolean);
  if (paragraphs.length>1) return paragraphs;
  return clean.split(/(?<=[.!?])\s+(?=[A-Z0-9])/).filter(Boolean);
}
export function validateProduct(name: string, amount: string): string | null {
  if (name.trim().length<2 || name.trim().length>60) return 'Назва: від 2 до 60 символів.';
  if (amount.trim().length>40) return 'Кількість: максимум 40 символів.';
  return null;
}
export function addIngredients(items: ShoppingItem[], incoming: Ingredient[]): ShoppingItem[] {
  const result = [...items];
  for (const item of incoming) {
    const name=item.name.trim(), amount=item.amount.trim();
    if (!name) continue;
    // Identical name + amount is deduplicated; different measures remain separate.
    if (result.some(x=>x.name.toLowerCase()===name.toLowerCase() && x.amount.toLowerCase()===amount.toLowerCase())) continue;
    result.push({name,amount,id:`${Date.now()}-${Math.random().toString(36).slice(2)}`,checked:false});
  }
  return result;
}
