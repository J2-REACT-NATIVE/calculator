import { View, Text, type TextProps } from "react-native";
import React from "react";
import { globalStyles } from "@/styles/global-styles";

interface Props extends TextProps {
  variant?: "h1" | "h2";
}
const CustomText = ({ children, variant = "h1", ...rest }: Props) => {
  return (
    <Text
      style={[
        { color: "white" },
        variant === "h1" && globalStyles.mainResult,
        variant === "h2" && globalStyles.subResult,
      ]}
      {...rest}
      numberOfLines={1}//sobreescribimos esta propiedad
      adjustsFontSizeToFit
    >
      {children}
    </Text>
  );
};

export default CustomText;
