import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from "react-native";
import * as Haptics from "expo-haptics";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { cn } from "@/lib/utils";

export default function LoginScreen() {
  const router = useRouter();
  const colors = useColors();
  const { isAuthenticated, loading } = useAuth({ autoFetch: false });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  // Redirect to home if already authenticated
  useEffect(() => {
    if (isAuthenticated && !loading) {
      router.replace("/(tabs)");
    }
  }, [isAuthenticated, loading]);

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      // Simulate login API call
      // In a real app, this would call your backend API
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // For demo purposes, we'll just show success
      if (Platform.OS !== "web") {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }

      // Store user info and redirect
      router.replace("/(tabs)");
    } catch (error) {
      if (Platform.OS !== "web") {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
      Alert.alert("Login Failed", "Please check your credentials and try again");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = () => {
    // Navigate to sign up screen (to be implemented)
    Alert.alert("Sign Up", "Sign up feature coming soon!");
  };

  if (loading) {
    return (
      <ScreenContainer className="items-center justify-center">
        <ActivityIndicator size="large" color={colors.primary} />
      </ScreenContainer>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <ScreenContainer className="justify-between" edges={["top", "left", "right", "bottom"]}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-1 justify-center px-6 py-8">
            {/* Header */}
            <View className="mb-8 items-center">
              <Text className="text-4xl font-bold text-foreground mb-2">FoodHub</Text>
              <Text className="text-base text-muted text-center">
                Order your favorite food with ease
              </Text>
            </View>

            {/* Email Input */}
            <View className="mb-6">
              <Text className="text-sm font-semibold text-foreground mb-2">Email Address</Text>
              <TextInput
                placeholder="you@example.com"
                placeholderTextColor={colors.muted}
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) {
                    setErrors({ ...errors, email: undefined });
                  }
                }}
                editable={!isLoading}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                className={cn(
                  "border rounded-lg px-4 py-3 text-foreground",
                  errors.email ? "border-error bg-error/10" : `border-border bg-surface`,
                )}
                style={{
                  color: colors.foreground,
                }}
              />
              {errors.email && (
                <Text className="text-error text-xs mt-1">{errors.email}</Text>
              )}
            </View>

            {/* Password Input */}
            <View className="mb-2">
              <Text className="text-sm font-semibold text-foreground mb-2">Password</Text>
              <View className="flex-row items-center border border-border rounded-lg bg-surface">
                <TextInput
                  placeholder="••••••••"
                  placeholderTextColor={colors.muted}
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password) {
                      setErrors({ ...errors, password: undefined });
                    }
                  }}
                  editable={!isLoading}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  className="flex-1 px-4 py-3 text-foreground"
                  style={{
                    color: colors.foreground,
                  }}
                />
                <Pressable
                  onPress={() => setShowPassword(!showPassword)}
                  className="px-4"
                  disabled={isLoading}
                >
                  <Text className="text-primary text-sm font-semibold">
                    {showPassword ? "Hide" : "Show"}
                  </Text>
                </Pressable>
              </View>
              {errors.password && (
                <Text className="text-error text-xs mt-1">{errors.password}</Text>
              )}
            </View>

            {/* Forgot Password Link */}
            <Pressable className="mb-6 items-end">
              <Text className="text-primary text-sm font-semibold">Forgot Password?</Text>
            </Pressable>

            {/* Login Button */}
            <Pressable
              onPress={handleLogin}
              disabled={isLoading}
              style={({ pressed }) => [
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.9 : 1,
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                },
              ]}
              className="rounded-lg py-4 items-center mb-4"
            >
              {isLoading ? (
                <ActivityIndicator color={colors.background} size="small" />
              ) : (
                <Text className="text-background font-bold text-base">Sign In</Text>
              )}
            </Pressable>

            {/* Divider */}
            <View className="flex-row items-center mb-4">
              <View className="flex-1 h-px bg-border" />
              <Text className="px-3 text-muted text-xs">OR</Text>
              <View className="flex-1 h-px bg-border" />
            </View>

            {/* Social Login Buttons */}
            <Pressable
              disabled={isLoading}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
              className="border border-border rounded-lg py-3 items-center mb-3"
            >
              <Text className="text-foreground font-semibold">Continue with Google</Text>
            </Pressable>

            <Pressable
              disabled={isLoading}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
              className="border border-border rounded-lg py-3 items-center"
            >
              <Text className="text-foreground font-semibold">Continue with Apple</Text>
            </Pressable>
          </View>

          {/* Sign Up Link */}
          <View className="flex-row justify-center items-center py-4">
            <Text className="text-muted text-sm">Don't have an account? </Text>
            <Pressable onPress={handleSignUp} disabled={isLoading}>
              <Text className="text-primary font-semibold text-sm">Sign Up</Text>
            </Pressable>
          </View>
        </ScrollView>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
