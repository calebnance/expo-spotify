import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import TabNavigator from '../navigation/TabNavigation';
import { useIsWebSidebar } from '../utils/useIsWebSidebar';
import WebSidebar from './WebSideBar';


export default function TabLayout() {
  const isWebSidebar = useIsWebSidebar();

  if (!isWebSidebar) {
    return <TabNavigator />;
  }

  return (
    <View style={styles.root}>
      <WebSidebar />
      <View style={styles.content}>
        <TabNavigator />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: 'row',
  },
  content: {
    flex: 1,
  },
});
