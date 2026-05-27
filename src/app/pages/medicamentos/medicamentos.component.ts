import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Medicamento } from '../../models/medicamento.model';
import { MedicamentoService } from '../../services/medicamento.service';

@Component({
  selector: 'app-medicamentos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './medicamentos.component.html',
  styleUrl: './medicamentos.component.css'
})
export class MedicamentosComponent implements OnInit {

  medicamentos: Medicamento[] = [];

  medicamento: Medicamento = {
    nombre: '',
    descripcion: '',
    precio: 0,
    stock: 0
  };

  editando = false;
  idEditar?: number;

  mensaje = '';

  constructor(private medicamentoService: MedicamentoService) {}

  ngOnInit(): void {
    this.listarMedicamentos();
  }

  listarMedicamentos(): void {
    this.medicamentoService.listar().subscribe({
      next: (data) => {
        this.medicamentos = data;
      },
      error: () => {
        this.mensaje = 'Error al cargar medicamentos';
      }
    });
  }

  guardarMedicamento(): void {
    if (this.editando && this.idEditar) {
      this.medicamentoService.actualizar(this.idEditar, this.medicamento).subscribe({
        next: () => {
          this.mensaje = 'Medicamento actualizado correctamente';
          this.listarMedicamentos();
          this.limpiarFormulario();
        },
        error: () => {
          this.mensaje = 'Error al actualizar medicamento';
        }
      });
    } else {
      this.medicamentoService.guardar(this.medicamento).subscribe({
        next: () => {
          this.mensaje = 'Medicamento guardado correctamente';
          this.listarMedicamentos();
          this.limpiarFormulario();
        },
        error: () => {
          this.mensaje = 'Error al guardar medicamento';
        }
      });
    }
  }

  editarMedicamento(medicamento: Medicamento): void {
    this.medicamento = { ...medicamento };
    this.idEditar = medicamento.id;
    this.editando = true;
    this.mensaje = 'Editando medicamento';
  }

  eliminarMedicamento(id: number): void {
    this.medicamentoService.eliminar(id).subscribe({
      next: () => {
        this.mensaje = 'Medicamento eliminado correctamente';
        this.listarMedicamentos();
      },
      error: () => {
        this.mensaje = 'Error al eliminar medicamento';
      }
    });
  }

  limpiarFormulario(): void {
    this.medicamento = {
      nombre: '',
      descripcion: '',
      precio: 0,
      stock: 0
    };

    this.editando = false;
    this.idEditar = undefined;
  }
}