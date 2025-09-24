import { StyleSheet, useColorScheme, View, ViewStyle } from "react-native";
import { Colors } from "../constants/Colors";

type ThemedTextProps = {
  style?: ViewStyle;
};

const ThemedCard = ({ style, ...props }: ThemedTextProps) => {
  const colorScheme = useColorScheme();
  const theme = colorScheme ? Colors[colorScheme] : Colors.light;

  return (
    <View
      style={[{ backgroundColor: theme.uiBackground }, styles.card, style]}
      {...props}
    />
  );
};

export default ThemedCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 5,
    padding: 20,
  },
});
