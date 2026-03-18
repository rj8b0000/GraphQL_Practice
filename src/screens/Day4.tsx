import { Button, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      name
      email
    }
  }
`;
const Day4 = () => {
  const { loading, data, error, refetch } = useQuery(GET_USER, {
    variables: { id: 1 },
    fetchPolicy: 'cache-first',
  });
  if (loading) return <Text>Loading ...</Text>;
  if (error) return <Text>Error: {error.message}</Text>;

  return (
    <View style={{ padding: 20 }}>
      <Text>Name: {data.user.name}</Text>
      <Text>Email: {data.user.email}</Text>

      <Button
        title="Refresh"
        onPress={() => {
          refetch();
        }}
      />
    </View>
  );
};

export default Day4;

const styles = StyleSheet.create({});
