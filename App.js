import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
  // 1. State cho màu nền
  const [bgColor, setBgColor] = useState('#ffffff');
  
  // 2. State cho màu chữ (Mặc định là đen)
  const [textColor, setTextColor] = useState('black');

  // 3. Hàm xử lý chung: Nhận vào màu nền và màu chữ muốn đổi
  const thayDoiGiaoDien = (mauNenMoi, mauChuMoi) => {
      setBgColor(mauNenMoi);
      setTextColor(mauChuMoi);
  }

  return (
    // Gán màu nền từ State
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      
      <Text style={{ marginBottom: 20, fontSize: 18, color: textColor, fontWeight: 'bold' }}>
        Màu nền hiện tại: {bgColor}
      </Text>

      <View style={{ gap: 10, width: '80%' }}>
          <Button 
            title="Red (Chữ Trắng)" 
            color="red" 
            onPress={() => thayDoiGiaoDien('red', 'white')} 
          />
          <Button 
            title="Blue (Chữ Trắng)" 
            color="blue" 
            onPress={() => thayDoiGiaoDien('blue', 'white')} 
          />
          <Button 
            title="Yellow (Chữ Đen)" 
            color="#F1C40F" 
            onPress={() => thayDoiGiaoDien('yellow', 'black')} 
          />
          <Button 
            title="Green (Chữ Trắng)" 
            color="green" 
            onPress={() => thayDoiGiaoDien('green', 'white')} 
          />
          <Button 
            title="Reset White (Chữ Đen)" 
            color="gray" 
            onPress={() => thayDoiGiaoDien('#ffffff', 'black')} 
          />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});