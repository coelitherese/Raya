import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, FlatList, TextInput, 
  TouchableOpacity, SafeAreaView, StatusBar 
} from 'react-native';
import axios from 'axios';

// REPLACE with your Render.com URL after deployment
const API_URL = 'http://127.0.0.1:8000/api/posts/'; 

export default function App() {
  const [posts, setPosts] = useState([]);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(API_URL);
      setPosts(response.data);
    } catch (e) { console.error("API Error", e); }
  };

  const submitPost = async () => {
    if (!inputText.trim()) return;
    try {
      const res = await axios.post(API_URL, { content: inputText });
      setPosts([res.data, ...posts]);
      setInputText('');
    } catch (e) { alert("Error connecting to server"); }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}><Text style={styles.logo}>Raya</Text></View>
      
      <View style={styles.inputBox}>
        <TextInput 
          style={styles.input}
          placeholder="What's happening?"
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity style={styles.btn} onPress={submitPost}>
          <Text style={styles.btnText}>Post</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={posts}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.postCard}>
            <Text style={styles.user}>@{item.author_name}</Text>
            <Text style={styles.txt}>{item.content}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  header: { padding: 20, backgroundColor: '#fff', alignItems: 'center', borderBottomWidth: 1, borderColor: '#eee' },
  logo: { fontSize: 24, fontWeight: '900', color: '#5D3FD3' },
  inputBox: { padding: 15, backgroundColor: '#fff', flexDirection: 'row' },
  input: { flex: 1, backgroundColor: '#f0f0f0', borderRadius: 20, paddingHorizontal: 15, marginRight: 10 },
  btn: { backgroundColor: '#5D3FD3', padding: 10, borderRadius: 20, justifyContent: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' },
  postCard: { backgroundColor: '#fff', padding: 15, marginVertical: 5, marginHorizontal: 10, borderRadius: 10, borderLeftWidth: 4, borderLeftColor: '#5D3FD3' },
  user: { fontWeight: 'bold', color: '#333', marginBottom: 5 },
  txt: { fontSize: 16, color: '#444' }
});