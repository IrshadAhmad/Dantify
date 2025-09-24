import React from "react";
import {
  Pressable,
  useColorScheme,
  ViewStyle,
  PressableProps,
} from "react-native";
import { Colors } from "../constants/Colors";

type ThemedButtonProps = PressableProps & {
  style?: ViewStyle | ViewStyle[];
};

const ThemedButton = ({ style, ...props }: ThemedButtonProps) => {
  const colorScheme = useColorScheme();
  const theme = colorScheme ? Colors[colorScheme] : Colors.light;

  return (
    <Pressable
      style={({ pressed }) => [
        {
          backgroundColor: Colors.primary,
          padding: 18,
          borderRadius: 6,
          marginVertical: 10,
          opacity: pressed ? 0.5 : 1,
        },
        style,
      ]}
      {...props}
    />
  );
};

export default ThemedButton;
