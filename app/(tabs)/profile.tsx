import { ScrollView, Text, View, Pressable, Alert, Switch } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import { IconSymbol } from "@/components/ui/icon-symbol";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "expo-router";

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  addresses: Array<{
    id: string;
    label: string;
    address: string;
    isDefault: boolean;
  }>;
}

export default function ProfileScreen() {
  const colors = useColors();
  const router = useRouter();
  const { logout } = useAuth();

  const [profile, setProfile] = useState<UserProfile>({
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    addresses: [
      {
        id: "1",
        label: "Home",
        address: "123 Main St, Apt 4B, New York, NY 10001",
        isDefault: true,
      },
      {
        id: "2",
        label: "Work",
        address: "456 Park Ave, Suite 200, New York, NY 10022",
        isDefault: false,
      },
    ],
  });

  const [notifications, setNotifications] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promotions, setPromotions] = useState(false);

  const handleEditProfile = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    Alert.alert("Edit Profile", "Profile editing feature coming soon!");
  };

  const handleAddAddress = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    Alert.alert("Add Address", "Add address feature coming soon!");
  };

  const handleAddPayment = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    Alert.alert("Add Payment", "Payment method feature coming soon!");
  };

  const handleLogout = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    Alert.alert("Logout", "Are you sure you want to logout?", [
      {
        text: "Cancel",
        onPress: () => {},
        style: "cancel",
      },
      {
        text: "Logout",
        onPress: async () => {
          await logout();
          router.replace("/login");
        },
        style: "destructive",
      },
    ]);
  };

  const handleHelpSupport = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    Alert.alert("Help & Support", "Support feature coming soon!");
  };

  const renderProfileSection = () => (
    <View className="bg-surface rounded-lg p-4 mb-4 border border-border">
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-1">
          <Text className="text-lg font-bold text-foreground">{profile.name}</Text>
          <Text className="text-sm text-muted mt-1">{profile.email}</Text>
          <Text className="text-sm text-muted">{profile.phone}</Text>
        </View>
        <Pressable
          onPress={handleEditProfile}
          className="bg-primary rounded-lg px-4 py-2"
        >
          <Text className="text-background font-semibold text-sm">Edit</Text>
        </Pressable>
      </View>
    </View>
  );

  const renderAddressSection = () => (
    <View className="mb-6">
      <View className="flex-row items-center justify-between mb-3">
        <Text className="text-lg font-bold text-foreground">Saved Addresses</Text>
        <Pressable onPress={handleAddAddress}>
          <Text className="text-primary font-semibold text-sm">Add</Text>
        </Pressable>
      </View>

      {profile.addresses.map((address) => (
        <View
          key={address.id}
          className="bg-surface rounded-lg p-4 mb-2 border border-border flex-row items-start"
        >
          <View className="flex-1">
            <View className="flex-row items-center">
              <Text className="text-sm font-bold text-foreground">{address.label}</Text>
              {address.isDefault && (
                <View className="bg-primary/20 rounded px-2 py-1 ml-2">
                  <Text className="text-xs font-semibold text-primary">Default</Text>
                </View>
              )}
            </View>
            <Text className="text-sm text-muted mt-2">{address.address}</Text>
          </View>
          <Pressable className="ml-3">
            <IconSymbol name="chevron.right" size={20} color={colors.muted} />
          </Pressable>
        </View>
      ))}
    </View>
  );

  const renderPaymentSection = () => (
    <View className="mb-6">
      <View className="flex-row items-center justify-between mb-3">
        <Text className="text-lg font-bold text-foreground">Payment Methods</Text>
        <Pressable onPress={handleAddPayment}>
          <Text className="text-primary font-semibold text-sm">Add</Text>
        </Pressable>
      </View>

      <View className="bg-surface rounded-lg p-4 border border-border">
        <View className="flex-row items-center">
          <View className="w-12 h-8 bg-primary/20 rounded flex items-center justify-center mr-3">
            <Text className="text-xs font-bold text-primary">VISA</Text>
          </View>
          <View className="flex-1">
            <Text className="text-sm font-semibold text-foreground">Visa ending in 4242</Text>
            <Text className="text-xs text-muted mt-1">Expires 12/25</Text>
          </View>
          <Pressable>
            <IconSymbol name="chevron.right" size={20} color={colors.muted} />
          </Pressable>
        </View>
      </View>
    </View>
  );

  const renderNotificationsSection = () => (
    <View className="mb-6">
      <Text className="text-lg font-bold text-foreground mb-3">Notifications</Text>

      <View className="bg-surface rounded-lg border border-border overflow-hidden">
        {/* Order Updates */}
        <View className="flex-row items-center justify-between p-4 border-b border-border">
          <View className="flex-1">
            <Text className="text-base font-semibold text-foreground">Order Updates</Text>
            <Text className="text-xs text-muted mt-1">Get notified about your orders</Text>
          </View>
          <Switch
            value={orderUpdates}
            onValueChange={setOrderUpdates}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.background}
          />
        </View>

        {/* Promotions */}
        <View className="flex-row items-center justify-between p-4 border-b border-border">
          <View className="flex-1">
            <Text className="text-base font-semibold text-foreground">Promotions</Text>
            <Text className="text-xs text-muted mt-1">Receive special offers and deals</Text>
          </View>
          <Switch
            value={promotions}
            onValueChange={setPromotions}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.background}
          />
        </View>

        {/* General Notifications */}
        <View className="flex-row items-center justify-between p-4">
          <View className="flex-1">
            <Text className="text-base font-semibold text-foreground">Notifications</Text>
            <Text className="text-xs text-muted mt-1">All notifications</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.background}
          />
        </View>
      </View>
    </View>
  );

  const renderHelpSection = () => (
    <View className="mb-6">
      <Text className="text-lg font-bold text-foreground mb-3">Help & Support</Text>

      <Pressable
        onPress={handleHelpSupport}
        style={({ pressed }) => [
          {
            opacity: pressed ? 0.7 : 1,
          },
        ]}
        className="bg-surface rounded-lg p-4 border border-border flex-row items-center justify-between mb-3"
      >
        <View className="flex-row items-center flex-1">
          <IconSymbol name="phone.fill" size={20} color={colors.primary} />
          <Text className="text-base font-semibold text-foreground ml-3">Contact Support</Text>
        </View>
        <IconSymbol name="chevron.right" size={20} color={colors.muted} />
      </Pressable>

      <Pressable
        onPress={handleHelpSupport}
        style={({ pressed }) => [
          {
            opacity: pressed ? 0.7 : 1,
          },
        ]}
        className="bg-surface rounded-lg p-4 border border-border flex-row items-center justify-between"
      >
        <View className="flex-row items-center flex-1">
          <IconSymbol name="paperplane.fill" size={20} color={colors.primary} />
          <Text className="text-base font-semibold text-foreground ml-3">Send Feedback</Text>
        </View>
        <IconSymbol name="chevron.right" size={20} color={colors.muted} />
      </Pressable>
    </View>
  );

  return (
    <ScreenContainer className="flex-1">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="pb-4">
          <Text className="text-3xl font-bold text-foreground">Profile</Text>
        </View>

        {/* Profile Section */}
        {renderProfileSection()}

        {/* Addresses Section */}
        {renderAddressSection()}

        {/* Payment Section */}
        {renderPaymentSection()}

        {/* Notifications Section */}
        {renderNotificationsSection()}

        {/* Help Section */}
        {renderHelpSection()}

        {/* Logout Button */}
        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.9 : 1,
              transform: [{ scale: pressed ? 0.97 : 1 }],
            },
          ]}
          className="bg-error/10 border border-error rounded-lg py-4 items-center mb-6"
        >
          <Text className="text-error font-bold text-base">Logout</Text>
        </Pressable>

        {/* Version Info */}
        <View className="items-center pb-6">
          <Text className="text-xs text-muted">FoodHub v1.0.0</Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
