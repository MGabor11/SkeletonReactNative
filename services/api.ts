import Constants from 'expo-constants';

const API_BASE_URL = 'https://airlabs.co/api/v9';
const API_KEY = Constants.expoConfig?.extra?.apiKey;

export const fetchFromApi = async <T>(endpoint: string): Promise<T> => {
    const separator = endpoint.includes('?') ? '&' : '?';
    const response = await fetch(`${API_BASE_URL}${endpoint}${separator}api_key=${API_KEY}`);

    if (!response.ok) {
        throw new Error('Network response was not ok');
    }

    return response.json();
};

