import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, Image, TextInput, RefreshControl } from 'react-native';
import DefaultLayout from '../layouts/DefaultLayout';
import { Dimensions } from 'react-native';
import { specialtyService } from '../service/api';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const API_URL = "http://10.0.2.2:3003/";
const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width - 36) / 2;

const SpecialtyListScreen = () => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [specialties, setSpecialties] = useState([]);
  const [filteredSpecialties, setFilteredSpecialties] = useState([]);
  const [searchText, setSearchText] = useState('');
  const navigation = useNavigation();

  const fetchSpecialties = useCallback(async () => {
    try {
      const response = await specialtyService.getAllSpecialties();
      if (response.success) {
        setSpecialties(response.data);
        setFilteredSpecialties(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError('Không thể tải danh sách chuyên khoa.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchSpecialties();
  }, [fetchSpecialties]);

  const handleSearch = (text) => {
    setSearchText(text);
    if (text) {
      const filtered = specialties.filter(specialty =>
        specialty.name.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredSpecialties(filtered);
    } else {
      setFilteredSpecialties(specialties);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchSpecialties();
  }, [fetchSpecialties]);

  const renderSpecialtyItem = ({ item, index }) => (
    <TouchableOpacity
      style={[
        styles.specialtyContainer,
        { marginLeft: index % 2 === 0 ? 12 : 6, marginRight: index % 2 === 0 ? 6 : 12 }
      ]}
      onPress={() => navigation.navigate('SpecialtyDetail', { slug: item.slug })}
      activeOpacity={0.8}
    >
      <View style={styles.specialtyCard}>
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: `${API_URL}${item.avatar}` || 'https://via.placeholder.com/100?text=Specialty'
            }}
            style={styles.specialtyImage}
            resizeMode="cover"
          />
        </View>
        <View style={styles.specialtyInfo}>
          <Text style={styles.specialtyName} numberOfLines={2}>{item.name}</Text>
          {/* <View style={styles.doctorCount}>
            <MaterialIcons name="people" size={16} color="#0D75D6" />
            <Text style={styles.doctorCountText}>{item.doctorCount || '24'} bác sĩ</Text>
          </View> */}
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <DefaultLayout>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2196F3" />
          <Text style={styles.loadingText}>Đang tải chuyên khoa...</Text>
        </View>
      </DefaultLayout>
    );
  }

  if (error) {
    return (
      <DefaultLayout>
        <View style={styles.errorContainer}>
          <MaterialIcons name="error-outline" size={60} color="#ff6b6b" />
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchSpecialties}>
            <Text style={styles.retryText}>Thử lại</Text>
          </TouchableOpacity>
        </View>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <View style={styles.headerContainer}>
        <Text style={styles.specialtyHeader}>Chuyên khoa</Text>

        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm chuyên khoa..."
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

      {filteredSpecialties.length > 0 ? (
        <FlatList
          data={filteredSpecialties}
          renderItem={renderSpecialtyItem}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.listContainer}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      ) : (
        <View style={styles.noResultContainer}>
          <MaterialIcons name="search-off" size={60} color="#ccc" />
          <Text style={styles.noResultText}>Không tìm thấy chuyên khoa phù hợp</Text>
        </View>
      )}
    </DefaultLayout>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 5,
  },
  specialtyHeader: {
    marginHorizontal: 3,
    marginBottom: 15,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 10,
    borderRadius: 10,
    marginBottom: 10,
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
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: '#ff6b6b',
    textAlign: 'center',
    marginVertical: 15,
    fontSize: 16,
  },
  retryButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryText: {
    color: 'white',
    fontWeight: 'bold',
  },
  listContainer: {
    paddingTop: 5,
    paddingBottom: 20,
  },
  specialtyContainer: {
    width: ITEM_WIDTH,
    marginVertical: 9,
  },
  specialtyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  imageContainer: {
    width: '100%',
    height: 120,
    backgroundColor: '#E6F4FF',
  },
  specialtyImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  specialtyInfo: {
    padding: 4,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',

  },
  specialtyName: {
    color: '#333',
    fontSize: 15,
    fontWeight: 'bold',
    height: 40,
    marginTop: 4,
  },
  doctorCount: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  doctorCountText: {
    marginLeft: 4,
    fontSize: 13,
    color: '#777',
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

export default SpecialtyListScreen;