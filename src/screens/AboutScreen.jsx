import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image, Animated,
  TouchableOpacity, Linking, Dimensions
} from 'react-native';
import DefaultLayout from '../layouts/DefaultLayout';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const AboutScreen = () => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [translateY] = useState(new Animated.Value(20));

  useEffect(() => {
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

  const openWebsite = () => {
    Linking.openURL('https://medibook.vn');
  };

  return (
    <DefaultLayout>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Logo */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Ionicons name="medical" size={40} color="#1976D2" />
            <Text style={styles.logoText}>MediBook</Text>
          </View>
          <Text style={styles.version}>Phiên bản 1.0.0</Text>
        </View>

        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY }]
            }
          ]}
        >
          {/* App Introduction */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Giới thiệu</Text>
            <View style={styles.card}>
              <Text style={styles.paragraph}>
                MediBook là ứng dụng đặt lịch khám bệnh hàng đầu tại Việt Nam, kết nối bệnh nhân với mạng lưới bác sĩ chuyên khoa và phòng khám uy tín trên toàn quốc.
              </Text>
              <Text style={styles.paragraph}>
                Được phát triển bởi đội ngũ chuyên gia y tế và công nghệ, MediBook cam kết mang đến trải nghiệm đặt lịch khám bệnh dễ dàng, nhanh chóng và tiện lợi nhất.
              </Text>
            </View>
          </View>

          {/* Features */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tính năng nổi bật</Text>
            <View style={styles.card}>
              <View style={styles.featureItem}>
                <View style={[styles.featureIcon, { backgroundColor: '#E3F2FD' }]}>
                  <Ionicons name="calendar" size={24} color="#1976D2" />
                </View>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>Đặt lịch khám dễ dàng</Text>
                  <Text style={styles.featureDesc}>Chọn bác sĩ, ngày giờ và đặt lịch chỉ trong vài phút</Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <View style={[styles.featureIcon, { backgroundColor: '#E8F5E9' }]}>
                  <Ionicons name="person" size={24} color="#43A047" />
                </View>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>Hồ sơ bác sĩ chi tiết</Text>
                  <Text style={styles.featureDesc}>Thông tin đầy đủ về chuyên môn, kinh nghiệm và đánh giá</Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <View style={[styles.featureIcon, { backgroundColor: '#FFF8E1' }]}>
                  <Ionicons name="notifications" size={24} color="#FFA000" />
                </View>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>Nhắc lịch thông minh</Text>
                  <Text style={styles.featureDesc}>Nhận thông báo trước lịch hẹn và lời khuyên chuẩn bị</Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <View style={[styles.featureIcon, { backgroundColor: '#E1F5FE' }]}>
                  <Ionicons name="document-text" size={24} color="#0288D1" />
                </View>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>Quản lý hồ sơ y tế</Text>
                  <Text style={styles.featureDesc}>Lưu trữ và theo dõi lịch sử khám bệnh, đơn thuốc</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Partners */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Đối tác y tế</Text>
            <View style={styles.card}>
              <Text style={styles.paragraph}>
                MediBook hợp tác với mạng lưới hơn 500 bác sĩ và 100 phòng khám uy tín trên toàn quốc, bao gồm:
              </Text>
              <View style={styles.partnerList}>
                <View style={styles.partnerItem}>
                  <Ionicons name="medical-outline" size={20} color="#1976D2" style={styles.bulletIcon} />
                  <Text style={styles.partnerText}>Bệnh viện Đa khoa Trung ương</Text>
                </View>
                <View style={styles.partnerItem}>
                  <Ionicons name="medical-outline" size={20} color="#1976D2" style={styles.bulletIcon} />
                  <Text style={styles.partnerText}>Bệnh viện Bạch Mai</Text>
                </View>
                <View style={styles.partnerItem}>
                  <Ionicons name="medical-outline" size={20} color="#1976D2" style={styles.bulletIcon} />
                  <Text style={styles.partnerText}>Bệnh viện Chợ Rẫy</Text>
                </View>
                <View style={styles.partnerItem}>
                  <Ionicons name="medical-outline" size={20} color="#1976D2" style={styles.bulletIcon} />
                  <Text style={styles.partnerText}>Phòng khám Đa khoa Quốc tế</Text>
                </View>
                <View style={styles.partnerItem}>
                  <Ionicons name="medical-outline" size={20} color="#1976D2" style={styles.bulletIcon} />
                  <Text style={styles.partnerText}>Hệ thống Y tế Vinmec</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Benefits */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Lợi ích cho bệnh nhân</Text>
            <View style={styles.card}>
              <View style={styles.benefitItem}>
                <Ionicons name="time-outline" size={22} color="#1976D2" style={styles.benefitIcon} />
                <Text style={styles.benefitText}>Tiết kiệm thời gian chờ đợi</Text>
              </View>
              <View style={styles.benefitItem}>
                <Ionicons name="search-outline" size={22} color="#1976D2" style={styles.benefitIcon} />
                <Text style={styles.benefitText}>Tìm bác sĩ phù hợp dễ dàng</Text>
              </View>
              <View style={styles.benefitItem}>
                <Ionicons name="cash-outline" size={22} color="#1976D2" style={styles.benefitIcon} />
                <Text style={styles.benefitText}>Minh bạch về phí khám và điều trị</Text>
              </View>
              <View style={styles.benefitItem}>
                <Ionicons name="shield-checkmark-outline" size={22} color="#1976D2" style={styles.benefitIcon} />
                <Text style={styles.benefitText}>Bảo mật thông tin cá nhân và y tế</Text>
              </View>
              <View style={styles.benefitItem}>
                <Ionicons name="star-outline" size={22} color="#1976D2" style={styles.benefitIcon} />
                <Text style={styles.benefitText}>Chất lượng dịch vụ được đảm bảo</Text>
              </View>
            </View>
          </View>

          {/* Health Articles */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Thông tin sức khỏe</Text>
            <View style={styles.card}>
              <Text style={styles.paragraph}>
                MediBook thường xuyên cập nhật các bài viết sức khỏe từ các chuyên gia y tế hàng đầu, giúp bạn:
              </Text>
              <View style={styles.articleList}>
                <Text style={styles.articleItem}>• Tìm hiểu về các bệnh lý phổ biến</Text>
                <Text style={styles.articleItem}>• Hướng dẫn phòng ngừa bệnh tật</Text>
                <Text style={styles.articleItem}>• Cập nhật các phương pháp điều trị mới</Text>
                <Text style={styles.articleItem}>• Lời khuyên về lối sống lành mạnh</Text>
                <Text style={styles.articleItem}>• Thông tin về các triệu chứng cần chú ý</Text>
              </View>
            </View>
          </View>

          {/* Contact & Support */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Liên hệ & Hỗ trợ</Text>
            <View style={styles.card}>
              <View style={styles.contactItem}>
                <Ionicons name="mail-outline" size={22} color="#1976D2" style={styles.contactIcon} />
                <Text style={styles.contactText}>support@medibook.vn</Text>
              </View>
              <View style={styles.contactItem}>
                <Ionicons name="call-outline" size={22} color="#1976D2" style={styles.contactIcon} />
                <Text style={styles.contactText}>1900 1234</Text>
              </View>
              <View style={styles.contactItem}>
                <Ionicons name="globe-outline" size={22} color="#1976D2" style={styles.contactIcon} />
                <TouchableOpacity onPress={openWebsite}>
                  <Text style={[styles.contactText, styles.link]}>www.medibook.vn</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.contactItem}>
                <Ionicons name="time-outline" size={22} color="#1976D2" style={styles.contactIcon} />
                <Text style={styles.contactText}>Hỗ trợ: 8:00 - 20:00 (Thứ 2 - Chủ nhật)</Text>
              </View>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>© 2025 MediBook. Tất cả quyền được bảo lưu.</Text>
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
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  logoText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1976D2',
    marginLeft: 10,
  },
  version: {
    fontSize: 14,
    color: '#90A4AE',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#37474F',
    marginBottom: 12,
    marginLeft: 5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 22,
    color: '#455A64',
    marginBottom: 15,
  },
  featureItem: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'center',
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#37474F',
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 14,
    color: '#607D8B',
    lineHeight: 20,
  },
  partnerList: {
    marginTop: 10,
  },
  partnerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  bulletIcon: {
    marginRight: 10,
  },
  partnerText: {
    fontSize: 15,
    color: '#455A64',
    flex: 1,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  benefitIcon: {
    marginRight: 14,
    width: 24,
  },
  benefitText: {
    fontSize: 15,
    color: '#455A64',
    flex: 1,
  },
  articleList: {
    marginTop: 5,
  },
  articleItem: {
    fontSize: 15,
    color: '#455A64',
    marginBottom: 10,
    lineHeight: 22,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  contactIcon: {
    marginRight: 14,
    width: 24,
  },
  contactText: {
    fontSize: 15,
    color: '#455A64',
  },
  link: {
    color: '#1976D2',
    textDecorationLine: 'underline',
  },
  footer: {
    marginTop: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#90A4AE',
  }
});

export default AboutScreen;