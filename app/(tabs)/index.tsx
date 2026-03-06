import { ScrollView, Text, View, FlatList, TextInput, Pressable, Image, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState, useMemo } from "react";
import { IconSymbol } from "@/components/ui/icon-symbol";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: number;
  deliveryFee: number;
  image: string;
  isOpen: boolean;
}

// Mock restaurant data
const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: "1",
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.8,
    deliveryTime: 25,
    deliveryFee: 2.99,
    image: "https://via.placeholder.com/200x150?text=Pizza+Palace",
    isOpen: true,
  },
  {
    id: "2",
    name: "Burger Bliss",
    cuisine: "American",
    rating: 4.6,
    deliveryTime: 20,
    deliveryFee: 1.99,
    image: "https://via.placeholder.com/200x150?text=Burger+Bliss",
    isOpen: true,
  },
  {
    id: "3",
    name: "Sushi Supreme",
    cuisine: "Japanese",
    rating: 4.9,
    deliveryTime: 35,
    deliveryFee: 3.99,
    image: "https://via.placeholder.com/200x150?text=Sushi+Supreme",
    isOpen: true,
  },
  {
    id: "4",
    name: "Taco Fiesta",
    cuisine: "Mexican",
    rating: 4.5,
    deliveryTime: 22,
    deliveryFee: 2.49,
    image: "https://via.placeholder.com/200x150?text=Taco+Fiesta",
    isOpen: true,
  },
  {
    id: "5",
    name: "Thai Delight",
    cuisine: "Thai",
    rating: 4.7,
    deliveryTime: 30,
    deliveryFee: 2.99,
    image: "https://via.placeholder.com/200x150?text=Thai+Delight",
    isOpen: false,
  },
];

export default function RestaurantListScreen() {
  const colors = useColors();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const cuisines = useMemo(() => {
    const unique = Array.from(new Set(MOCK_RESTAURANTS.map((r) => r.cuisine)));
    return unique;
  }, []);

  const filteredRestaurants = useMemo(() => {
    return MOCK_RESTAURANTS.filter((restaurant) => {
      const matchesSearch =
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCuisine = !selectedCuisine || restaurant.cuisine === selectedCuisine;
      return matchesSearch && matchesCuisine;
    });
  }, [searchQuery, selectedCuisine]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    if (Platform.OS !== "web") {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const handleRestaurantPress = (restaurantId: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    // Navigate to menu screen (to be implemented)
  };

  const renderRestaurantCard = ({ item }: { item: Restaurant }) => (
    <Pressable
      onPress={() => handleRestaurantPress(item.id)}
      disabled={!item.isOpen}
      style={({ pressed }) => [
        {
          opacity: pressed && item.isOpen ? 0.7 : item.isOpen ? 1 : 0.6,
        },
      ]}
      className="mb-4"
    >
      <View className="bg-surface rounded-xl overflow-hidden border border-border">
        {/* Restaurant Image */}
        <View className="w-full h-40 bg-muted/20 relative">
          <Image
            source={{ uri: item.image }}
            className="w-full h-full"
            defaultSource={require("@/assets/images/react-logo.png")}
          />
          {!item.isOpen && (
            <View className="absolute inset-0 bg-black/40 items-center justify-center">
              <Text className="text-white font-bold text-lg">Closed</Text>
            </View>
          )}
        </View>

        {/* Restaurant Info */}
        <View className="p-4">
          <View className="flex-row justify-between items-start mb-2">
            <View className="flex-1">
              <Text className="text-lg font-bold text-foreground">{item.name}</Text>
              <Text className="text-sm text-muted">{item.cuisine}</Text>
            </View>
            <View className="flex-row items-center bg-primary/10 px-2 py-1 rounded">
              <IconSymbol name="star.fill" size={14} color={colors.primary} />
              <Text className="text-sm font-semibold text-primary ml-1">{item.rating}</Text>
            </View>
          </View>

          {/* Delivery Info */}
          <View className="flex-row justify-between pt-3 border-t border-border">
            <View className="flex-1">
              <Text className="text-xs text-muted">Delivery</Text>
              <Text className="text-sm font-semibold text-foreground">{item.deliveryTime} min</Text>
            </View>
            <View className="flex-1">
              <Text className="text-xs text-muted">Fee</Text>
              <Text className="text-sm font-semibold text-foreground">${item.deliveryFee}</Text>
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );

  return (
    <ScreenContainer className="flex-1">
      {/* Header */}
      <View className="pb-4">
        <Text className="text-3xl font-bold text-foreground mb-2">FoodHub</Text>
        <Text className="text-sm text-muted">Discover great restaurants</Text>
      </View>

      {/* Search Bar */}
      <View className="mb-4 flex-row items-center bg-surface border border-border rounded-lg px-4 py-3">
        <IconSymbol name="magnifyingglass" size={20} color={colors.muted} />
        <TextInput
          placeholder="Search restaurants..."
          placeholderTextColor={colors.muted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          className="flex-1 ml-3 text-foreground"
          style={{
            color: colors.foreground,
          }}
        />
      </View>

      {/* Cuisine Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mb-4"
        contentContainerStyle={{ paddingRight: 16 }}
      >
        <Pressable
          onPress={() => setSelectedCuisine(null)}
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.7 : 1,
            },
          ]}
          className={`px-4 py-2 rounded-full mr-2 border ${
            selectedCuisine === null
              ? "bg-primary border-primary"
              : "bg-surface border-border"
          }`}
        >
          <Text
            className={`font-semibold text-sm ${
              selectedCuisine === null ? "text-background" : "text-foreground"
            }`}
          >
            All
          </Text>
        </Pressable>

        {cuisines.map((cuisine) => (
          <Pressable
            key={cuisine}
            onPress={() => setSelectedCuisine(cuisine)}
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.7 : 1,
              },
            ]}
            className={`px-4 py-2 rounded-full mr-2 border ${
              selectedCuisine === cuisine
                ? "bg-primary border-primary"
                : "bg-surface border-border"
            }`}
          >
            <Text
              className={`font-semibold text-sm ${
                selectedCuisine === cuisine ? "text-background" : "text-foreground"
              }`}
            >
              {cuisine}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Restaurant List */}
      {filteredRestaurants.length > 0 ? (
        <FlatList
          data={filteredRestaurants}
          renderItem={renderRestaurantCard}
          keyExtractor={(item) => item.id}
          scrollEnabled={true}
          refreshing={isRefreshing}
          onRefresh={handleRefresh}
          contentContainerStyle={{ paddingBottom: 16 }}
        />
      ) : (
        <View className="flex-1 items-center justify-center">
          <IconSymbol name="magnifyingglass" size={48} color={colors.muted} />
          <Text className="text-lg font-semibold text-foreground mt-4">No restaurants found</Text>
          <Text className="text-sm text-muted mt-2 text-center">
            Try adjusting your search or filters
          </Text>
        </View>
      )}
    </ScreenContainer>
  );
}
