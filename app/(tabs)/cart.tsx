import { ScrollView, Text, View, FlatList, Pressable, TextInput, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import { IconSymbol } from "@/components/ui/icon-symbol";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  restaurantId: string;
}

export default function CartScreen() {
  const colors = useColors();
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "1",
      name: "Margherita Pizza",
      price: 12.99,
      quantity: 2,
      restaurantId: "1",
    },
    {
      id: "2",
      name: "Caesar Salad",
      price: 8.99,
      quantity: 1,
      restaurantId: "1",
    },
  ]);
  const [promoCode, setPromoCode] = useState("");
  const [promoDiscount, setPromoDiscount] = useState(0);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = cartItems.length > 0 ? 2.99 : 0;
  const tax = (subtotal + deliveryFee) * 0.08;
  const total = subtotal + deliveryFee + tax - promoDiscount;

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems(
      cartItems.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item,
      ),
    );
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems(cartItems.filter((item) => item.id !== itemId));
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === "save10") {
      setPromoDiscount(subtotal * 0.1);
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      Alert.alert("Success", "Promo code applied! 10% discount");
    } else if (promoCode) {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
      Alert.alert("Invalid Code", "This promo code is not valid");
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert("Empty Cart", "Please add items before checking out");
      return;
    }
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    Alert.alert("Checkout", "Proceeding to checkout...");
  };

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View className="flex-row items-center bg-surface rounded-lg p-4 mb-3 border border-border">
      <View className="flex-1">
        <Text className="text-base font-semibold text-foreground">{item.name}</Text>
        <Text className="text-sm text-muted mt-1">${item.price.toFixed(2)}</Text>
      </View>

      <View className="flex-row items-center bg-background rounded-lg border border-border">
        <Pressable
          onPress={() => handleQuantityChange(item.id, item.quantity - 1)}
          className="px-3 py-2"
        >
          <Text className="text-primary font-bold">−</Text>
        </Pressable>
        <Text className="px-3 font-semibold text-foreground">{item.quantity}</Text>
        <Pressable
          onPress={() => handleQuantityChange(item.id, item.quantity + 1)}
          className="px-3 py-2"
        >
          <Text className="text-primary font-bold">+</Text>
        </Pressable>
      </View>

      <Pressable
        onPress={() => handleRemoveItem(item.id)}
        className="ml-3 p-2"
      >
        <IconSymbol name="xmark.circle.fill" size={24} color={colors.error} />
      </Pressable>
    </View>
  );

  if (cartItems.length === 0) {
    return (
      <ScreenContainer className="flex-1 items-center justify-center px-6">
        <IconSymbol name="cart.fill" size={64} color={colors.muted} />
        <Text className="text-2xl font-bold text-foreground mt-4">Your cart is empty</Text>
        <Text className="text-base text-muted mt-2 text-center">
          Add some delicious food to get started
        </Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="flex-1">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="pb-4">
          <Text className="text-3xl font-bold text-foreground">Your Cart</Text>
        </View>

        {/* Cart Items */}
        <View className="mb-6">
          <FlatList
            data={cartItems}
            renderItem={renderCartItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>

        {/* Promo Code */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-foreground mb-2">Promo Code</Text>
          <View className="flex-row gap-2">
            <TextInput
              placeholder="Enter code"
              placeholderTextColor={colors.muted}
              value={promoCode}
              onChangeText={setPromoCode}
              className="flex-1 border border-border rounded-lg px-4 py-3 text-foreground bg-surface"
              style={{
                color: colors.foreground,
              }}
            />
            <Pressable
              onPress={handleApplyPromo}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
              className="bg-primary rounded-lg px-4 py-3 items-center justify-center"
            >
              <Text className="text-background font-semibold">Apply</Text>
            </Pressable>
          </View>
          {promoDiscount > 0 && (
            <Text className="text-success text-sm mt-2">
              Discount applied: -${promoDiscount.toFixed(2)}
            </Text>
          )}
        </View>

        {/* Order Summary */}
        <View className="bg-surface rounded-lg p-4 border border-border mb-6">
          <View className="flex-row justify-between mb-3">
            <Text className="text-muted">Subtotal</Text>
            <Text className="text-foreground font-semibold">${subtotal.toFixed(2)}</Text>
          </View>
          <View className="flex-row justify-between mb-3">
            <Text className="text-muted">Delivery Fee</Text>
            <Text className="text-foreground font-semibold">${deliveryFee.toFixed(2)}</Text>
          </View>
          <View className="flex-row justify-between mb-3">
            <Text className="text-muted">Tax</Text>
            <Text className="text-foreground font-semibold">${tax.toFixed(2)}</Text>
          </View>
          {promoDiscount > 0 && (
            <View className="flex-row justify-between mb-3">
              <Text className="text-success">Discount</Text>
              <Text className="text-success font-semibold">-${promoDiscount.toFixed(2)}</Text>
            </View>
          )}
          <View className="border-t border-border pt-3 flex-row justify-between">
            <Text className="text-lg font-bold text-foreground">Total</Text>
            <Text className="text-lg font-bold text-primary">${total.toFixed(2)}</Text>
          </View>
        </View>

        {/* Checkout Button */}
        <Pressable
          onPress={handleCheckout}
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.9 : 1,
              transform: [{ scale: pressed ? 0.97 : 1 }],
            },
          ]}
          className="bg-primary rounded-lg py-4 items-center mb-4"
        >
          <Text className="text-background font-bold text-base">Proceed to Checkout</Text>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}
