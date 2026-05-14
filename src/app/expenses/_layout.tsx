import { Stack } from "expo-router";

export default function Layout() {
    return (
        <Stack>
            <Stack.Screen
                name="index"
                options={{ title: "Expenses", headerTitleAlign: "center" }}
            />
            <Stack.Screen
                name="[id]"
                options={{ title: "Expense Details", headerTitleAlign: "center" }}
            />
        </Stack>
    );
}
