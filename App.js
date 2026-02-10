import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useFonts } from 'expo-font';

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// las pantallas
import HomeView from './views/Home'
import DetailsView from './views/Details'
import MatchView from './views/Match'
import ResultView from './views/Results'

const Stack = createNativeStackNavigator(); //Para poder navegar

export default function App() {
  const [fontsLoaded] = useFonts({
    'PressStart2P': require('./assets/fonts/PressStart2P-Regular.ttf'),
  });

  return (
    <NavigationContainer>
      {/* Definimos el navegador de tipo Stack (pila) */}
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeView} // usamos home
          options={{ title: 'Selección de Equipos' }}
        />
        <Stack.Screen
          name="Details"
          component={DetailsView} //usamos details
          options={{ title: 'Comparación de Equipos' }}
        />
        <Stack.Screen 
          name="Match" 
          component={MatchView} 
          options={{ title: 'Partido' }} />
        <Stack.Screen 
          name="Result" 
          component={ResultView} 
          options={{ title: 'Resultado' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

