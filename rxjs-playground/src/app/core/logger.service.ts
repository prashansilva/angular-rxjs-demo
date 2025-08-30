import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoggerService {
  logLines: string[] = [];
  constructor() { }


  log(msg: string) { this.logLines.push(msg); }
  clear() { this.logLines = []; }
  toString() { return this.logLines.join('\n'); }
}
