import { Cliente } from './cliente.model';
import { Medicamento } from './medicamento.model';

export interface Venta {
  id?: number;
  fecha?: string;
  cantidad: number;
  total?: number;
  cliente: Cliente;
  medicamento: Medicamento;
}