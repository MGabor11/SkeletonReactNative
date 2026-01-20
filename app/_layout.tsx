import {Stack} from "expo-router";
import {StatusBar} from 'expo-status-bar';

export default function RootLayout() {
    return (
        <>
            <Stack>
                <Stack.Screen name="index" options={{title: 'Welcome'}}/>
                <Stack.Screen name="home" options={{title: 'Home'}}/>
            </Stack>
            <StatusBar style="light" />
        </>
    );
}
