import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Venta } from '../../models/venta.model';
import { Cliente } from '../../models/cliente.model';
import { Medicamento } from '../../models/medicamento.model';

import { VentaService } from '../../services/venta.service';
import { ClienteService } from '../../services/cliente.service';
import { MedicamentoService } from '../../services/medicamento.service';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ventas.component.html',
  styleUrl: './ventas.component.css'
})
export class VentasComponent implements OnInit {

  ventas: Venta[] = [];
  clientes: Cliente[] = [];
  medicamentos: Medicamento[] = [];

  clienteId: number | null = null;
  medicamentoId: number | null = null;
  cantidad = 1;

  filtroMedicamentoId: number | null = null;
  mensaje = '';

  constructor(
    private ventaService: VentaService,
    private clienteService: ClienteService,
    private medicamentoService: MedicamentoService
  ) {}

  ngOnInit(): void {
    this.cargarClientes();
    this.cargarMedicamentos();
    this.listarVentas();
  }

  cargarClientes(): void {
    this.clienteService.listar().subscribe({
      next: (data) => {
        this.clientes = data;
      },
      error: () => {
        this.mensaje = 'Error al cargar clientes';
      }
    });
  }

  cargarMedicamentos(): void {
    this.medicamentoService.listar().subscribe({
      next: (data) => {
        this.medicamentos = data;
      },
      error: () => {
        this.mensaje = 'Error al cargar medicamentos';
      }
    });
  }

  listarVentas(): void {
    this.ventaService.listar().subscribe({
      next: (data) => {
        this.ventas = data;
      },
      error: () => {
        this.mensaje = 'Error al cargar ventas';
      }
    });
  }

  registrarVenta(): void {
    const clienteSeleccionado = this.clienteId;
    const medicamentoSeleccionado = this.medicamentoId;

    if (clienteSeleccionado === null || medicamentoSeleccionado === null) {
      this.mensaje = 'Seleccione un cliente y un medicamento';
      return;
    }

    if (this.cantidad <= 0) {
      this.mensaje = 'La cantidad debe ser mayor a cero';
      return;
    }

    const nuevaVenta: Venta = {
      cantidad: this.cantidad,
      cliente: {
        id: clienteSeleccionado,
        nombre: '',
        cedula: '',
        telefono: '',
        correo: ''
      },
      medicamento: {
        id: medicamentoSeleccionado,
        nombre: '',
        descripcion: '',
        precio: 0,
        stock: 0
      }
    };

    this.ventaService.guardar(nuevaVenta).subscribe({
      next: (ventaGuardada) => {
        this.mensaje = `Venta registrada. Total: $${ventaGuardada.total}`;
        this.limpiarFormulario();
        this.cargarMedicamentos();
        this.listarVentas();
      },
      error: (error) => {
        this.mensaje = error.error?.mensaje || 'Error al registrar la venta';
      }
    });
  }

  filtrarPorMedicamento(): void {
    if (this.filtroMedicamentoId === null) {
      this.listarVentas();
      return;
    }

    this.ventaService.listarPorMedicamento(this.filtroMedicamentoId).subscribe({
      next: (data) => {
        this.ventas = data;
        this.mensaje = 'Filtro aplicado correctamente';
      },
      error: (error) => {
        this.mensaje = error.error?.mensaje || 'Error al filtrar ventas';
      }
    });
  }

  mostrarTodas(): void {
    this.filtroMedicamentoId = null;
    this.mensaje = '';
    this.listarVentas();
  }

  limpiarFormulario(): void {
    this.clienteId = null;
    this.medicamentoId = null;
    this.cantidad = 1;
  }
}
