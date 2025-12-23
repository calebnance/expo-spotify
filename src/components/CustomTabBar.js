import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../constants';

export default function CustomTabBar({ state, descriptors, navigation, variant }) {
  const isSidebar = variant === 'sidebar';

  return (
    <View style={[styles.container, isSidebar && styles.sidebar]}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;

        const { options } = descriptors[route.key];
        const icon = options.tabBarIcon?.({ active: isFocused });

        const onPress = () => {
          navigation.navigate(route.name);
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={[styles.item, isFocused && styles.active]}
          >
            {icon}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 10,
    justifyContent: 'space-between',
    paddingHorizontal: 20
  },

  sidebar: {
    width: 80,
    flexDirection: 'column',
    justifyContent: 'center',
    paddingVertical: 20,
  },

  item: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  active: {
    backgroundColor: colors.grey,
    borderRadius: 8,
  },
});

