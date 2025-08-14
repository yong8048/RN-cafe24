import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MainScreen from '../screens/MainScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CafeListScreen from '../screens/CafeListScreen';
import Icon from 'react-native-vector-icons/AntDesign';

const Tab = createBottomTabNavigator();

// 아이콘 함수들을 컴포넌트 외부로 이동
const MapIcon = ({ color, size }: { color: string; size: number }) => (
  <Icon name="enviromento" size={size} color={color} />
);

const ListIcon = ({ color, size }: { color: string; size: number }) => (
  <Icon name="bars" size={size} color={color} />
);

const ProfileIcon = ({ color, size }: { color: string; size: number }) => (
  <Icon name="user" size={size} color={color} />
);

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Main"
        component={MainScreen}
        options={{
          tabBarLabel: '지도',
          tabBarIcon: MapIcon,
        }}
      />
      <Tab.Screen
        name="List"
        component={CafeListScreen}
        options={{
          tabBarLabel: '목록',
          tabBarIcon: ListIcon,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: '설정',
          tabBarIcon: ProfileIcon,
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
