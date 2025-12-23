import * as React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { colors, device, gStyle } from '../constants';

// components
import BarMusicPlayer from './BarMusicPlayer';

// context
import Context from '../context';

function CustomTabBar({ descriptors, navigation, state }) {
  const { currentSongData, showMusicBar } = React.useContext(Context);
  const { width } = useWindowDimensions();
  
  const isLargeScreen = width >= 768;
  
  const focusedOptions = descriptors[state.routes[state.index].key].options;

  if (focusedOptions.tabBarVisible === false) {
    return null;
  }

  return (
    <React.Fragment>
      {showMusicBar && !isLargeScreen && <BarMusicPlayer song={currentSongData} />}
      {isLargeScreen && showMusicBar && (
        // For web, position music player differently
        <View style={styles.musicPlayerWeb}>
          <BarMusicPlayer song={currentSongData} />
        </View>
      )}

      <View style={[
        styles.container,
        isLargeScreen ? styles.containerLarge : styles.containerSmall
      ]}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const defaultLabel = options.title !== undefined ? options.title : route.name;
          const label = options.tabBarLabel !== undefined ? options.tabBarLabel : defaultLabel;
          const isFocused = state.index === index;
          const color = isFocused ? colors.white : colors.greyInactive;
          const Icon = options.tabBarIcon;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key
            });
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              activeOpacity={gStyle.activeOpacity}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={isLargeScreen ? styles.containerTabLarge : styles.containerTabSmall}
            >
              <Icon active={isFocused} />
              <Text style={[
                styles.label,
                isLargeScreen ? styles.labelLarge : styles.labelSmall,
                { color }
              ]}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </React.Fragment>
  );
}

CustomTabBar.propTypes = {
  descriptors: PropTypes.object.isRequired,
  navigation: PropTypes.object.isRequired,
  state: PropTypes.object.isRequired
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.grey,
  },
  
  containerSmall: {
    ...gStyle.flexRowCenterAlign,
    paddingBottom: device.iPhoneNotch ? 24 : 16,
    paddingTop: 12,
  },
  
  containerLarge: {
    flexDirection: 'column',
    width: 80,
    height: '100%',
    justifyContent: 'flex-start',
    paddingTop: 20,
  },
  
  containerTabSmall: {
    ...gStyle.flex1,
    ...gStyle.flexCenter,
  },
  
  containerTabLarge: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 16,
    justifyContent: 'center',
  },
  
  label: {
    ...gStyle.textSpotify12,
  },
  
  labelSmall: {
    paddingTop: 4,
  },
  
  labelLarge: {
    marginTop: 8,
    fontSize: 10,
  },
  
  musicPlayerWeb: {
    position: 'absolute',
    bottom: 0,
    left: 80, // Align with sidebar width
    right: 0,
    zIndex: 100,
  }
});

export default CustomTabBar;