import * as React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import StackHome from './StackHome';
import StackSearch from './StackSearch';
import StackLibrary from './StackLibrary';
import SvgTabHome from '../icons/Svg.TabHome';
import SvgTabSearch from '../icons/Svg.TabSearch';
import SvgTabLibrary from '../icons/Svg.TabLibrary';

import CustomTabBar from '../components/CustomTabBar';
import { useIsWebSidebar } from '../utils/useIsWebSidebar';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const isWebSidebar = useIsWebSidebar();

  return (
    <Tab.Navigator
    screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ active }) => {
          let icon = <SvgTabHome active={active} />;
          if (route.name === 'StackSearch') {
            icon = <SvgTabSearch active={active} />;
          } else if (route.name === 'StackLibrary') {
            icon = <SvgTabLibrary active={active} />;
          }

          return icon;
        }
      })}
      tabBar={(props) => {
        if (isWebSidebar) return null;
        return <CustomTabBar {...props} />;
      }}
    >
      <Tab.Screen name="StackHome" component={StackHome} />
      <Tab.Screen name="StackSearch" component={StackSearch} />
      <Tab.Screen name="StackLibrary" component={StackLibrary} />
    </Tab.Navigator>
  );
}
