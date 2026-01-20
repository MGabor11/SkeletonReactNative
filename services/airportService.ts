import { fetchFromApi } from './api';
import { AirportResponse } from '@/types/airport';

export const getAirportByIata = (iataCode: string): Promise<AirportResponse> => {
    return fetchFromApi<AirportResponse>(`/airports?iata_code=${iataCode}`);
};
