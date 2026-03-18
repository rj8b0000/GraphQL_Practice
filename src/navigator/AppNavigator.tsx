import { StyleSheet, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Day2 from '../screens/Day2';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GlobalStyles } from '../theme/styles';
import Day3 from '../screens/Day3';
import Day4 from '../screens/Day4';
import Day5 from '../screens/Day5';

const Stack = createNativeStackNavigator();
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <SafeAreaView style={GlobalStyles.container}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {/* <Stack.Screen
            name="Day1"
            component={Day1}
          /> */}
          {/* <Stack.Screen
            name="Day2"
            component={Day2}
          /> */}
          {/* <Stack.Screen
            name="Day3"
            component={Day3}
          /> */}
          {/* <Stack.Screen
            name="Day4"
            component={Day4}
          /> */}
          <Stack.Screen name="Day5" component={Day5} />
        </Stack.Navigator>
      </SafeAreaView>
    </NavigationContainer>
  );
}
