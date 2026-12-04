import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from './api.service';
import { Filiere, Module } from './models';

@Injectable({ providedIn: 'root' })
export class FiliereService {
  private readonly api = inject(ApiService);

  list(): Observable<Filiere[]> {
    return this.api.get<Filiere[]>('/admin/filieres').pipe(map(response => response.data));
  }

  modules(filiereId: number): Observable<Module[]> {
    return this.api.get<Module[]>(`/admin/filieres/${filiereId}/modules`)
      .pipe(map(response => response.data));
  }
}
