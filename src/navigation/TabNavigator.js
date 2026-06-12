import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { Platform } from "react-native";

import HomeScreen from "../screens/homeScreens/HomeScreen";
import CategoriesScreen from "../screens/categoriesScreen/CategoriesScreen";
import ShopsScreen from "../screens/shopScreens/ShopScreen";
import OrdersScreen from "../screens/ordersScreen/OrdersScreen";
import ProfileScreen from "../screens/profileScreens/ProfileScreen";
import Colors from "../../constant/colors";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ focused, color }) => {
                    let iconName;
                    switch (route.name) {
                        case "Home": iconName = focused ? "home" : "home-outline"; break;
                        case "Categories": iconName = focused ? "grid" : "grid-outline"; break;
                        case "Shops": iconName = focused ? "storefront" : "storefront-outline"; break;
                        case "Orders": iconName = focused ? "bag-handle" : "bag-handle-outline"; break;
                        case "Profile": iconName = focused ? "person" : "person-outline"; break;
                        default: iconName = "ellipse";
                    }
                    return <Ionicons name={iconName} size={22} color={color} />;
                },
                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: Colors.textMuted,
                tabBarAllowFontScaling: false,

                // --- FLOATING DESIGN ---
                tabBarStyle: {
                    position: "absolute",
                    bottom: Platform.OS === "ios" ? 24 : 16,
                    left: 16,
                    right: 16,
                    backgroundColor: Colors.background,
                    borderRadius: 20,
                    height: 64,
                    paddingBottom: Platform.OS === "ios" ? 0 : 2, // Reset safe area padding since it floats
                    borderTopWidth: 0, // Remove flat border

                    // Premium Floating Shadow
                    ...Platform.select({
                        ios: {
                            shadowColor: Colors.text,
                            shadowOffset: { width: 0, height: 8 },
                            shadowOpacity: 0.08,
                            shadowRadius: 12,
                        },
                        android: {
                            elevation: 6,
                        },
                    }),
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: "600",
                    marginBottom: 8,
                },
                tabBarIconStyle: {
                    marginTop: 6,
                }
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Categories" component={CategoriesScreen} />
            <Tab.Screen name="Shops" component={ShopsScreen} />
            <Tab.Screen name="Orders" component={OrdersScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}