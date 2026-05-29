import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Medicamento } from '../models/medicamento.model';
import { API_URL } from '../core/config/api.config';

@Injectable({
  providedIn: 'root'
})
export class MedicamentoService {

  private endpoint = `${API_URL}/medicamentos`;

  constructor(private http: HttpClient) {}

  listar(): Observable<Medicamento[]> {
    return this.http.get<Medicamento[]>(this.endpoint);
  }

  buscarPorId(id: number): Observable<Medicamento> {
    return this.http.get<Medicamento>(`${this.endpoint}/${id}`);
  }

  guardar(medicamento: Medicamento): Observable<Medicamento> {
    return this.http.post<Medicamento>(this.endpoint, medicamento);
  }

  actualizar(id: number, medicamento: Medicamento): Observable<Medicamento> {
    return this.http.put<Medicamento>(`${this.endpoint}/${id}`, medicamento);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }
}