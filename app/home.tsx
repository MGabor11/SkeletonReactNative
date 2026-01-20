import { Text, View, StyleSheet, ActivityIndicator } from 'react-native';
import { useAirport } from '@/hooks/useAirports';

export default function HomeScreen() {
    const { airport, loading, error } = useAirport('CDG');

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#fff" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>Error: {error}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{airport?.name}</Text>
            <Text style={styles.text}>IATA Code: {airport?.iata_code}</Text>
            <Text style={styles.text}>City: {airport?.city}</Text>
            <Text style={styles.text}>Country: {airport?.country}</Text>
            <Text style={styles.text}>
                Location: {airport?.lat}, {airport?.lng}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#25292e',
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    text: {
        color: '#fff',
        fontSize: 16,
        marginBottom: 8,
    },
    errorText: {
        color: '#ff6b6b',
        fontSize: 16,
    },
});
