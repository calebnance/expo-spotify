import * as React from 'react';
import { useWindowDimensions, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors } from '../constants';

// navigation stacks
import StackHome from './StackHome';
import StackSearch from './StackSearch';
import StackLibrary from './StackLibrary';

// components
import CustomTabBar from '../components/CustomTabBar';

// icons
import SvgTabHome from '../icons/Svg.TabHome';
import SvgTabLibrary from '../icons/Svg.TabLibrary';
import SvgTabSearch from '../icons/Svg.TabSearch';

const Tab = createBottomTabNavigator();

function TabNavigation() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;

  return (
    <View style={{ 
      flex: 1, 
      flexDirection: isLargeScreen ? 'row' : 'column',
      // backgroundColor: colors.blackBg // Important: set background
    }}>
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
          },
          tabBarActiveTintColor: colors.white,
          tabBarInactiveTintColor: colors.greyInactive,
          // Apply sidebar width to tabBarStyle
          tabBarStyle: isLargeScreen ? { 
            width: 80,
            height: '100%',
            backgroundColor: colors.grey,
            position: 'absolute',
            left: 0,
            top: 0
          } : undefined,
        })}
        tabBar={(props) => <CustomTabBar {...props} />}
      >
        {/* Wrap each screen with margin for web */}
        <Tab.Screen
          name="StackHome"
          // children={() => (
          //   <View style={{ 
          //     flex: 1, 
          //     marginLeft: isLargeScreen ? 80 : 0,
          //     backgroundColor: colors.blackBg 
          //   }}>
          //     <StackHome />
          //   </View>
          // )}
          component={StackHome}
          options={{
            tabBarLabel: 'Home'
          }}
        />
        <Tab.Screen
          name="StackSearch"
          children={() => (
            <View style={{ 
              flex: 1, 
              marginLeft: isLargeScreen ? 80 : 0,
              backgroundColor: colors.blackBg 
            }}>
              <StackSearch />
            </View>
          )}
          options={{
            tabBarLabel: 'Search'
          }}
        />
        <Tab.Screen
          name="StackLibrary"
          children={() => (
            <View style={{ 
              flex: 1, 
              marginLeft: isLargeScreen ? 80 : 0,
              backgroundColor: colors.blackBg 
            }}>
              <StackLibrary />
            </View>
          )}
          options={{
            tabBarLabel: 'Library'
          }}
        />
      </Tab.Navigator>
    </View>
  );
}

export default TabNavigation;