import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import * as Location from "expo-location";
import Colors from "../../../../constant/colors";

export default function Header() {
    const [locationName, setLocationName] = useState("Loading...");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function getDeviceLocation() {
            try {
                let { status } = await Location.requestForegroundPermissionsAsync();
                if (status !== "granted") {
                    setLocationName("Permission denied");
                    setLoading(false);
                    return;
                }

                let currentLocation = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.Balanced,
                });

                const { latitude, longitude } = currentLocation.coords;

                let geocode = await Location.reverseGeocodeAsync({
                    latitude,
                    longitude,
                });

                if (geocode && geocode.length > 0) {
                    const address = geocode[0];
                    const displayCity = address.city || address.district || address.subregion || "Unknown Location";
                    setLocationName(displayCity);
                } else {
                    setLocationName("Unknown Location");
                }
            } catch (error) {
                console.error("Error getting location:", error);
                setLocationName("Error fetching location");
            } finally {
                setLoading(false);
            }
        }

        getDeviceLocation();
    }, []);

    return (
        <>
            {/* Syncs native system bar text/icons color to contrast elegantly against your crisp canvas background */}
            <StatusBar style="dark" backgroundColor={Colors.background} translucent />
            
            <View style={styles.headerContainer}>
                {/* Left Section: Delivery Location Info Wrapper */}
                <View style={styles.locationWrapper}>
                    <Text style={styles.subTitle}>Delivering to</Text>
                    <TouchableOpacity style={styles.locationSelector} activeOpacity={0.7}>
                        <View style={styles.pinCircle}>
                            <Ionicons name="location" size={16} color={Colors.primary} />
                        </View>
                        
                        {loading ? (
                            <ActivityIndicator size="small" color={Colors.primary} style={styles.loader} />
                        ) : (
                            <Text style={styles.locationText} numberOfLines={1}>
                                {locationName}
                            </Text>
                        )}
                        
                        <Ionicons name="chevron-down" size={14} color={Colors.textMuted} style={styles.chevron} />
                    </TouchableOpacity>
                </View>

                {/* Right Section: Core Marketplace Engagements */}
                <View style={styles.actionsWrapper}>
                    <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
                        <Ionicons name="search-outline" size={22} color={Colors.text} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
                        <Ionicons name="notifications-outline" size={22} color={Colors.text} />
                        {/* High-contrast brand accent badge element */}
                        <View style={styles.badge} />
                    </TouchableOpacity>
                </View>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: "row",
        justifyContent: "space-between", // Fixed alignment value
        alignItems: "center",
        backgroundColor: Colors.background,
        paddingHorizontal: 16,
        paddingTop: Platform.OS === "ios" ? 54 : 40, // Expanded padding to clear both iOS dynamic islands and android status bars cleanly
        paddingBottom: 14,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
        
        // Soft UI Elevation Shadow Depth
        ...Platform.select({
            ios: {
                shadowColor: Colors.shadow,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.02,
                shadowRadius: 6,
            },
            android: {
                elevation: 2,
            },
        }),
    },
    locationWrapper: {
        flex: 1,
        justifyContent: "center",
    },
    subTitle: {
        fontSize: 10,
        fontWeight: "600",
        color: Colors.textLight, // Using structural light text color
        textTransform: "uppercase",
        letterSpacing: 0.8,
        marginBottom: 4,
        paddingLeft: 2,
    },
    locationSelector: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        backgroundColor: Colors.surfaceGray, // Neutral premium light surface background
        paddingRight: 10,
        paddingLeft: 4,
        paddingVertical: 4,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    pinCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: Colors.primaryLight, // Brand ice cyan contrast wrapper accent
        alignItems: "center",
        justifyContent: "center",
    },
    locationText: {
        fontSize: 13,
        fontWeight: "700",
        color: Colors.text,
        marginLeft: 6,
        maxWidth: 140, // Clean dynamic ellipsis clamp threshold
    },
    loader: {
        marginLeft: 8,
        marginRight: 4,
        transform: [{ scale: 0.75 }],
    },
    chevron: {
        marginLeft: 4,
    },
    actionsWrapper: {
        flexDirection: "row",
        alignItems: "center",
    },
    iconButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: Colors.surfaceGray,
        alignItems: "center",
        justifyContent: "center",
        marginLeft: 8,
        borderWidth: 1,
        borderColor: Colors.border,
        position: "relative",
    },
    badge: {
        position: "absolute",
        top: 11,
        right: 12,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.accent, // Dynamic peach sorbet attention target indicator
        borderWidth: 1.5,
        borderColor: Colors.background,
    },
});