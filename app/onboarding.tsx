import {View,ScrollView} from 'react-native';
import {router} from 'expo-router';
import {useApp} from '../context/AppContext';
import {Page,H,Body,Button,Icon,Fade} from '../components/ui';
export default function Onboarding(){const {colors,finishOnboarding}=useApp();return <Page><ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center',padding:28,gap:24}}><Fade><View style={{alignSelf:'center',backgroundColor:colors.soft,padding:32,borderRadius:45,marginBottom:26}}><Icon name="restaurant" size={82} color={colors.primary}/></View><H size={42}>Cookly.</H><H size={28}>Готуй із задоволенням.</H><Body muted>Знайди нові страви, збережи улюблені рецепти та збери продукти для наступної покупки.</Body></Fade><Button title="Почати готувати" icon="arrow-forward" onPress={()=>{finishOnboarding();router.replace('/(tabs)/home');}}/></ScrollView></Page>;}
