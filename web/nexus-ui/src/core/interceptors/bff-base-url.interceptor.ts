import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { ConfigService } from "../services/config.service";

export const bffBaseUrlInterceptor: HttpInterceptorFn = (req, next) => {
    if (req.url.startsWith('http://') || req.url.startsWith('https://')) {
        return next(req);
    }

    if (req.url.includes('config.json')) {
        return next(req);
    }

    const configService = inject(ConfigService);
    const baseUrl = (configService.bffBaseUrl || 'http://127.0.0.1:5015').replace(/\/$/, '');
    const requestPath = req.url.replace(/^\//, '');

    const apiRequest = req.clone({
        url: `${baseUrl}/${requestPath}`
    });

    return next(apiRequest);
};