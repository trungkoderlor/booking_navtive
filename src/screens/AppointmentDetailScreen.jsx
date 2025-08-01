import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StatusBar,
  Dimensions,
  Modal
} from 'react-native';
import DefaultLayout from '../layouts/DefaultLayout';
import { bookingService } from '../service/api';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation, useRoute } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const AppointmentDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { id } = route.params;

  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  useEffect(() => {
    fetchAppointmentDetail();
  }, []);

  const fetchAppointmentDetail = async () => {
    try {
      setLoading(true);
      const response = await bookingService.getBookingById(id);
      if (response.success) {
        setAppointment(response.data);
      } else {
        Alert.alert('Lỗi', 'Không thể tải thông tin lịch khám');
      }
    } catch (error) {
      console.error('Lỗi khi tải chi tiết lịch khám:', error);
      Alert.alert('Lỗi', 'Đã xảy ra lỗi khi tải thông tin lịch khám');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelAppointment = async () => {
    try {
      setCancelLoading(true);
      const response = await bookingService.cancelBooking(id);
      if (response.success) {
        setShowCancelModal(false);
        // Cập nhật trạng thái sau khi hủy
        fetchAppointmentDetail();
        Alert.alert('Thành công', 'Đã hủy lịch khám thành công');
      } else {
        Alert.alert('Lỗi', response.message || 'Không thể hủy lịch khám');
      }
    } catch (error) {
      console.error('Lỗi khi hủy lịch khám:', error);
      Alert.alert('Lỗi', 'Đã xảy ra lỗi khi hủy lịch khám');
    } finally {
      setCancelLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')} - ${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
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

  if (loading) {
    return (
      <DefaultLayout>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0D75D6" />
          <Text style={styles.loadingText}>Đang tải thông tin lịch khám...</Text>
        </View>
      </DefaultLayout>
    );
  }

  if (!appointment) {
    return (
      <DefaultLayout>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={80} color="#F44336" />
          <Text style={styles.errorTitle}>Không tìm thấy lịch khám</Text>
          <Text style={styles.errorText}>Lịch khám này có thể đã bị xóa hoặc không tồn tại</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Quay lại</Text>
          </TouchableOpacity>
        </View>
      </DefaultLayout>
    );
  }

  const statusConfig = getStatusConfig(appointment.statusId);
  const canCancel = appointment.statusId === 'S1' || appointment.statusId === 'S2';

  return (
    <DefaultLayout>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}

          >

          </TouchableOpacity>
          <Text style={styles.headerTitle}>Chi tiết lịch khám</Text>
          <View style={styles.rightPlaceholder} />
        </View>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {/* Status Card */}
          <View style={[styles.statusCard, { backgroundColor: statusConfig.bgColor }]}>
            <View style={styles.statusIconContainer}>
              <Ionicons name={statusConfig.icon} size={32} color={statusConfig.color} />
            </View>
            <View style={styles.statusTextContainer}>
              <Text style={[styles.statusTitle, { color: statusConfig.color }]}>
                {statusConfig.text}
              </Text>
              <Text style={[styles.statusDesc, { color: statusConfig.color }]}>
                {appointment.statusId === 'S1' && 'Lịch khám đang chờ xác nhận từ phòng khám'}
                {appointment.statusId === 'S2' && 'Lịch khám đã được xác nhận, vui lòng đến đúng giờ'}
                {appointment.statusId === 'S3' && 'Bạn đã hoàn thành buổi khám này'}
                {appointment.statusId === 'S4' && 'Lịch khám này đã bị hủy'}
              </Text>
            </View>
          </View>

          {/* Appointment Info Card */}
          <View style={styles.infoCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Thông tin lịch hẹn</Text>
              <View style={styles.idContainer}>
                <Text style={styles.idLabel}>Mã lịch khám:</Text>
                <Text style={styles.idValue}>#{appointment._id?.slice(-6).toUpperCase()}</Text>
              </View>
            </View>

            <View style={styles.cardContent}>
              <View style={styles.infoRow}>
                <Ionicons name="calendar-outline" size={20} color="#455A64" style={styles.infoIcon} />
                <Text style={styles.infoLabel}>Ngày khám:</Text>
                <Text style={styles.infoValue}>{formatDate(appointment.createdAt)}</Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="time-outline" size={20} color="#455A64" style={styles.infoIcon} />
                <Text style={styles.infoLabel}>Giờ khám:</Text>
                <Text style={styles.infoValue}>{appointment.scheduleId?.time || "08:00 - 09:00"}</Text>
              </View>





              <View style={styles.infoRow}>
                <Ionicons name="create-outline" size={20} color="#455A64" style={styles.infoIcon} />
                <Text style={styles.infoLabel}>Ngày đặt:</Text>
                <Text style={styles.infoValue}>{formatDateTime(appointment.createdAt)}</Text>
              </View>
            </View>
          </View>

          {/* Doctor Info Card */}
          <View style={styles.infoCard}>
            <Text style={styles.cardTitle}>Thông tin bác sĩ</Text>
            <View style={styles.doctorSection}>
              <Image
                source={require('../assets/images/doctor-avatar.png')}
                style={styles.doctorAvatar}
              />
              <View style={styles.doctorInfo}>
                <Text style={styles.doctorName}>
                  {appointment.doctorId?.userId?.fullname || "Phó giáo sư Trần Văn Tuấn"}
                </Text>
                <Text style={styles.doctorSpecialty}>
                  {appointment.doctorId?.specialty || "Chuyên khoa Nội Tổng hợp"}
                </Text>
                <View style={styles.clinicContainer}>
                  <Ionicons name="location-outline" size={16} color="#78909C" />
                  <Text style={styles.clinicName} numberOfLines={2}>
                    {appointment.doctorId?.clinics?.[0]?.name || "Bệnh Viện Chợ Rẫy"}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Patient Info Card */}
          <View style={styles.infoCard}>
            <Text style={styles.cardTitle}>Thông tin bệnh nhân</Text>
            <View style={styles.cardContent}>
              <View style={styles.infoRow}>
                <Ionicons name="person-outline" size={20} color="#455A64" style={styles.infoIcon} />
                <Text style={styles.infoLabel}>Họ tên:</Text>
                <Text style={styles.infoValue}>{appointment.info?.fullname || "Trần Văn Hùng"}</Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="call-outline" size={20} color="#455A64" style={styles.infoIcon} />
                <Text style={styles.infoLabel}>Điện thoại:</Text>
                <Text style={styles.infoValue}>{appointment.info?.phone || "0912345678"}</Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="mail-outline" size={20} color="#455A64" style={styles.infoIcon} />
                <Text style={styles.infoLabel}>Email:</Text>
                <Text style={styles.infoValue}>{appointment.info?.email || "patient@example.com"}</Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="calendar-outline" size={20} color="#455A64" style={styles.infoIcon} />
                <Text style={styles.infoLabel}>Ngày sinh:</Text>
                <Text style={styles.infoValue}>{appointment.info?.dob || "01/01/1980"}</Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="transgender-outline" size={20} color="#455A64" style={styles.infoIcon} />
                <Text style={styles.infoLabel}>Giới tính:</Text>
                <Text style={styles.infoValue}>{appointment.info?.gender === 'male' ? 'Nam' : 'Nữ'}</Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="home-outline" size={20} color="#455A64" style={styles.infoIcon} />
                <Text style={styles.infoLabel}>Địa chỉ:</Text>
                <Text style={styles.infoValue}>{appointment.info?.address || "123 Đường Nguyễn Văn Linh, Quận 7, TP.HCM"}</Text>
              </View>
            </View>
          </View>

          {/* Note Card */}
          {appointment.note && (
            <View style={styles.infoCard}>
              <Text style={styles.cardTitle}>Ghi chú</Text>
              <View style={styles.noteContainer}>
                <Text style={styles.noteText}>{appointment.note}</Text>
              </View>
            </View>
          )}

          {/* Buttons Section */}
          <View style={styles.buttonsContainer}>
            {canCancel && (
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowCancelModal(true)}
              >
                <Ionicons name="close-circle-outline" size={20} color="#F44336" style={styles.buttonIcon} />
                <Text style={styles.cancelButtonText}>Hủy lịch khám</Text>
              </TouchableOpacity>
            )}


          </View>
        </ScrollView>
      </View>

      {/* Cancel Confirmation Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showCancelModal}
        onRequestClose={() => setShowCancelModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Ionicons name="alert-circle-outline" size={48} color="#F44336" />
              <Text style={styles.modalTitle}>Xác nhận hủy lịch</Text>
            </View>
            <Text style={styles.modalText}>
              Bạn có chắc chắn muốn hủy lịch khám này không? Hành động này không thể hoàn tác.
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() => setShowCancelModal(false)}
                disabled={cancelLoading}
              >
                <Text style={styles.modalCancelButtonText}>Không, giữ lại</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalConfirmButton}
                onPress={handleCancelAppointment}
                disabled={cancelLoading}
              >
                {cancelLoading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.modalConfirmButtonText}>Có, hủy lịch</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </DefaultLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  backBtn: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#263238',
  },
  rightPlaceholder: {
    width: 24,
  },
  scrollView: {
    flex: 1,
    padding: 15,
  },
  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 15,
    borderRadius: 12,
  },
  statusIconContainer: {
    marginRight: 16,
  },
  statusTextContainer: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statusDesc: {
    fontSize: 14,
    opacity: 0.9,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 12,
  },
  idContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  idLabel: {
    fontSize: 12,
    color: '#78909C',
    marginRight: 4,
  },
  idValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0D75D6',
  },
  cardContent: {
    backgroundColor: '#FAFBFC',
    borderRadius: 8,
    padding: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoIcon: {
    width: 24,
    marginRight: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#455A64',
    width: 90,
  },
  infoValue: {
    flex: 1,
    fontSize: 14,
    color: '#263238',
    fontWeight: '500',
  },
  doctorSection: {
    flexDirection: 'row',
    backgroundColor: '#FAFBFC',
    padding: 16,
    borderRadius: 8,
  },
  doctorAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
    backgroundColor: '#E3F2FD',
  },
  doctorInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  doctorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 4,
  },
  doctorSpecialty: {
    fontSize: 14,
    color: '#0D75D6',
    marginBottom: 8,
  },
  clinicContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  clinicName: {
    fontSize: 14,
    color: '#455A64',
    marginLeft: 4,
    flex: 1,
  },
  noteContainer: {
    backgroundColor: '#FAFBFC',
    padding: 12,
    borderRadius: 8,
  },
  noteText: {
    fontSize: 14,
    color: '#455A64',
    lineHeight: 20,
  },
  buttonsContainer: {
    marginTop: 10,
    marginBottom: 30,
  },
  cancelButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    borderWidth: 1,
    borderColor: '#FFCDD2',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F44336',
  },
  rescheduleButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0D75D6',
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 24,
    shadowColor: "#0D75D6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  rescheduleButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  buttonIcon: {
    marginRight: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
  },
  loadingText: {
    marginTop: 15,
    color: '#455A64',
    fontSize: 16,
    fontWeight: '500',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
    padding: 30,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263238',
    marginTop: 20,
    marginBottom: 12,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 15,
    color: '#78909C',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  backButton: {
    backgroundColor: '#0D75D6',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: width * 0.85,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263238',
    marginTop: 16,
  },
  modalText: {
    fontSize: 16,
    color: '#455A64',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalCancelButton: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    borderRadius: 25,
    paddingVertical: 12,
    marginRight: 12,
    alignItems: 'center',
  },
  modalCancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#455A64',
  },
  modalConfirmButton: {
    flex: 1,
    backgroundColor: '#F44336',
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: 'center',
  },
  modalConfirmButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
});

export default AppointmentDetailScreen;