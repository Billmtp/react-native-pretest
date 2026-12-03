import React, { useState } from 'react';
import { SafeAreaView, TextInput, Button, Text, View } from 'react-native';

const DEFAULT_TEXT = 'Chưa lưu nội dung';

export default function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(DEFAULT_TEXT);

  const handleSave = () => {
    const trimmed = input.trim();
    if (trimmed) setResult(trimmed);
  };

  const handleClear = () => {
    setInput('');
    setResult(DEFAULT_TEXT);
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 20, justifyContent: 'center', gap: 12 }}>
      <TextInput
        value={input}
        onChangeText={setInput}
        placeholder="Nhập nội dung..."
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 10 }}
      />

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Button title="Lưu" onPress={handleSave} />
        <Button title="Xóa" onPress={handleClear} color="red" />
      </View>

      <Text>{result}</Text>
    </SafeAreaView>
  );
}
