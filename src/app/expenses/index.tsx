import React from "react";
import {StyleSheet, FlatList, Text, Pressable} from "react-native";
import { ThemedView } from "@/components/themed-view";
import { Link } from "expo-router";

const DATA = [
  { id: '1', title: 'Expense 1', amount: '$10' },
  { id: '2', title: 'Expense 2', amount: '$20' },
  { id: '3', title: 'Expense 3', amount: '$30' },
];

export default function ExpensesScreen() {
  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={DATA}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
            <Link
                key={index}
                href={{
                  pathname: "/expenses/[id]",
                  params: { id: item.id },
                }}
                asChild
            >
              <Pressable>
          <Text style={{color: 'white'}}>{item.title}: {item.amount}</Text>
              </Pressable>
            </Link>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
