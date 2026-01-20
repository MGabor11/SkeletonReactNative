declare global {
    namespace NodeJS {
        interface ProcessEnv {
            API_KEY?: string;
        }
    }
}

declare module 'expo-constants' {
    interface ExpoConfig {
        extra?: {
            apiKey?: string;
        };
    }
}

export {};

