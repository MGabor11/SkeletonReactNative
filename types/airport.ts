export interface Airport {
    iata_code: string;
    name: string;
    city: string;
    country: string;
    lat: number;
    lng: number;
}

export interface AirportResponse {
    response: Airport[];
}
