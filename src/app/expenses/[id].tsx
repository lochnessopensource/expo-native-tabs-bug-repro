import { useLocalSearchParams } from "expo-router";
import React from "react";
import { View } from "react-native";

import { ThemedText } from "@/components/themed-text";

const ExpenseDetailsScreen = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
    return (
        <View>
            <ThemedText>Expense Details - {id}</ThemedText>
        </View>
    );
};

export default ExpenseDetailsScreen;
