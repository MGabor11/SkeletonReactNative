import {Text, View, StyleSheet, TouchableOpacity} from 'react-native';
import {useRouter} from 'expo-router';

export default function Index() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Welcome screen</Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.push('/home')}
            >
                <Text style={styles.buttonText}>Get Started</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#25292e',
        alignItems: 'center',
    },
    text: {
        color: '#fff',
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 5,
    },
    buttonText: {
        fontSize: 20,
        color: '#25292e',
        fontWeight: 'bold',
    },
});
