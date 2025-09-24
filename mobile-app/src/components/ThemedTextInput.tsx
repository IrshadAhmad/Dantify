import React from "react";
import {
  TextInput,
  useColorScheme,
  TextInputProps,
  TextStyle,
} from "react-native";
import { Colors } from "../constants/Colors";

type ThemedTextInputProps = TextInputProps & {
  style?: TextStyle | TextStyle[];
};

export default function ThemedTextInput({
  style,
  ...props
}: ThemedTextInputProps) {
  const colorScheme = useColorScheme();
  const theme = colorScheme ? Colors[colorScheme] : Colors.light;

  return (
    <TextInput
      style={[
        {
          backgroundColor: theme.uiBackground,
          color: theme.text,
          padding: 20,
          borderRadius: 6,
        },
        style,
      ]}
      placeholderTextColor={theme.text} // keeps theme for placeholder too
      {...props}
    />
  );
}