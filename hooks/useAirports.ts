import { useState, useEffect } from 'react';
import { Airport } from '@/types/airport';
import { getAirportByIata } from '@/services/airportService';

export const useAirport = (iataCode: string) => {
    const [airport, setAirport] = useState<Airport | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchAirport = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await getAirportByIata(iataCode);
                setAirport(data.response[0] || null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        };

        void fetchAirport();
    }, [iataCode]);

    return { airport, loading, error };
};
