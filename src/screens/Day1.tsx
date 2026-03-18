import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import React from 'react';
import { View, TextInput, FlatList, Text } from 'react-native';

const GET_USERS = gql`
  query GetUsers {
    users(options: { paginate: { page: 1, limit: 10 } }) {
      data {
        id
        name
        email
      }
    }
  }
`;

const Users = () => {
  const { loading, error, data } = useQuery(GET_USERS);

  if (loading) return <Text>Loading..</Text>;
  if (error) return <Text>Error..</Text>;

  return (
    <FlatList
      data={data.users.data}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => (
        <View>
          <Text>{item.name}</Text>
          <Text>{item.email}</Text>
        </View>
      )}
    />
  );
};
export default Users;
