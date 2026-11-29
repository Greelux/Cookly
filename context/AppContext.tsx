import AsyncStorage from '@react-native-async-storage/async-storage';
import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {addIngredients, type Meal,type Ingredient,type ShoppingItem} from '../utils/domain';
export const light={bg:'#F7F6EF',surface:'#FFFFFF',text:'#182B20',muted:'#64746B',primary:'#28543B',onPrimary:'#FFFFFF',border:'#E2E7DD',soft:'#E4ECDD',danger:'#A52D36',accent:'#F1B775'};
export const dark={bg:'#121C16',surface:'#1E2D23',text:'#F4F6ED',muted:'#A8BAAE',primary:'#B3D3AA',onPrimary:'#183522',border:'#35483B',soft:'#2D4231',danger:'#FF9D9D',accent:'#F1B775'};
type Palette=typeof light;
type Saved={favorites:Meal[]; shopping:ShoppingItem[]; darkMode:boolean; onboarded:boolean};
const empty:Saved={favorites:[],shopping:[],darkMode:false,onboarded:false};
const KEY='cookly:v1';
type State=Saved & {colors:Palette; ready:boolean; storageError:string|null; toggleFavorite:(meal:Meal)=>void; addProducts:(items:Ingredient[])=>void; toggleProduct:(id:string)=>void; removeProduct:(id:string)=>void; clearChecked:()=>void; toggleTheme:()=>void; finishOnboarding:()=>void; retryStorage:()=>void};
const Context=createContext<State|null>(null);
export function AppProvider({children}:{children:ReactNode}){
  const [state,setState]=useState<Saved>(empty),[ready,setReady]=useState(false),[storageError,setStorageError]=useState<string|null>(null),[attempt,setAttempt]=useState(0),[writeAttempt,setWriteAttempt]=useState(0);
  useEffect(()=>{let active=true; AsyncStorage.getItem(KEY).then(raw=>{if(!active)return; if(raw){const saved=JSON.parse(raw) as Partial<Saved>;setState({favorites:Array.isArray(saved.favorites)?saved.favorites:[],shopping:Array.isArray(saved.shopping)?saved.shopping:[],darkMode:saved.darkMode===true,onboarded:saved.onboarded===true});}setStorageError(null);setReady(true);}).catch(()=>{if(active)setStorageError('Не вдалося прочитати локальні дані.');}); return()=>{active=false;};},[attempt]);
  useEffect(()=>{if(!ready)return; let active=true; AsyncStorage.setItem(KEY,JSON.stringify(state)).then(()=>{if(active)setStorageError(null);}).catch(()=>{if(active)setStorageError('Не вдалося зберегти зміни.');});return()=>{active=false;};},[ready,state,writeAttempt]);
  const update=(fn:(s:Saved)=>Saved)=>setState(fn);
  return <Context.Provider value={{...state,colors:state.darkMode?dark:light,ready,storageError,
    toggleFavorite:meal=>update(s=>({...s,favorites:s.favorites.some(x=>x.idMeal===meal.idMeal)?s.favorites.filter(x=>x.idMeal!==meal.idMeal):[meal,...s.favorites]})),
    addProducts:items=>update(s=>({...s,shopping:addIngredients(s.shopping,items)})),
    toggleProduct:id=>update(s=>({...s,shopping:s.shopping.map(x=>x.id===id?{...x,checked:!x.checked}:x)})),
    removeProduct:id=>update(s=>({...s,shopping:s.shopping.filter(x=>x.id!==id)})),
    clearChecked:()=>update(s=>({...s,shopping:s.shopping.filter(x=>!x.checked)})),
    toggleTheme:()=>update(s=>({...s,darkMode:!s.darkMode})),finishOnboarding:()=>update(s=>({...s,onboarded:true})),retryStorage:()=>ready?setWriteAttempt(x=>x+1):setAttempt(x=>x+1)
  }}>{children}</Context.Provider>;
}
export function useApp(){const value=useContext(Context);if(!value)throw new Error('AppProvider missing');return value;}
