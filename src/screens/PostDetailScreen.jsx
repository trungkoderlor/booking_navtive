import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image, ScrollView, Dimensions } from 'react-native';
import DefaultLayout from '../layouts/DefaultLayout';
import { postService } from '../service/api';
import { useRoute } from '@react-navigation/native';
import RenderHTML from 'react-native-render-html';
import images from '../assets/images';

const API_URL = "http://10.0.2.2:3003/";
const { width } = Dimensions.get('window');

const PostDetailScreen = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [post, setPost] = useState({});
  const route = useRoute();
  const { slug } = route.params;

  useEffect(() => {
    const fetchPostDetails = async () => {
      try {
        const response = await postService.getPostBySlug(slug);
        if (response.success) {
          setPost(response.data);
        } else {
          setError(response.message || 'Không thể tải bài viết.');
        }
      } catch (err) {
        setError('Đã xảy ra lỗi khi tải bài viết.');
      } finally {
        setLoading(false);
      }
    };

    fetchPostDetails();
  }, [slug]);

  if (loading) {
    return (
      <DefaultLayout>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2196F3" />
          <Text style={styles.loadingText}>Đang tải bài viết...</Text>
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
    html: typeof post.content === 'string'
      ? post.content
      : '<p>Không có nội dung.</p>',
  };

  return (
    <DefaultLayout>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.postTitle}>
          {typeof post.title === 'string' ? post.title : 'Tiêu đề bài viết'}
        </Text>

        <Image
          source={{
            uri: `${API_URL}${post.poster}`
          }}
          style={styles.postImage}
        />

        <View style={styles.postContent}>
          <RenderHTML
            contentWidth={width - 30}
            source={htmlSource}
            tagsStyles={{
              p: {
                fontSize: 16,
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
              li: {
                fontSize: 16,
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
            }}
          />
        </View>
      </ScrollView>
    </DefaultLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  postTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    padding: 15,
    lineHeight: 28,
  },
  postImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  postContent: {
    padding: 15,
    backgroundColor: '#fff',
  },
});

export default PostDetailScreen;