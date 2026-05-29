import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Venta } from '../models/venta.model';
import { API_URL } from '../core/config/api.config';

@Injectable({
  providedIn: 'root'
})
export class VentaService {

  private endpoint = `${API_URL}/ventas`;

  constructor(private http: HttpClient) {}

  listar(): Observable<Venta[]> {
    return this.http.get<Venta[]>(this.endpoint);
  }

  buscarPorId(id: number): Observable<Venta> {
    return this.http.get<Venta>(`${this.endpoint}/${id}`);
  }

  guardar(venta: Venta): Observable<Venta> {
    return this.http.post<Venta>(this.endpoint, venta);
  }

  listarPorMedicamento(medicamentoId: number): Observable<Venta[]> {
    return this.http.get<Venta[]>(
      `${this.endpoint}/medicamento/${medicamentoId}`
    );
  }
}