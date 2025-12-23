import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import SvgTabHome from '../icons/Svg.TabHome';
import SvgTabSearch from '../icons/Svg.TabSearch';
import SvgTabLibrary from '../icons/Svg.TabLibrary';
import { colors } from '../constants';

const SIDEBAR_WIDTH = 80;

export default function WebSidebar() {
  const navigation = useNavigation();

  return (
    <View style={styles.sidebar}>
      <TouchableOpacity onPress={() => navigation.navigate('StackHome')}>
        <SvgTabHome />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('StackSearch')}>
        <SvgTabSearch />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('StackLibrary')}>
        <SvgTabLibrary />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: SIDEBAR_WIDTH,
    backgroundColor: colors.black,
    alignItems: 'center',
    gap: 24,
    paddingTop: 20,
  },
});
