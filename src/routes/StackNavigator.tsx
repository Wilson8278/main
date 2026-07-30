import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ROUTE_NAMES } from './routeName';
import TabNavigator from './TabNavigator';
import WorkingHours from '../pages/working-hours';

const StackNavigator = () => {
  const Stack = createStackNavigator();

  return (
    <Stack.Navigator initialRouteName={ROUTE_NAMES.MAIN}>
      <Stack.Group
        screenOptions={{
          headerShown: false,
          animation: 'default',
        }}
      >
        {/* Main app -> bottom tabs (Home is the first tab) */}
        <Stack.Screen name={ROUTE_NAMES.MAIN} component={TabNavigator} />

        {/* Detail / stack-level screens go below, in navigation order */}
        <Stack.Screen
          name={ROUTE_NAMES.WORKING_HOURS}
          component={WorkingHours}
        />
      </Stack.Group>
    </Stack.Navigator>
  );
};

export default StackNavigator;
