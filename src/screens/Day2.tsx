import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';
import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';

const CREATE_USER = gql`
  mutation CreateUser($input: CreateUserInput!) {
    createUser(input: $input) {
      id
      name
      username
      email
    }
  }
`;

const UPDATE_USER = gql`
    mutation UpdateUser($id: ID!, $input: UpdateUserInput!)
    {
        updateUser(id; $id, input: $input)
        {
            id
            name
            username
            email
        }
    }
`;

const DELETE_USER = gql`
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id)
  }
`;

const Day2 = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUserName] = useState('');

  const [createUser, { data, loading, error }] = useMutation(CREATE_USER);

  const handleSubmit = () => {
    createUser({
      variables: {
        input: { name, email, username },
      },
    });
  };

  return (
    <View>
      <TextInput
        value={name}
        onChangeText={name => setName(name)}
        placeholder="Enter your name"
      />
      <TextInput
        value={username}
        onChangeText={name => setUserName(name)}
        placeholder="Enter your username"
      />
      <TextInput
        value={email}
        onChangeText={email => setEmail(email)}
        placeholder="Enter your email"
      />
      <Button title="Create User" onPress={handleSubmit} />

      {loading && <Text>Creating... </Text>}
      {data && <Text>User created: {data.createUser.name}</Text>}
      {error && <Text>Error: {error.message}</Text>}
    </View>
  );
};
export default Day2;
