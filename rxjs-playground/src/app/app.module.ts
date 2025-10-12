import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SpinnerComponent } from './shared/spinner/spinner.component';
import { RxjsIntroComponent } from './features/intro/rxjs-intro/rxjs-intro.component';
import { RxjsOperatorsComponent } from './features/operators/rxjs-operators/rxjs-operators.component';
import { RxjsSubjectsComponent } from './features/subjects/rxjs-subjects/rxjs-subjects.component';
import { RxjsHigherOrderComponent } from './features/higher-order/rxjs-higher-order/rxjs-higher-order.component';
import { RxjsErrorHandlingComponent } from './features/error-handling/rxjs-error-handling/rxjs-error-handling.component';
import { RxjsUsecasesComponent } from './features/usecases/rxjs-usecases/rxjs-usecases.component';
import { RouteParamsComponent } from './features/routing/route-params/route-params.component';
import { ResolverDemoComponent } from './features/routing/resolver-demo/resolver-demo.component';
import { GuardDemoComponent } from './features/routing/guard-demo/guard-demo.component';
import { WebsocketDemoComponent } from './features/websocket/websocket-demo/websocket-demo.component';
import { StateStoreDemoComponent } from './features/state/state-store-demo/state-store-demo.component';
import { AsyncFormDemoComponent } from './features/forms/async-form-demo/async-form-demo.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {HTTP_INTERCEPTORS} from "@angular/common/http";
import {HttpErrorInterceptor} from "./shared/http-error-interceptor.service";
import { SubjectSampleComponent } from './feature/subject-sample/subject-sample.component';
import { Sample1Component } from './feature/sample-1/sample-1.component';
import { Sample2Component } from './feature/sample-2/sample-2.component';
import { Sample3Component } from './feature/sample-3/sample-3.component';
import {ChatDemoComponent} from "./features/chat-demo/chat-demo.component";
import {ChatUserComponent} from "./features/chat-demo/chat-user/chat-user.component";

@NgModule({
  declarations: [
    AppComponent,
    SpinnerComponent,
    RxjsIntroComponent,
    RxjsOperatorsComponent,
    RxjsSubjectsComponent,
    RxjsHigherOrderComponent,
    RxjsErrorHandlingComponent,
    RxjsUsecasesComponent,
    RouteParamsComponent,
    ResolverDemoComponent,
    GuardDemoComponent,
    WebsocketDemoComponent,
    StateStoreDemoComponent,
    AsyncFormDemoComponent,
    SubjectSampleComponent,
    Sample1Component,
    Sample2Component,
    Sample3Component,
    AsyncFormDemoComponent,
    ChatDemoComponent,
    ChatUserComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
