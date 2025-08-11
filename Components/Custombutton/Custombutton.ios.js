import React from "react";
import { Pressable,Text } from "react-native";

const CustomButton = ({ title, onPress }) => {
  return (
    <Pressable 
    onPress={onPress}
     style={{
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'blue', 
            borderRadius: 20,
            padding: 10,
        }}
    >
      <Text style={{ color: 'purple', fontSize: 16 }}>{title}</Text>
    </Pressable>
  );
};

export default CustomButton;
