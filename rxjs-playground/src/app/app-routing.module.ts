import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {RxjsIntroComponent} from "./features/intro/rxjs-intro/rxjs-intro.component";
import {RxjsOperatorsComponent} from "./features/operators/rxjs-operators/rxjs-operators.component";
import {RxjsSubjectsComponent} from "./features/subjects/rxjs-subjects/rxjs-subjects.component";
import {RxjsHigherOrderComponent} from "./features/higher-order/rxjs-higher-order/rxjs-higher-order.component";
import {RxjsErrorHandlingComponent} from "./features/error-handling/rxjs-error-handling/rxjs-error-handling.component";
import {RxjsUsecasesComponent} from "./features/usecases/rxjs-usecases/rxjs-usecases.component";
import {RouteParamsComponent} from "./features/routing/route-params/route-params.component";
import {ResolverDemoComponent} from "./features/routing/resolver-demo/resolver-demo.component";
import {DataResolver} from "./features/routing/data.resolver";
import {GuardDemoComponent} from "./features/routing/guard-demo/guard-demo.component";
import {AuthGuard} from "./features/routing/auth.guard";
import {WebsocketDemoComponent} from "./features/websocket/websocket-demo/websocket-demo.component";
import {StateStoreDemoComponent} from "./features/state/state-store-demo/state-store-demo.component";
import {AsyncFormDemoComponent} from "./features/forms/async-form-demo/async-form-demo.component";
import {SubjectSampleComponent} from "./feature/subject-sample/subject-sample.component";
import {ChatDemoComponent} from "./features/chat-demo/chat-demo.component";

const routes: Routes = [
  { path: 'intro', component: RxjsIntroComponent },
  { path: 'operators', component: RxjsOperatorsComponent },
  { path: 'subjects', component: RxjsSubjectsComponent },
  { path: 'subjects-sample', component: SubjectSampleComponent },
  { path: 'higher-order', component: RxjsHigherOrderComponent },
  { path: 'error-handling', component: RxjsErrorHandlingComponent },
  { path: 'usecases', component: RxjsUsecasesComponent },
  { path: 'route-params/:id', component: RouteParamsComponent },
  { path: 'resolver', component: ResolverDemoComponent, resolve: { item: DataResolver } },
  { path: 'guarded', component: GuardDemoComponent, canActivate: [AuthGuard] },
  { path: 'websocket', component: WebsocketDemoComponent },
  { path: 'state', component: StateStoreDemoComponent },
  { path: 'async-form', component: AsyncFormDemoComponent },
  { path: 'chat-demo', component: ChatDemoComponent },
  { path: '', redirectTo: 'intro', pathMatch: 'full' },
  { path: '**', redirectTo: 'intro' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
