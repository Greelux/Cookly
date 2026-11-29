import {FlatList,View} from 'react-native';
import {router} from 'expo-router';
import {useApp} from '../../context/AppContext';
import {Button,Empty,Header,Page,RecipeCard,useGrid,common} from '../../components/ui';
import {ingredients} from '../../utils/domain';
export default function Favorites(){const {favorites,addProducts}=useApp();const {cols,cardWidth}=useGrid();return <Page><Header title="Обране" subtitle={`Збережені рецепти · ${favorites.length}`}/><FlatList key={cols} data={favorites} numColumns={cols} columnWrapperStyle={{gap:12}} contentContainerStyle={common.content} keyExtractor={item=>item.idMeal} renderItem={({item})=><RecipeCard meal={item} width={cardWidth}/>} ListHeaderComponent={favorites.length?<View style={{marginBottom:16}}><Button title="Додати всі інгредієнти до покупок" icon="basket-outline" onPress={()=>{addProducts(favorites.flatMap(ingredients));router.navigate('/(tabs)/shopping');}}/></View>:null} ListEmptyComponent={<Empty title="Тут буде твоє обране" description="Відкрий рецепт і натисни на сердечко. Збережені інструкції доступні без інтернету." icon="heart-outline"/>}/></Page>;}
