import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Cliente } from '../../models/cliente.model';
import { ClienteService } from '../../services/cliente.service';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css'
})
export class ClientesComponent implements OnInit {

  clientes: Cliente[] = [];

  cliente: Cliente = {
    nombre: '',
    cedula: '',
    telefono: '',
    correo: ''
  };

  editando = false;
  idEditar?: number;
  mensaje = '';

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.listarClientes();
  }

  listarClientes(): void {
    this.clienteService.listar().subscribe({
      next: (data) => {
        this.clientes = data;
      },
      error: () => {
        this.mensaje = 'Error al cargar los clientes';
      }
    });
  }

  guardarCliente(): void {
    if (!this.cliente.nombre.trim() || !this.cliente.cedula.trim()) {
      this.mensaje = 'El nombre y la cédula son obligatorios';
      return;
    }

    if (this.editando && this.idEditar !== undefined) {
      this.clienteService.actualizar(this.idEditar, this.cliente).subscribe({
        next: () => {
          this.mensaje = 'Cliente actualizado correctamente';
          this.limpiarFormulario();
          this.listarClientes();
        },
        error: (error) => {
          this.mensaje = error.error?.mensaje || 'Error al actualizar el cliente';
        }
      });
    } else {
      this.clienteService.guardar(this.cliente).subscribe({
        next: () => {
          this.mensaje = 'Cliente registrado correctamente';
          this.limpiarFormulario();
          this.listarClientes();
        },
        error: (error) => {
          this.mensaje = error.error?.mensaje || 'Error al registrar el cliente';
        }
      });
    }
  }

  editarCliente(cliente: Cliente): void {
    this.cliente = { ...cliente };
    this.idEditar = cliente.id;
    this.editando = true;
    this.mensaje = 'Editando cliente';
  }

  eliminarCliente(id: number): void {
    if (!confirm('¿Deseas eliminar este cliente?')) {
      return;
    }

    this.clienteService.eliminar(id).subscribe({
      next: () => {
        this.mensaje = 'Cliente eliminado correctamente';
        this.listarClientes();
      },
      error: (error) => {
        this.mensaje = error.error?.mensaje || 'No se puede eliminar el cliente';
      }
    });
  }

  limpiarFormulario(): void {
    this.cliente = {
      nombre: '',
      cedula: '',
      telefono: '',
      correo: ''
    };

    this.editando = false;
    this.idEditar = undefined;
  }
}