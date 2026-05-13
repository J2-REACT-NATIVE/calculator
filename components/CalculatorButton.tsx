import { Text, Pressable } from "react-native";
import React from "react";
import { globalStyles } from "@/styles/global-styles";
import { Colors } from "@/constants/theme";
interface Props {
  label: string;
  color?: string;
  blackText?: boolean;
  onPress: () => void;
  doubledSize?: boolean;
}
const CalculatorButton = ({
  label,
  color = Colors.darkGray,
  blackText = false,
  onPress,
  doubledSize = false,
}: Props) => {
  return (
    // <Pressable style={{ ...globalStyles.button, backgroundColor: color }}>
    <Pressable
      style={(pressed) => ({
        ...globalStyles.button,
        backgroundColor: color,
        opacity: pressed ? 0.8 : 0.1,
        width: doubledSize ? 180 : 80,
      })}
    >
      <Text
        style={{
          ...globalStyles.buttonText,
          //sobreescribimos la propiedad colors
          color: blackText ? "black" : "white",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
};

export default CalculatorButton;
