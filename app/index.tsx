import { View, Text, ViewStyle } from "react-native";
import React from "react";
import { globalStyles } from "@/styles/global-styles";
import CustomText from "@/components/CustomText";
import CalculatorButton from "../components/CalculatorButton";
import { Colors } from "@/constants/theme";

const CalculatorApp = () => {
  return (
    <View style={globalStyles.calculatorContainer}>
      <View style={{ paddingHorizontal: 30, marginBottom: 20 }}>
        <CustomText variant="h1">50 x 50</CustomText>
        <CustomText variant="h2">250</CustomText>
      </View>

      {/* <CustomText numberOfLines={1} variant={"h1"}>
        Hola Mundo
      </CustomText> */}
      {/* Botones */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label={"C"}
          blackText
          color={Colors.lightGray}
          onPress={() => console.log("operaciion 1")}
        />
        <CalculatorButton
          label={"+/-"}
          blackText
          color={Colors.lightGray}
          onPress={() => console.log("operaciion 2")}
        />
        <CalculatorButton
          label={"del"}
          blackText
          color={Colors.lightGray}
          onPress={() => console.log("operaciion 3")}
        />
        <CalculatorButton
          label={"#"}
          color={Colors.orange}
          onPress={() => console.log("operaciion 4")}
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          label={"7"}
          onPress={() => console.log("operaciion 1")}
        />
        <CalculatorButton
          label={"8"}
          onPress={() => console.log("operaciion 2")}
        />
        <CalculatorButton
          label={"9"}
          onPress={() => console.log("operaciion 3")}
        />
        <CalculatorButton
          label={"X"}
          color={Colors.orange}
          onPress={() => console.log("operaciion 4")}
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          label={"4"}
          onPress={() => console.log("operaciion 1")}
        />
        <CalculatorButton
          label={"5"}
          onPress={() => console.log("operaciion 2")}
        />
        <CalculatorButton
          label={"6"}
          onPress={() => console.log("operaciion 3")}
        />
        <CalculatorButton
          label={"-"}
          color={Colors.orange}
          onPress={() => console.log("operaciion 4")}
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          label={"1"}
          onPress={() => console.log("operaciion 1")}
        />
        <CalculatorButton
          label={"2"}
          onPress={() => console.log("operaciion 2")}
        />
        <CalculatorButton
          label={"3"}
          onPress={() => console.log("operaciion 3")}
        />
        <CalculatorButton
          label={"+"}
          color={Colors.orange}
          onPress={() => console.log("operaciion 4")}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton
          label={"0"}
          doubledSize
          onPress={() => console.log("operaciion 1")}
        />
        <CalculatorButton
          label={"."}
          onPress={() => console.log("operaciion 2")}
        />
        
        <CalculatorButton
          label={"="}
          color={Colors.orange}
          onPress={() => console.log("operaciion 4")}
        />
      </View>
    </View>
  );
};

export default CalculatorApp;
