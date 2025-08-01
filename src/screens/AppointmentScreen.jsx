import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  StatusBar,
  Dimensions
} from 'react-native';
import DefaultLayout from '../layouts/DefaultLayout';
import { bookingService } from '../service/api';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const AppointmentScreen = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      const response = await bookingService.getAllBookings();
      if (response.success) {
        // Sắp xếp lịch hẹn theo thời gian tạo (mới nhất lên đầu)
        const sortedAppointments = [...response.data].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setAppointments(sortedAppointments);
      } else {
        console.error('Lỗi khi tải lịch khám:', response.message);
      }
    } catch (error) {
      console.error('Lỗi khi tải lịch khám:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadAppointments();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
  };

  const getStatusConfig = (statusId) => {
    switch (statusId) {
      case 'S1':
        return {
          text: 'Chờ xác nhận',
          color: '#FF9800',
          bgColor: '#FFF8E1',
          icon: 'time-outline'
        };
      case 'S2':
        return {
          text: 'Đã xác nhận',
          color: '#2196F3',
          bgColor: '#E3F2FD',
          icon: 'checkmark-circle-outline'
        };
      case 'S3':
        return {
          text: 'Đã khám',
          color: '#4CAF50',
          bgColor: '#E8F5E9',
          icon: 'medical-outline'
        };
      case 'S4':
        return {
          text: 'Đã hủy',
          color: '#F44336',
          bgColor: '#FFEBEE',
          icon: 'close-circle-outline'
        };
      default:
        return {
          text: 'Chờ xác nhận',
          color: '#FF9800',
          bgColor: '#FFF8E1',
          icon: 'time-outline'
        };
    }
  };

  if (loading && !refreshing) {
    return (
      <DefaultLayout>
        <View style={styles.loadingContainer}>
          <View style={styles.loadingCard}>
            <ActivityIndicator size="large" color="#0D75D6" />
            <Text style={styles.loadingText}>Đang tải lịch khám...</Text>
          </View>
        </View>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Lịch hẹn đã đặt</Text>
          {appointments.length > 0 && (
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{appointments.length}</Text>
            </View>
          )}
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={["#0D75D6"]}
              tintColor="#0D75D6"
            />
          }
        >
          {appointments.length === 0 ? (
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconContainer}>
                <Ionicons name="calendar-outline" size={80} color="#90CAF9" />
              </View>
              <Text style={styles.emptyTitle}>Bạn chưa có lịch khám nào</Text>
              <Text style={styles.emptyText}>
                Hãy đặt lịch khám với bác sĩ để được tư vấn và chăm sóc sức khỏe tốt nhất
              </Text>
              <TouchableOpacity
                style={styles.bookButton}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('DoctorListScreen')}
              >
                <Ionicons name="add-circle-outline" size={20} color="#fff" style={styles.buttonIcon} />
                <Text style={styles.bookButtonText}>Đặt lịch ngay</Text>
              </TouchableOpacity>
            </View>
          ) : (
            appointments.map((appointment, index) => {
              const statusConfig = getStatusConfig(appointment.statusId);

              return (
                <TouchableOpacity
                  key={appointment._id || index}
                  style={styles.appointmentCard}
                  activeOpacity={0.9}
                  onPress={() => navigation.navigate('AppointmentDetail', { id: appointment._id })}
                >
                  {/* Phần đầu thẻ */}
                  <View style={[styles.cardHeader, { backgroundColor: statusConfig.bgColor }]}>
                    <View style={styles.statusContainer}>
                      <Ionicons name={statusConfig.icon} size={16} color={statusConfig.color} />
                      <Text style={[styles.statusTextSmall, { color: statusConfig.color }]}>
                        {statusConfig.text}
                      </Text>
                    </View>
                    <Text style={styles.appointmentId}>
                      #{appointment._id?.slice(-5).toUpperCase() || "A1B2C3"}
                    </Text>
                  </View>

                  {/* Phần thông tin chính */}
                  <View style={styles.cardContent}>
                    <View style={styles.mainContentRow}>
                      {/* Cột avatar */}
                      <Image
                        source={require('../assets/images/doctor-avatar.png')}
                        style={styles.avatar}
                      />

                      {/* Cột thông tin */}
                      <View style={styles.infoContainer}>
                        <View style={styles.patientRow}>
                          <Text style={styles.labelText}>Bệnh nhân: </Text>
                          <Text style={styles.patientName}>{appointment.info?.fullname || "Trần Văn Hùng"}</Text>
                        </View>

                        <View style={styles.doctorRow}>
                          <Text style={styles.labelText}>Bác sĩ: </Text>
                          <Text style={styles.doctorName}>
                            {appointment.doctorId?.userId?.fullname || "Phó giáo sư Trần Văn Tuấn"}
                          </Text>
                        </View>

                        <View style={styles.locationRow}>
                          <Text style={styles.labelText}>Nơi khám: </Text>
                          <Text style={styles.locationText} numberOfLines={1}>
                            {appointment.doctorId?.clinics?.[0]?.name || "Bệnh Viện Chợ Rẫy"}
                          </Text>
                        </View>
                      </View>
                    </View>

                    {/* Phần thời gian và trạng thái */}
                    <View style={styles.timeAndStatusRow}>
                      <View style={styles.timeContainer}>
                        <View style={styles.timeIconContainer}>
                          <Ionicons name="time-outline" size={16} color="#0D75D6" />
                        </View>
                        <View style={styles.timeColumn}>
                          <Text style={styles.timeText}>
                            {appointment.scheduleId?.time || "08:00 - 09:00"}
                          </Text>
                          <Text style={styles.dateText}>
                            {formatDate(appointment.createdAt) || "02/01/2026"}
                          </Text>
                        </View>
                      </View>

                      <View style={styles.viewDetailContainer}>
                        <Text style={styles.viewDetailText}>Xem chi tiết</Text>
                        <Ionicons name="chevron-forward" size={16} color="#0D75D6" />
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>

        {appointments.length > 0 && (
          <TouchableOpacity
            style={styles.floatingButton}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('DoctorList')}
          >
            <Ionicons name="add" size={24} color="#fff" />
          </TouchableOpacity>
        )}
      </View>
    </DefaultLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#263238',
    flex: 1,
  },
  countBadge: {
    backgroundColor: '#0D75D6',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    minWidth: 30,
    alignItems: 'center',
  },
  countText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  loadingCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    width: width * 0.8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  loadingText: {
    marginTop: 15,
    color: '#455A64',
    fontSize: 16,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingBottom: 80, // Space for floating button
  },
  appointmentCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 4,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusTextSmall: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  appointmentId: {
    fontSize: 12,
    color: '#78909C',
    fontWeight: '500',
  },
  cardContent: {
    padding: 15,
  },
  mainContentRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15,
    backgroundColor: '#E3F2FD',
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  patientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  doctorRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  labelText: {
    fontSize: 14,
    color: '#78909C',
    width: 80,
  },
  patientName: {
    fontSize: 14,
    color: '#263238',
    fontWeight: '600',
    flex: 1,
  },
  doctorName: {
    fontSize: 14,
    color: '#0D75D6',
    fontWeight: '500',
    flex: 1,
  },
  locationText: {
    fontSize: 14,
    color: '#455A64',
    flex: 1,
  },
  timeAndStatusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 15,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeIconContainer: {
    marginRight: 8,
  },
  timeColumn: {
    flexDirection: 'column',
  },
  timeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0D75D6',
    marginBottom: 3,
  },
  dateText: {
    fontSize: 12,
    color: '#78909C',
  },
  viewDetailContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewDetailText: {
    fontSize: 14,
    color: '#0D75D6',
    marginRight: 4,
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 40,
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 15,
    color: '#78909C',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  bookButton: {
    flexDirection: 'row',
    backgroundColor: '#0D75D6',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: "#0D75D6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonIcon: {
    marginRight: 8,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  floatingButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#0D75D6',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
});

export default AppointmentScreen;