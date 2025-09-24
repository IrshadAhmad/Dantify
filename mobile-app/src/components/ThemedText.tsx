import React from "react";
import {
  Text,
  useColorScheme,
  TextProps,
  TextStyle,
} from "react-native";
import { Colors } from "../constants/Colors";

type ThemedTextProps = TextProps & {
  style?: TextStyle | TextStyle[];
  title?: boolean;
};

const ThemedText = ({ style, title = false, ...props }: ThemedTextProps) => {
  const colorScheme = useColorScheme();
  const theme = colorScheme ? Colors[colorScheme] : Colors.light;

  const textColor = title ? theme.title : theme.text;

  return <Text style={[{ color: textColor }, style]} {...props} />;
};

export default ThemedText;