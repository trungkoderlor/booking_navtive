import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Image, Alert,
  Animated, ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import DefaultLayout from '../layouts/DefaultLayout';
import { authService, bookingService } from '../service/api';
import images from '../assets/images';

const API_URL = "http://10.0.2.2:3003";

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [userInfo, setUserInfo] = useState(null);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [translateY] = useState(new Animated.Value(20));
  const [bookings, setBookings] = useState([]);
  const [pendingBookingCount, setPendingBookingCount] = useState(0); // [pending]
  const [completedBookingCount, setCompletedBookingCount] = useState(0); // [completed]
  const [confirmedBookingCount, setConfirmedBookingCount] = useState(0); // [cancelled]
  // Load user info when screen mounts
  useEffect(() => {
    loadUserInfo();

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true
      })
    ]).start();
  }, []);

  // Reload user info when screen is focused
  useFocusEffect(
    React.useCallback(() => {
      loadUserInfo();
      return () => { };
    }, [])
  );

  const loadUserInfo = async () => {
    try {
      const userDataString = await AsyncStorage.getItem('user');
      if (userDataString) {
        const userData = JSON.parse(userDataString);
        setUserInfo(userData);
      }
    } catch (error) {
      console.error('Lỗi khi tải thông tin người dùng:', error);
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Xác nhận đăng xuất',
      'Bạn có chắc chắn muốn đăng xuất khỏi ứng dụng?',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Đăng xuất',
          style: 'destructive',
          onPress: async () => {
            const result = await authService.logout();
            if (result.success) {
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              });
            } else {
              Alert.alert('Lỗi', result.message || 'Không thể đăng xuất');
            }
          },
        },
      ],
      { cancelable: true }
    );
  };
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await bookingService.getAllBookings();
        if (response.success) {
          const bookingFiltered = response.data.filter(booking => booking.userId === userInfo?._id);
          setBookings(bookingFiltered);
          setPendingBookingCount(bookingFiltered.filter(booking => booking.statusId === 'S1').length);
          setCompletedBookingCount(bookingFiltered.filter(booking => booking.statusId === 'S3').length);
          setConfirmedBookingCount(bookingFiltered.filter(booking => booking.statusId === 'S2').length);
        } else {
          console.error(response.message);
        }
      } catch (error) {
        console.error('Lỗi khi lấy lịch khám:', error);
      }
    };

    fetchBookings();
  }, []);
  return (
    <DefaultLayout>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerContent}>
            {/* Avatar and user info */}
            <View style={styles.profileInfo}>
              <View style={styles.avatarOuterContainer}>
                <View style={styles.avatarContainer}>
                  <Image
                    source={userInfo?.avatar
                      ? {
                        uri: userInfo.avatar.startsWith('http')
                          ? userInfo.avatar
                          : `${API_URL}/${userInfo.avatar}`
                      }
                      : images.defaultAvatar}
                    style={styles.avatar}
                  />
                </View>
              </View>
              <View style={styles.userInfoContainer}>
                <Text style={styles.userName}>{userInfo?.fullname || 'Người dùng'}</Text>
                <Text style={styles.userEmail}>{userInfo?.email || 'Email chưa cập nhật'}</Text>
              </View>
            </View>
          </View>

          {/* Profile summary */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{bookings.length}</Text>
              <Text style={styles.statLabel}>Lịch Khám</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{confirmedBookingCount}</Text>
              <Text style={styles.statLabel}>Đã Xác Nhận</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{completedBookingCount}</Text>
              <Text style={styles.statLabel}>Đã Khám</Text>
            </View>
          </View>
        </View>

        <Animated.View
          style={[
            styles.mainContent,
            {
              opacity: fadeAnim,
              transform: [{ translateY }]
            }
          ]}
        >
          <View style={styles.sectionTitle}>
            <Text style={styles.sectionTitleText}>Cài đặt tài khoản</Text>
          </View>

          <View style={styles.menuContainer}>
            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('UserInfo')}
            >
              <View style={[styles.menuIconContainer, { backgroundColor: '#E6F3FF' }]}>
                <Ionicons name="person-outline" size={20} color="#1976D2" />
              </View>
              <Text style={styles.menuItemText}>Thông tin cá nhân</Text>
              <Ionicons name="chevron-forward" size={20} color="#BBBBBB" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Appointments')}
            >
              <View style={[styles.menuIconContainer, { backgroundColor: '#E8F5E9' }]}>
                <Ionicons name="calendar-outline" size={20} color="#43A047" />
              </View>
              <Text style={styles.menuItemText}>Lịch khám bệnh</Text>
              <Ionicons name="chevron-forward" size={20} color="#BBBBBB" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Notifications')}
            >
              <View style={[styles.menuIconContainer, { backgroundColor: '#E1F5FE' }]}>
                <Ionicons name="notifications-outline" size={20} color="#0288D1" />
              </View>
              <Text style={styles.menuItemText}>Thông báo</Text>
              <Ionicons name="chevron-forward" size={20} color="#BBBBBB" />
            </TouchableOpacity>
          </View>

          <View style={styles.sectionTitle}>
            <Text style={styles.sectionTitleText}>Khác</Text>
          </View>

          <View style={styles.menuContainer}>
            {/* Thêm Cài đặt chung ở đây */}
            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Settings')}
            >
              <View style={[styles.menuIconContainer, { backgroundColor: '#E0F7FA' }]}>
                <Ionicons name="settings-outline" size={20} color="#00ACC1" />
              </View>
              <Text style={styles.menuItemText}>Cài đặt chung</Text>
              <Ionicons name="chevron-forward" size={20} color="#BBBBBB" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('About')}
            >
              <View style={[styles.menuIconContainer, { backgroundColor: '#E8EAF6' }]}>
                <Ionicons name="information-circle-outline" size={20} color="#3F51B5" />
              </View>
              <Text style={styles.menuItemText}>Về ứng dụng</Text>
              <Ionicons name="chevron-forward" size={20} color="#BBBBBB" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={handleLogout}
            >
              <View style={[styles.menuIconContainer, { backgroundColor: '#FFEBEE' }]}>
                <Ionicons name="log-out-outline" size={20} color="#E53935" />
              </View>
              <Text style={[styles.menuItemText, { color: '#E53935' }]}>Đăng xuất</Text>
              <Ionicons name="chevron-forward" size={20} color="#BBBBBB" />
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>
    </DefaultLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#1976D2',
    paddingTop: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 20,
  },
  headerContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarOuterContainer: {
    padding: 3,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  avatarContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
  },
  userInfoContainer: {
    marginLeft: 15,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  userEmail: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 3,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginHorizontal: 20,
    paddingVertical: 15,
    marginBottom: -25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1976D2',
  },
  statLabel: {
    fontSize: 12,
    color: '#90A4AE',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: '70%',
    backgroundColor: '#EEEEEE',
  },
  mainContent: {
    padding: 20,
  },
  sectionTitle: {
    marginBottom: 15,
    marginLeft: 5,
  },
  sectionTitleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#455A64',
  },
  menuContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  menuItemText: {
    flex: 1,
    fontSize: 15,
    color: '#37474F',
  }
});

export default ProfileScreen;