import {Stack} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import {DarkTheme,DefaultTheme,ThemeProvider} from '@react-navigation/native';
import {View} from 'react-native';
import {AppProvider,useApp} from '../context/AppContext';
import {Body,Button,Empty,Page,Skeleton} from '../components/ui';
function Root(){const {darkMode,colors,ready,storageError,retryStorage}=useApp();return <ThemeProvider value={{...(darkMode?DarkTheme:DefaultTheme),colors:{...(darkMode?DarkTheme:DefaultTheme).colors,background:colors.bg,card:colors.surface,text:colors.text,border:colors.border,primary:colors.primary}}}><StatusBar style={darkMode?'light':'dark'}/>{!ready?<Page>{storageError?<Empty title="Помилка сховища" description={storageError} retry={retryStorage}/>:<Skeleton/>}</Page>:<View style={{flex:1,backgroundColor:colors.bg}}>{storageError&&<View style={{padding:10,backgroundColor:colors.soft}}><Body>{storageError}</Body><Button title="Повторити збереження" onPress={retryStorage}/></View>}<Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:colors.bg}}}><Stack.Screen name="index"/><Stack.Screen name="onboarding"/><Stack.Screen name="(tabs)"/><Stack.Screen name="item/[id]" options={{animation:'slide_from_right'}}/></Stack></View>}</ThemeProvider>;}
export default function Layout(){return <AppProvider><Root/></AppProvider>;}
