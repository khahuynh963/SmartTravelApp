import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useState, useEffect } from 'react';
import { Link } from 'expo-router';
import { ApiClient } from '@smart-travel/api-client';

const apiClient = new ApiClient('http://localhost:5000/api/v1');

const categories = ['All', 'Beach', 'Mountain', 'City', 'Historic', 'Nature', 'Adventure'];

export default function PlacesScreen() {
  const [places, setPlaces] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    loadPlaces();
  }, [search, selectedCategory, minRating]);

  const loadPlaces = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (search) params.q = search;
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (minRating > 0) params.rating_min = minRating;

      const response = await apiClient.getPlaces(params);
      setPlaces(response.data || []);
    } catch (error) {
      console.error('Failed to load places:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore Places</Text>
        <Text style={styles.headerSubtitle}>Find your perfect destination</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search destinations..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView style={styles.content}>
        {/* Category Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Rating Filter */}
        <View style={styles.ratingFilter}>
          <Text style={styles.filterLabel}>Minimum Rating:</Text>
          <View style={styles.ratingButtons}>
            {[0, 3, 4, 4.5].map((rating) => (
              <TouchableOpacity
                key={rating}
                style={[styles.ratingButton, minRating === rating && styles.ratingButtonActive]}
                onPress={() => setMinRating(rating)}
              >
                <Text
                  style={[
                    styles.ratingButtonText,
                    minRating === rating && styles.ratingButtonTextActive,
                  ]}
                >
                  {rating === 0 ? 'Any' : `⭐ ${rating}+`}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Places List */}
        {loading ? (
          <ActivityIndicator size="large" color="#0ea5e9" style={styles.loader} />
        ) : places.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No places found</Text>
          </View>
        ) : (
          <View style={styles.placesList}>
            {places.map((place: any) => (
              <Link key={place.id} href={`/places/${place.id}`} asChild>
                <TouchableOpacity style={styles.placeCard}>
                  <Image
                    source={{ uri: place.photos?.[0] || 'https://via.placeholder.com/300' }}
                    style={styles.placeImage}
                  />
                  <View style={styles.placeContent}>
                    <Text style={styles.placeName}>{place.name}</Text>
                    <Text style={styles.placeLocation} numberOfLines={1}>
                      📍 {place.location?.address || 'Unknown'}
                    </Text>
                    <Text style={styles.placeDescription} numberOfLines={2}>
                      {place.description}
                    </Text>
                    <View style={styles.placeFooter}>
                      <View style={styles.rating}>
                        <Text style={styles.ratingText}>
                          ⭐ {place.avgRating?.toFixed(1) || '0.0'}
                        </Text>
                        <Text style={styles.reviewCount}>({place.reviewCount || 0} reviews)</Text>
                      </View>
                      <Text style={styles.price}>${place.priceRange?.min || 0}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </Link>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#0ea5e9',
    padding: 20,
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#e0f2fe',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  searchInput: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
  },
  content: {
    flex: 1,
  },
  categories: {
    padding: 16,
    paddingBottom: 8,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    marginRight: 8,
  },
  categoryButtonActive: {
    backgroundColor: '#0ea5e9',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  categoryTextActive: {
    color: '#fff',
  },
  ratingFilter: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  ratingButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  ratingButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  ratingButtonActive: {
    backgroundColor: '#fef3c7',
    borderColor: '#fbbf24',
  },
  ratingButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
  },
  ratingButtonTextActive: {
    color: '#92400e',
  },
  loader: {
    marginTop: 40,
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#9ca3af',
  },
  placesList: {
    padding: 16,
  },
  placeCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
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
    marginBottom: 8,
  },
  placeDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
    lineHeight: 20,
  },
  placeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  reviewCount: {
    fontSize: 12,
    color: '#9ca3af',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0ea5e9',
  },
});
