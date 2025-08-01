import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  ScrollView, Alert, ActivityIndicator, Image, Animated,
  Dimensions
} from 'react-native';
import DefaultLayout from '../layouts/DefaultLayout';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { userService } from '../service/api';
import Ionicons from 'react-native-vector-icons/Ionicons';

const API_URL = "http://10.0.2.2:3003";
const { width } = Dimensions.get('window');

const UserInfoScreen = ({ navigation }) => {
  const [userData, setUserData] = useState({
    fullname: '',
    phone: '',
    address: '',
    birthyear: '',
    gender: 'male',
    email: '',
    avatar: null,
  });
  const [loading, setLoading] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    loadUserData();

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true
    }).start();
  }, []);

  const loadUserData = async () => {
    try {
      const userDataString = await AsyncStorage.getItem('user');
      if (userDataString) {
        const data = JSON.parse(userDataString);
        setUserData({
          id: data.id,
          fullname: data.fullname || '',
          phone: data.phone || '',
          address: data.address || '',
          birthyear: data.birthyear ? data.birthyear.toString() : '',
          email: data.email || '',
          gender: data.gender || 'male',
          avatar: data.avatar || null,
        });
      }
    } catch (error) {
      console.error('Lỗi khi tải thông tin người dùng:', error);
    }
  };

  const handleInputChange = (field, value) => {
    setUserData(prev => {
      const updated = { ...prev, [field]: value };
      setHasChanges(true);
      return updated;
    });
  };

  const handleSave = async () => {
    if (!userData.fullname) {
      Alert.alert('Lỗi', 'Vui lòng nhập họ tên');
      return;
    }

    setLoading(true);
    try {
      const result = await userService.updateProfile(userData);

      if (result.success) {
        const updatedUser = { ...userData };
        await AsyncStorage.setItem('user', JSON.stringify(updatedUser));

        Alert.alert('Thành công', 'Cập nhật thông tin thành công');
        setHasChanges(false);
      } else {
        Alert.alert('Lỗi', result.message || 'Cập nhật thông tin thất bại');
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Đã xảy ra lỗi khi cập nhật thông tin');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DefaultLayout>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerBackground}>
            <Text style={styles.headerTitle}>Thông tin cá nhân</Text>
          </View>
        </View>

        <Animated.View
          style={[styles.formContainer, {
            opacity: fadeAnim, transform: [{
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [50, 0]
              })
            }]
          }]}
        >
          {/* Avatar Section */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarOuterContainer}>
              <View style={styles.avatarBorder}>
                <View style={styles.avatarInnerContainer}>
                  {userData.avatar ? (
                    <Image
                      source={{
                        uri: userData.avatar.startsWith('http')
                          ? userData.avatar
                          : `${API_URL}${userData.avatar}`
                      }}
                      style={styles.avatar}
                    />
                  ) : (
                    <View style={styles.avatarPlaceholder}>
                      <Ionicons name="person" size={50} color="#90CAF9" />
                    </View>
                  )}
                </View>
              </View>
            </View>
            <Text style={styles.username}>{userData.fullname || 'Người dùng'}</Text>
          </View>

          <View style={styles.formDivider} />

          <View style={styles.formSection}>
            <Text style={styles.sectionTitle}>Thông tin cơ bản</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Họ và tên</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="person-outline" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={userData.fullname}
                  onChangeText={(text) => handleInputChange('fullname', text)}
                  placeholder="Nhập họ và tên"
                  placeholderTextColor="#999"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="mail-outline" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, styles.disabledInput]}
                  value={userData.email}
                  editable={false}
                  placeholder="Email"
                  placeholderTextColor="#999"
                />
              </View>
              <Text style={styles.helperText}>Email không thể thay đổi</Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Số điện thoại</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="call-outline" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={userData.phone}
                  onChangeText={(text) => handleInputChange('phone', text)}
                  keyboardType="phone-pad"
                  placeholder="Nhập số điện thoại"
                  placeholderTextColor="#999"
                />
              </View>
            </View>
          </View>

          <View style={styles.formDivider} />

          <View style={styles.formSection}>
            <Text style={styles.sectionTitle}>Thông tin chi tiết</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Địa chỉ</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="location-outline" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={userData.address}
                  onChangeText={(text) => handleInputChange('address', text)}
                  placeholder="Nhập địa chỉ"
                  placeholderTextColor="#999"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Năm sinh</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="calendar-outline" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={userData.birthyear}
                  onChangeText={(text) => handleInputChange('birthyear', text)}
                  keyboardType="numeric"
                  placeholder="Nhập năm sinh"
                  placeholderTextColor="#999"
                  maxLength={4}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Giới tính</Text>
              <View style={styles.genderContainer}>
                <TouchableOpacity
                  style={[
                    styles.genderOption,
                    userData.gender === 'male' && styles.genderSelected
                  ]}
                  activeOpacity={0.7}
                  onPress={() => handleInputChange('gender', 'male')}
                >
                  <Ionicons
                    name={userData.gender === 'male' ? "male" : "male-outline"}
                    size={18}
                    color={userData.gender === 'male' ? "#fff" : "#666"}
                    style={{ marginRight: 8 }}
                  />
                  <Text style={userData.gender === 'male' ? styles.genderSelectedText : styles.genderText}>Nam</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.genderOption,
                    userData.gender === 'female' && styles.genderSelected
                  ]}
                  activeOpacity={0.7}
                  onPress={() => handleInputChange('gender', 'female')}
                >
                  <Ionicons
                    name={userData.gender === 'female' ? "female" : "female-outline"}
                    size={18}
                    color={userData.gender === 'female' ? "#fff" : "#666"}
                    style={{ marginRight: 8 }}
                  />
                  <Text style={userData.gender === 'female' ? styles.genderSelectedText : styles.genderText}>Nữ</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.saveButton, !hasChanges && styles.disabledButton]}
            activeOpacity={0.8}
            onPress={handleSave}
            disabled={!hasChanges || loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <>
                <Ionicons name="save-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
                <Text style={styles.saveButtonText}>Lưu thông tin</Text>
              </>
            )}
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </DefaultLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  header: {
    height: 120,
    overflow: 'hidden',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: -40,
  },
  headerBackground: {
    height: '100%',
    width: '100%',
    backgroundColor: '#1976D2',
    justifyContent: 'flex-end',
    paddingBottom: 50,
    paddingHorizontal: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    margin: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginTop: 40,
  },
  avatarSection: {
    alignItems: 'center',
    marginTop: -50,
    marginBottom: 16,
  },
  avatarOuterContainer: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  avatarBorder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#1976D2',
    padding: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInnerContainer: {
    width: 104,
    height: 104,
    borderRadius: 52,
    borderWidth: 2,
    borderColor: '#fff',
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f0f0f0',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  username: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 10,
  },
  formDivider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 20,
  },
  formSection: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976D2',
    marginBottom: 16,
    paddingHorizontal: 5,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    color: '#333',
    paddingHorizontal: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  inputIcon: {
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingRight: 15,
    fontSize: 16,
    color: '#333',
  },
  disabledInput: {
    backgroundColor: '#f8f9fa',
    color: '#6c757d',
  },
  helperText: {
    fontSize: 12,
    color: '#888',
    marginTop: 5,
    marginLeft: 4,
  },
  genderContainer: {
    flexDirection: 'row',
    marginTop: 4,
  },
  genderOption: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    backgroundColor: '#fff',
  },
  genderSelected: {
    backgroundColor: '#1976D2',
    borderColor: '#1976D2',
  },
  genderText: {
    color: '#333',
    fontSize: 16,
  },
  genderSelectedText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  saveButton: {
    flexDirection: 'row',
    backgroundColor: '#0D75D6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    shadowColor: "#1976D2",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  disabledButton: {
    backgroundColor: '#90CAF9',
    shadowOpacity: 0.1,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});

export default UserInfoScreen;