import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, Image, TextInput, Dimensions } from 'react-native';
import DefaultLayout from '../layouts/DefaultLayout';
import { doctorService } from '../service/api';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const API_URL = "http://10.0.2.2:3003/";
const { width } = Dimensions.get('window');

const DoctorListScreen = () => {
  const navigation = useNavigation();
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await doctorService.getAllDoctors();
        if (response.success) {
          setDoctors(response.data);
          setFilteredDoctors(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError('Không thể tải danh sách bác sĩ.');
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const handleSearch = (text) => {
    setSearchText(text);
    const filtered = doctors.filter((doctor) => {
      const fullname = doctor.userId?.fullname?.toLowerCase() || '';
      const specialty = doctor.specialties && doctor.specialties.length > 0
        ? doctor.specialties[0]?.name?.toLowerCase() || ''
        : '';

      const searchQuery = text.toLowerCase();
      return fullname.includes(searchQuery) || specialty.includes(searchQuery);
    });
    setFilteredDoctors(filtered);
  };

  const renderDoctorItem = ({ item }) => (
    <TouchableOpacity
      style={styles.doctorContainer}
      onPress={() => navigation.navigate('DoctorDetail', { id: item._id, slug: item.userId?.slug })}
    >
      <View style={styles.doctorCard}>
        <Image
          source={{
            uri: `${API_URL}${item.userId?.avatar}` || 'https://via.placeholder.com/100?text=Doctor'
          }}
          style={styles.doctorAvatar}
        />
        <View style={styles.doctorInfoContainer}>
          <Text style={styles.doctorName}>{item.userId?.fullname}</Text>
          <View style={styles.specialtyContainer}>
            <MaterialIcons name="medical-services" size={14} color="#0D75D6" />
            <Text style={styles.doctorSpecialty} numberOfLines={1}>
              {item.specialties && item.specialties.length > 0 ? item.specialties[0]?.name : 'Bác sĩ'}
            </Text>
          </View>

          <View style={styles.experienceContainer}>
            <MaterialIcons name="cast-for-education" size={14} color="#777" />
            <Text style={styles.experienceText}>
              {item.experience || 'Trên 5 năm kinh nghiệm'}
            </Text>
          </View>

          <View style={styles.ratingContainer}>
            <MaterialIcons name="star" size={14} color="#FFB800" />
            <Text style={styles.ratingText}>
              {item.rating || '4.8'} ({item.reviewCount || '124'})
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <DefaultLayout>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2196F3" />
          <Text style={styles.loadingText}>Đang tải danh sách bác sĩ...</Text>
        </View>
      </DefaultLayout>
    );
  }

  if (error) {
    return (
      <DefaultLayout>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeaderContainer}>
          <Text style={styles.sectionTitle}>Bác sĩ</Text>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm theo tên, chuyên khoa..."
            value={searchText}
            onChangeText={handleSearch}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Ionicons name="close-circle" size={18} color="#888" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {filteredDoctors.length > 0 ? (
        <FlatList
          data={filteredDoctors}
          renderItem={renderDoctorItem}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.listContainer}
        />
      ) : (
        <View style={styles.noResultContainer}>
          <MaterialIcons name="search-off" size={60} color="#ccc" />
          <Text style={styles.noResultText}>Không tìm thấy bác sĩ phù hợp</Text>
        </View>
      )}
    </DefaultLayout>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    paddingHorizontal: 15,
  },
  sectionContainer: {
    paddingHorizontal: 15,
  },
  sectionHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    paddingTop: 10,
    paddingLeft: 12,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 10,
    borderRadius: 10,
    marginBottom: 15,
    height: 45,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    paddingVertical: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
  },
  doctorContainer: {
    marginVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    overflow: 'hidden',
  },
  doctorCard: {
    flexDirection: 'row',
    padding: 12,
  },
  doctorAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E6F4FF',
  },
  doctorInfoContainer: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  doctorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  specialtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  doctorSpecialty: {
    fontSize: 14,
    color: '#0D75D6',
    marginLeft: 5,
    flex: 1,
  },
  experienceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  experienceText: {
    fontSize: 13,
    color: '#777',
    marginLeft: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 13,
    color: '#777',
    marginLeft: 5,
  },
  noResultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  noResultText: {
    marginTop: 10,
    fontSize: 16,
    color: '#888',
  },
});

export default DoctorListScreen;