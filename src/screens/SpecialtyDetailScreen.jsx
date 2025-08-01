import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image, Dimensions, ScrollView, TouchableOpacity, ImageBackground } from 'react-native';
import DefaultLayout from '../layouts/DefaultLayout';
import { specialtyService } from '../service/api';
import RenderHTML from 'react-native-render-html';
const { width } = Dimensions.get('window');
import images from '../assets/images';
import { useNavigation } from '@react-navigation/native';
const SpecialtyDetailScreen = ({ route }) => {
  const API_URL = "http://10.0.2.2:3003/";
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [specialty, setSpecialty] = useState({});
  const navigation = useNavigation();
  const { slug } = route.params;
  useEffect(() => {
    const fetchSpecialtyDetails = async () => {
      try {
        const response = await specialtyService.getSpecialtyBySlug(slug);
        if (response.success) {
          setSpecialty(response.data);
        } else {
          setError(response.message || 'Failed to load specialty details.');
        }
      } catch (err) {
        setError('An error occurred while fetching specialty details.');
      } finally {
        setLoading(false);
      }
    };

    fetchSpecialtyDetails();
  }, [slug]);
  const renderDoctorItem = ({ item }) => (
    <TouchableOpacity
      key={item._id}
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
        <Text style={styles.doctorName}>{item.userId?.fullname}</Text>
        <Text style={styles.doctorSpecialty} numberOfLines={1}>
          {item.specialties && item.specialties.length > 0 ? item.specialties[0]?.name : 'Bác sĩ'}
        </Text>
      </View>
    </TouchableOpacity>
  );
  if (loading) {
    return (
      <DefaultLayout>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2196F3" />
          <Text style={styles.loadingText}>Loading specialty...</Text>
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
  const htmlSource = {
    html: typeof specialty.description === 'string'
      ? specialty.description
      : '<p>No description available.</p>',
  };
  return (
    <DefaultLayout>
      <ScrollView>
        <View style={styles.specialtyHeaderContainer}>
          <ImageBackground
            source={images.bg_doctor}
            style={styles.background}
          >

            <Text style={styles.specialtyName}>
              {typeof specialty.name === 'string' ? specialty.name : 'Specialty Name'}
            </Text>

          </ImageBackground>
        </View>
        <View style={styles.specialtyDescription}>
          <RenderHTML contentWidth={width} source={htmlSource} tagsStyles={{
            p: {
              fontSize: 14,
              color: '#333',
              lineHeight: 24,
              marginBottom: 15,
            },
            h1: {
              fontSize: 22,
              fontWeight: 'bold',
              color: '#333',
              marginVertical: 15,
            },
            h2: {
              fontSize: 20,
              fontWeight: 'bold',
              color: '#333',
              marginVertical: 12,
            },
            h3: {
              fontSize: 18,
              fontWeight: 'bold',
              color: '#333',
              marginVertical: 10,
            },
            h4: {
              fontSize: 16,
              fontWeight: 'bold',
              color: '#333',
              marginVertical: 8,
            },
            h5: {
              fontSize: 14,
              fontWeight: 'bold',
              color: '#333',
              marginVertical: 6,
            },
            li: {
              fontSize: 14,
              lineHeight: 24,
              marginBottom: 5,
            },
            a: {
              color: '#2196F3',
              textDecorationLine: 'underline',
            },
            img: {
              marginVertical: 10,
            }
          }} />
        </View>
        {specialty.doctors.length > 0 && <Text style={styles.doctorListTitle}>Bác sĩ</Text>}
        <View style={styles.doctorsContainer}>
          {specialty.doctors.map((item) => renderDoctorItem({ item }))}
        </View>
      </ScrollView>
    </DefaultLayout>
  )
};
const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
  },
  background: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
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
  specialtyHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 14,
    height: 50,
  },


  specialtyName: {
    fontWeight: 'bold',
    color: '#222',
    marginLeft: '5%',
    fontSize: 20,
  },
  specialtyDescription: {
    marginHorizontal: 15,
  },
  doctorListTitle: {
    marginLeft: '5%',
    marginBottom: '1%',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  doctorCard: {
    flexDirection: 'row',
    overflow: 'hidden',
    borderColor: '#ccc',
    borderBottomWidth: 1,
    fontSize: 14,
  },
  doctorName: {
    fontWeight: '500',
    flex: 1,
    marginTop: 25,
    marginLeft: 15,
  },
  doctorSpecialty: {
    color: '#666',
    marginTop: 4,
  },
  doctorAvatar: {
    width: 70,
    height: 70,
    borderRadius: 40,
    backgroundColor: '#BFBFBF',
    flexShrink: 0,
    marginLeft: 15,
    marginVertical: 15,
  },
});

export default SpecialtyDetailScreen;