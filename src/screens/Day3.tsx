import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

const GET_USERS = gql`
  query GetUsers($page: Int, $limit: Int) {
    users(options: { paginate: { page: $page, limit: $limit } }) {
      data {
        id
        name
        email
      }
      meta {
        totalCount
      }
    }
  }
`;
const Day3 = () => {
  const [page, setPage] = useState(1);
  const [users, setUsers] = useState([]);
  const { loading, error, data, fetchMore } = useQuery(GET_USERS, {
    variables: { page: 1, limit: 10 },
    notifyOnNetworkStatusChange: true,
    onCompleted: data => {
      setUsers(data.users.data);
    },
  });

  const loadMoreUsers = () => {
    fetchMore({
      variables: { page: page + 1, limit: 10 },
      updateQuery: (prev, { fetchMoreResult }) => {
        if (!fetchMoreResult) return prev;
        setPage(prevPage => prevPage + 1);
        const combinedUsers = [
          ...prev.users.data,
          ...fetchMoreResult.users.data,
        ];
        setUsers(combinedUsers);
        return {
          users: {
            ...fetchMoreResult.users,
            data: combinedUsers,
          },
        };
      },
    });
  };

  if (loading && users.length === 0) return <Text>Loading ...</Text>;
  if (error) return <Text>Error: {error.message}</Text>;
  return (
    <View>
      <FlatList
        data={users}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ margin: 10 }}>
            <Text>{item.name}</Text>
            <Text>{item.email}</Text>
          </View>
        )}
      />
      <Button title="Load More" onPress={loadMoreUsers} disabled={loading} />
    </View>
  );
};

export default Day3;

const styles = StyleSheet.create({});
