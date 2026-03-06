import { ScrollView, Text, View, FlatList, Pressable, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import { IconSymbol } from "@/components/ui/icon-symbol";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

type OrderStatus = "confirmed" | "preparing" | "on_the_way" | "delivered";

interface Order {
  id: string;
  restaurantName: string;
  status: OrderStatus;
  estimatedTime: number;
  total: number;
  items: string[];
  orderDate: Date;
  driverName?: string;
  driverRating?: number;
}

const MOCK_ORDERS: Order[] = [
  {
    id: "ORD-001",
    restaurantName: "Pizza Palace",
    status: "on_the_way",
    estimatedTime: 12,
    total: 32.97,
    items: ["Margherita Pizza x2", "Caesar Salad x1"],
    orderDate: new Date(Date.now() - 15 * 60000),
    driverName: "John Smith",
    driverRating: 4.9,
  },
  {
    id: "ORD-002",
    restaurantName: "Sushi Supreme",
    status: "delivered",
    estimatedTime: 0,
    total: 45.99,
    items: ["Salmon Roll x2", "Miso Soup x1"],
    orderDate: new Date(Date.now() - 2 * 60 * 60000),
  },
  {
    id: "ORD-003",
    restaurantName: "Burger Bliss",
    status: "confirmed",
    estimatedTime: 35,
    total: 28.50,
    items: ["Classic Burger x2", "Fries x2"],
    orderDate: new Date(Date.now() - 5 * 60000),
  },
];

const getStatusColor = (status: OrderStatus, colors: any) => {
  switch (status) {
    case "confirmed":
      return colors.warning;
    case "preparing":
      return colors.warning;
    case "on_the_way":
      return colors.primary;
    case "delivered":
      return colors.success;
    default:
      return colors.muted;
  }
};

const getStatusLabel = (status: OrderStatus) => {
  switch (status) {
    case "confirmed":
      return "Confirmed";
    case "preparing":
      return "Preparing";
    case "on_the_way":
      return "On the Way";
    case "delivered":
      return "Delivered";
    default:
      return "Unknown";
  }
};

const getStatusIcon = (status: OrderStatus) => {
  switch (status) {
    case "confirmed":
      return "checkmark.circle.fill";
    case "preparing":
      return "clock.fill";
    case "on_the_way":
      return "mappin.circle.fill";
    case "delivered":
      return "checkmark.circle.fill";
    default:
      return "questionmark.circle.fill";
  }
};

export default function OrderTrackingScreen() {
  const colors = useColors();
  const [activeTab, setActiveTab] = useState<"active" | "completed">("active");

  const activeOrders = MOCK_ORDERS.filter((order) => order.status !== "delivered");
  const completedOrders = MOCK_ORDERS.filter((order) => order.status === "delivered");
  const displayOrders = activeTab === "active" ? activeOrders : completedOrders;

  const handleOrderPress = (orderId: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    Alert.alert("Order Details", `Viewing order ${orderId}`);
  };

  const handleContactDriver = (orderId: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    Alert.alert("Contact Driver", "Calling driver...");
  };

  const handleRateOrder = (orderId: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    Alert.alert("Rate Order", "Opening rating screen...");
  };

  const renderOrderCard = ({ item }: { item: Order }) => {
    const statusColor = getStatusColor(item.status, colors);
    const statusLabel = getStatusLabel(item.status);
    const statusIcon = getStatusIcon(item.status);

    return (
      <Pressable
        onPress={() => handleOrderPress(item.id)}
        style={({ pressed }) => [
          {
            opacity: pressed ? 0.7 : 1,
          },
        ]}
        className="bg-surface rounded-lg p-4 mb-3 border border-border"
      >
        {/* Header */}
        <View className="flex-row justify-between items-start mb-3">
          <View className="flex-1">
            <Text className="text-base font-bold text-foreground">{item.restaurantName}</Text>
            <Text className="text-xs text-muted mt-1">Order #{item.id}</Text>
          </View>
          <View className="flex-row items-center gap-2">
            <IconSymbol name={statusIcon} size={20} color={statusColor} />
            <Text className="text-sm font-semibold" style={{ color: statusColor }}>
              {statusLabel}
            </Text>
          </View>
        </View>

        {/* Items */}
        <View className="mb-3 pb-3 border-b border-border">
          {item.items.map((itemName, index) => (
            <Text key={index} className="text-sm text-muted">
              • {itemName}
            </Text>
          ))}
        </View>

        {/* Status and Time */}
        <View className="flex-row justify-between items-center mb-3">
          <View>
            {item.estimatedTime > 0 ? (
              <>
                <Text className="text-xs text-muted">Estimated arrival</Text>
                <Text className="text-base font-bold text-foreground">
                  {item.estimatedTime} min
                </Text>
              </>
            ) : (
              <>
                <Text className="text-xs text-muted">Delivered</Text>
                <Text className="text-base font-bold text-success">Completed</Text>
              </>
            )}
          </View>
          <View className="items-end">
            <Text className="text-xs text-muted">Total</Text>
            <Text className="text-base font-bold text-primary">${item.total.toFixed(2)}</Text>
          </View>
        </View>

        {/* Driver Info (for active orders) */}
        {item.status === "on_the_way" && item.driverName && (
          <View className="bg-primary/10 rounded-lg p-3 mb-3 flex-row items-center justify-between">
            <View className="flex-row items-center flex-1">
              <IconSymbol name="person.fill" size={20} color={colors.primary} />
              <View className="ml-2 flex-1">
                <Text className="text-sm font-semibold text-foreground">{item.driverName}</Text>
                <View className="flex-row items-center mt-1">
                  <IconSymbol name="star.fill" size={12} color={colors.primary} />
                  <Text className="text-xs text-muted ml-1">{item.driverRating}</Text>
                </View>
              </View>
            </View>
            <Pressable
              onPress={() => handleContactDriver(item.id)}
              className="bg-primary rounded-lg px-3 py-2"
            >
              <IconSymbol name="phone.fill" size={16} color={colors.background} />
            </Pressable>
          </View>
        )}

        {/* Action Buttons */}
        <View className="flex-row gap-2">
          {item.status === "delivered" && (
            <Pressable
              onPress={() => handleRateOrder(item.id)}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
              className="flex-1 bg-primary rounded-lg py-2 items-center"
            >
              <Text className="text-background font-semibold text-sm">Rate Order</Text>
            </Pressable>
          )}
          <Pressable
            onPress={() => handleOrderPress(item.id)}
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.8 : 1,
              },
            ]}
            className={`flex-1 rounded-lg py-2 items-center border ${
              item.status === "delivered"
                ? "border-border bg-surface"
                : "border-primary bg-primary/10"
            }`}
          >
            <Text
              className={`font-semibold text-sm ${
                item.status === "delivered" ? "text-foreground" : "text-primary"
              }`}
            >
              View Details
            </Text>
          </Pressable>
        </View>
      </Pressable>
    );
  };

  return (
    <ScreenContainer className="flex-1">
      {/* Header */}
      <View className="pb-4">
        <Text className="text-3xl font-bold text-foreground">Orders</Text>
      </View>

      {/* Tabs */}
      <View className="flex-row gap-2 mb-6">
        <Pressable
          onPress={() => setActiveTab("active")}
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.7 : 1,
            },
          ]}
          className={`flex-1 py-3 rounded-lg border ${
            activeTab === "active"
              ? "bg-primary border-primary"
              : "bg-surface border-border"
          }`}
        >
          <Text
            className={`text-center font-semibold ${
              activeTab === "active" ? "text-background" : "text-foreground"
            }`}
          >
            Active
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setActiveTab("completed")}
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.7 : 1,
            },
          ]}
          className={`flex-1 py-3 rounded-lg border ${
            activeTab === "completed"
              ? "bg-primary border-primary"
              : "bg-surface border-border"
          }`}
        >
          <Text
            className={`text-center font-semibold ${
              activeTab === "completed" ? "text-background" : "text-foreground"
            }`}
          >
            Completed
          </Text>
        </Pressable>
      </View>

      {/* Orders List */}
      {displayOrders.length > 0 ? (
        <FlatList
          data={displayOrders}
          renderItem={renderOrderCard}
          keyExtractor={(item) => item.id}
          scrollEnabled={true}
          contentContainerStyle={{ paddingBottom: 16 }}
        />
      ) : (
        <View className="flex-1 items-center justify-center">
          <IconSymbol name="clock.fill" size={48} color={colors.muted} />
          <Text className="text-lg font-semibold text-foreground mt-4">
            {activeTab === "active" ? "No active orders" : "No completed orders"}
          </Text>
          <Text className="text-sm text-muted mt-2 text-center">
            {activeTab === "active"
              ? "Your orders will appear here"
              : "Your completed orders will appear here"}
          </Text>
        </View>
      )}
    </ScreenContainer>
  );
}
