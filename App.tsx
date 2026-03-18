import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { GlobalStyles } from './src/theme/styles';
import AppNavigator from './src/navigator/AppNavigator';
import { ApolloProvider } from '@apollo/client/react';
import client from './src/graphql/apolloClient';

const App = () => {
  return (
    <ApolloProvider client={client}>
      <AppNavigator />
    </ApolloProvider>
  );
};

export default App;

const styles = StyleSheet.create({});
