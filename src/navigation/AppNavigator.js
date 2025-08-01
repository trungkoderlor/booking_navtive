import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import FlashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/LoginScreen";
import OTPVerificationScreen from "../screens/OtpScreen";
import HomeScreen from "../screens/HomeScreen";

import AppointmentScreen from "../screens/AppointmentScreen";
import AppointmentDetailScreen from "../screens/AppointmentDetailScreen";

import ProfileScreen from "../screens/ProfileScreen";

import ClinicDetailScreen from "../screens/ClinicDetailScreen";
import ClinicListScreen from "../screens/ClinicListScreen";

import SpecialtyListScreen from "../screens/SpecialtyListScreen";
import SpecialtyDetailScreen from "../screens/SpecialtyDetailScreen";

import PostListScreen from "../screens/PostListScreen";
import PostDetailScreen from "../screens/PostDetailScreen";

import DoctorDetailScreen from "../screens/DoctorDetailScreen";
import DoctorListScreen from "../screens/DoctorListScreen";

import BookingScreen from "../screens/BookingScreen";
import UserInfoScreen from "../screens/UserInfoScreen";

import AboutScreen from "../screens/AboutScreen";
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Main Tab Navigator
const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: "none" },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Appointments" component={AppointmentScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName="FlashScreen"
      >
        {/* FlashScreen */}
        <Stack.Screen name="FlashScreen" component={FlashScreen} />

        {/* Auth screens */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen
          name="OTPVerification"
          component={OTPVerificationScreen}
        />

        {/* Main app */}
        <Stack.Screen name="MainApp" component={MainTabNavigator} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Appointments" component={AppointmentScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        {/* Appointment screens */}
        <Stack.Screen
          name="AppointmentDetail"
          component={AppointmentDetailScreen}
        />
        {/* Specialty screens */}
        <Stack.Screen name="SpecialtyList" component={SpecialtyListScreen} />
        <Stack.Screen
          name="SpecialtyDetail"
          component={SpecialtyDetailScreen}
        />
        {/* Post screens */}
        <Stack.Screen name="PostList" component={PostListScreen} />
        <Stack.Screen name="PostDetail" component={PostDetailScreen} />

        {/* Clinic screens */}
        <Stack.Screen name="ClinicDetail" component={ClinicDetailScreen} />
        <Stack.Screen name="ClinicList" component={ClinicListScreen} />

        {/* Doctor screens */}
        <Stack.Screen name="DoctorDetail" component={DoctorDetailScreen} />
        <Stack.Screen name="DoctorList" component={DoctorListScreen} />
        {/* Booking screen */}
        <Stack.Screen
          name="BookingScreen"
          component={BookingScreen}
          options={{ title: "Đặt lịch khám" }}
        />
        {/* User info screen */}
        <Stack.Screen
          name="UserInfo"
          component={UserInfoScreen}
          options={{ title: "Thông tin người dùng" }}
        />
        {/* About screen */}
        <Stack.Screen name="About" component={AboutScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
