import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface AppConfig {
    production: boolean;
    bffBaseUrl: string;
}

@Injectable({
    providedIn: 'root'
})
export class ConfigService {
    private config: AppConfig | null = null;
    private http: HttpClient = inject(HttpClient);

    async loadConfig(): Promise<void> {
        try {
            this.config = await firstValueFrom(
                this.http.get<AppConfig>(`/config.json?t=${new Date().getTime()}`)
            );
        } catch (error) {
            console.error('Не удалось загрузить конфигурацию', error);
            this.config = { production: false, bffBaseUrl: 'http://127.0.0.1:5015' };
        }
    }

    get bffBaseUrl(): string {
        return this.config?.bffBaseUrl || 'http://127.0.0.1:5015';
    }

    get isProduction(): boolean {
        return this.config?.production || false;
    }
}