import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Keyboard,
} from 'react-native';

export default function App() {
  // State quản lý giá trị đang nhập trong TextInput
  const [inputText, setInputText] = useState('');
  // State quản lý nội dung đã lưu (rỗng nghĩa là chưa lưu)
  const [savedText, setSavedText] = useState('');

  // Xử lý khi nhấn nút "Lưu"
  const handleSave = () => {
    const trimmed = inputText.trim();
    // Chỉ cập nhật nếu chuỗi sau khi loại bỏ khoảng trắng đầu/cuối không rỗng
    if (trimmed !== '') {
      setSavedText(trimmed);
      Keyboard.dismiss(); // Ẩn bàn phím sau khi lưu
    }
  };

  // Xử lý khi nhấn nút "Xóa"
  const handleClear = () => {
    setInputText('');
    setSavedText('');
    Keyboard.dismiss();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        {/* Tiêu đề ứng dụng */}
        <Text style={styles.title}>Ghi nhớ nhanh</Text>

        {/* Ô nhập liệu */}
        <TextInput
          style={styles.input}
          placeholder="Nhập nội dung cần ghi nhớ..."
          placeholderTextColor="#9CA3AF"
          value={inputText}
          onChangeText={setInputText}
        />

        {/* Hàng chứa 2 nút Lưu và Xóa */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.saveButton]}
            onPress={handleSave}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Lưu</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.clearButton]}
            onPress={handleClear}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Xóa</Text>
          </TouchableOpacity>
        </View>

        {/* Khu vực hiển thị kết quả */}
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>
            {savedText !== ''
              ? `Nội dung đã lưu: ${savedText}`
              : 'Chưa lưu nội dung'}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1F2937',
    backgroundColor: '#F9FAFB',
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#2563EB',
  },
  clearButton: {
    backgroundColor: '#DC2626',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  resultBox: {
    backgroundColor: '#EFF6FF',
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB',
    padding: 14,
    borderRadius: 6,
  },
  resultText: {
    fontSize: 16,
    color: '#1E3A8A',
    lineHeight: 22,
  },
});
