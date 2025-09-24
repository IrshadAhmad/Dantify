import {
  useColorScheme,
  View,
  ViewStyle,
} from "react-native";
import React from "react";
import { Colors } from "../constants/Colors";

type ThemedViewProps = {
  style?: ViewStyle;
  children?: React.ReactNode;
};

const ThemedView = ({ style, ...props }: ThemedViewProps) => {
  const colorScheme = useColorScheme();
  const theme = colorScheme ? Colors[colorScheme] : Colors.light;

  return (
    <View style={[{ backgroundColor: theme.background }, style]} {...props} />
  );
};

export default ThemedView;
