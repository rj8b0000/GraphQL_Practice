import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';
import { SafeAreaView } from 'react-native-safe-area-context';

const CREATE_POST = gql`
  mutation CreatePost($input: CreatePostInput!) {
    createPost(input: $input) {
      id
      title
      body
    }
  }
`;

const Day5 = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const [createPost, { data, loading, error }] = useMutation(CREATE_POST);

  const handleSubmit = () => {
    if (!title || !body) {
      Alert.alert('Error', 'Please enter both title and body');
      return;
    }

    createPost({
      variables: {
        input: {
          title,
          body,
        },
      },
    })
      .then(response => {
        Alert.alert(
          'Success',
          'Post created with ID: ' + response.data.createPost.id,
        );
        setTitle('');
        setBody('');
      })
      .catch(err => {
        Alert.alert('Error', err.message);
      });
  };

  return (
    <SafeAreaView>
      <View style={{ padding: 20 }}>
        <Text style={{ marginBottom: 10 }}>Title</Text>
        <TextInput
          style={{ borderWidth: 1, marginBottom: 15, padding: 10 }}
          value={title}
          onChangeText={setTitle}
        />

        <Text style={{ marginBottom: 10 }}>Body</Text>
        <TextInput
          style={{ borderWidth: 1, marginBottom: 15, padding: 10 }}
          value={body}
          onChangeText={setBody}
        />

        <Button
          title={loading ? 'Submitting...' : 'Create Post'}
          onPress={handleSubmit}
        />
        {error && (
          <Text style={{ color: 'red', marginTop: 10 }}>{error.message}</Text>
        )}
      </View>
    </SafeAreaView>
  );
};

export default Day5;
