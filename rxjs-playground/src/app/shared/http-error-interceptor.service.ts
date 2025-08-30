import { Injectable } from '@angular/core';
import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from "@angular/common/http";
import {catchError, delay, Observable, throwError} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class HttpErrorInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Pass-through with slight delay to make async flows visible
    return next.handle(req).pipe(
      delay(150),
      catchError(err => {
        console.error('HTTP error via interceptor', err);
        return throwError(() => err);
      })
    );
  }
}
