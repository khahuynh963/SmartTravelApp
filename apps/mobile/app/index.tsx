import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import { Link } from 'expo-router';
import { useState, useEffect } from 'react';
import { ApiClient } from '@smart-travel/api-client';

const apiClient = new ApiClient('http://localhost:5000/api/v1');

export default function HomeScreen() {
  const [places, setPlaces] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPlaces();
  }, []);

  const loadPlaces = async () => {
    try {
      const response = await apiClient.getPlaces({ limit: 6 });
      setPlaces(response.data || []);
    } catch (error) {
      console.error('Failed to load places:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <View style={styles.heroContent}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>📈 AI-Powered Travel Planning</Text>
          </View>
          <Text style={styles.heroTitle}>Discover Your Next</Text>
          <Text style={[styles.heroTitle, styles.heroTitleAccent]}>Adventure</Text>
          <Text style={styles.heroSubtitle}>
            Explore amazing destinations, create personalized trips, and experience the world like
            never before
          </Text>
          <View style={styles.heroButtons}>
            <Link href="/places" asChild>
              <TouchableOpacity style={styles.primaryButton}>
                <Text style={styles.primaryButtonIcon}>🧭</Text>
                <Text style={styles.primaryButtonText}>Explore Places</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </View>

      {/* Features Section */}
      <View style={styles.featuresSection}>
        <View style={styles.featureCard}>
          <View style={[styles.featureIconBg, { backgroundColor: '#dbeafe' }]}>
            <Text style={styles.featureIconText}>🏆</Text>
          </View>
          <Text style={styles.featureTitleLarge}>Curated Destinations</Text>
          <Text style={styles.featureSubtitle}>
            Handpicked places from local experts and travelers
          </Text>
        </View>
        <View style={styles.featureCard}>
          <View style={[styles.featureIconBg, { backgroundColor: '#d1fae5' }]}>
            <Text style={styles.featureIconText}>👥</Text>
          </View>
          <Text style={styles.featureTitleLarge}>Community Driven</Text>
          <Text style={styles.featureSubtitle}>
            Real reviews from real travelers around the world
          </Text>
        </View>
        <View style={styles.featureCard}>
          <View style={[styles.featureIconBg, { backgroundColor: '#fef3c7' }]}>
            <Text style={styles.featureIconText}>🌍</Text>
          </View>
          <Text style={styles.featureTitleLarge}>Personalized Plans</Text>
          <Text style={styles.featureSubtitle}>
            AI-powered recommendations for your perfect trip
          </Text>
        </View>
      </View>

      {/* Featured Places */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Destinations</Text>
        {loading ? (
          <ActivityIndicator size="large" color="#0ea5e9" style={styles.loader} />
        ) : (
          <View style={styles.placesGrid}>
            {places.map((place) => (
              <Link key={place._id} href={`/places/${place._id}`} asChild>
                <TouchableOpacity style={styles.placeCard}>
                  <Image
                    source={{ uri: place.images?.[0] || 'https://via.placeholder.com/300' }}
                    style={styles.placeImage}
                  />
                  <View style={styles.placeContent}>
                    <Text style={styles.placeName} numberOfLines={1}>
                      {place.name}
                    </Text>
                    <Text style={styles.placeLocation} numberOfLines={1}>
                      📍 {place.location?.address || 'Unknown'}
                    </Text>
                    <View style={styles.placeFooter}>
                      <View style={styles.rating}>
                        <Text style={styles.ratingText}>
                          ⭐ {place.avgRating?.toFixed(1) || '0.0'}
                        </Text>
                      </View>
                      <Text style={styles.price}>${place.priceRange?.min || 0}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </Link>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  hero: {
    backgroundColor: '#0369a1',
    padding: 40,
    paddingTop: 80,
  },
  heroContent: {
    alignItems: 'center',
  },
  badge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 20,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
  },
  heroTitleAccent: {
    color: '#bfdbfe',
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#e0f2fe',
    textAlign: 'center',
    marginBottom: 32,
  },
  heroButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  primaryButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  primaryButtonText: {
    color: '#0369a1',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#fff',
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  features: {
    flexDirection: 'row',
    padding: 20,
    gap: 16,
  },
  featuresSection: {
    backgroundColor: '#fff',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  featureCard: {
    alignItems: 'center',
    marginBottom: 32,
  },
  featureIconBg: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  featureIconText: {
    fontSize: 32,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
    textAlign: 'center',
  },
  featureTitleLarge: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
    textAlign: 'center',
  },
  featureText: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  featureSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  loader: {
    marginTop: 40,
  },
  placesGrid: {
    gap: 16,
  },
  placeCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  placeImage: {
    width: '100%',
    height: 200,
  },
  placeContent: {
    padding: 16,
  },
  placeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  placeLocation: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  placeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0ea5e9',
  },
});
