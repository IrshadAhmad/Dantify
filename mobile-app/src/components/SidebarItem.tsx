import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

type Props = {
  text: string;
  onPress?: () => void;
};

const SidebarItem: React.FC<Props> = ({ text, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View>
        <Text style={styles.text}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: 12, paddingHorizontal: 16 },
  text: { fontSize: 16 },
});

export default SidebarItem;