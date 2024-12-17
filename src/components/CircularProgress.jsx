import * as React from 'react';
import { Easing, Animated, View, StyleSheet, Image } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function Donut({
  percentage = 75,      // The percentage to display
  radius = 40,         // Radius of the circle
  strokeWidth = 10,    // Stroke width for the circle
  duration = 500,      // Duration of the animation
  color = "tomato",    // Color of the progress
  delay = 0,           // Delay before animation starts
  imageSource = null,  // Image source to display inside the donut
}) {
  const animated = React.useRef(new Animated.Value(0)).current;
  const circumference = 2 * Math.PI * radius;

  const animation = (toValue) => {
    return Animated.timing(animated, {
      delay,
      toValue,
      duration,
      useNativeDriver: true,
      easing: Easing.out(Easing.ease),
    }).start();
  };

  React.useEffect(() => {
    animation(percentage);

    return () => {
      animated.removeAllListeners();
    };
  }, [percentage]);

  const strokeDashoffset = animated.interpolate({
    inputRange: [0, 100],
    outputRange: [circumference, circumference - (circumference * percentage) / 100],
  });

  return (
    <View style={{ width: radius * 2, height: radius * 2, position: 'relative' }}>
      <Svg
        height={radius * 2}
        width={radius * 2}
        viewBox={`0 0 ${(radius + strokeWidth) * 2} ${(radius + strokeWidth) * 2}`}>
        <G
          rotation="-90"
          origin={`${radius + strokeWidth}, ${radius + strokeWidth}`}>
          <Circle
            cx="50%"
            cy="50%"
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeOpacity="0.2"
          />
          <AnimatedCircle
            cx="50%"
            cy="50%"
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </G>
      </Svg>

      {/* If imageSource is provided, render image inside donut */}
      {imageSource && (
        <Image
          source={imageSource}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: radius * 2,
            height: radius * 2,
            borderRadius: radius,
            resizeMode: 'contain',
          }}
        />
      )}
    </View>
  );
}
