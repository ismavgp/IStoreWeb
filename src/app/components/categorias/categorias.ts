import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-categorias',
  standalone: true, // Asegúrate de que sea standalone si usas imports directos
  imports: [CommonModule, 
  FormsModule, 
  MatCardModule, 
  MatFormFieldModule, 
  MatInputModule, 
  MatSelectModule, 
  MatButtonModule, 
  MatIconModule, 
  MatListModule, 
  MatProgressBarModule,
  MatChipsModule],
  templateUrl: './categorias.html',
  styleUrl: './categorias.scss',
})
export class Categorias implements OnInit {
  private http = inject(HttpClient);
  private apiUrl = 'https://script.google.com/macros/s/AKfycbwW-pIIAw1lRTjtYKiB3LD28eBmD0syYfTYAP0gG5qtKhZ-CQlJgxRMOza3p7L-IU4/exec';


  private apiSubirArchivo = 'https://script.google.com/macros/s/AKfycbwKgVR66_hmCSFYfQtmJGjcDFhdFDlUwM2gM1S3j2R18jKKyNJIF75BgUyWMWA-VAGP/exec';

  archivoSeleccionado: File | null = null;
  cargando: boolean = false;
  resultadoImagen: any = null;

  categorias: any[] = [];
  nuevaCategoria: any = { nombre: '' }; // Objeto para el formulario


  ngOnInit() {
    this.obtenerCategorias();
  }

  obtenerCategorias() {
    this.cargando = true;

    const body = {
      accion: "listar",
      hoja: "categorias",
      page: 1,
      pageSize: 25,
      q: "",
      filtro: null
    };

    // Forzamos el tipo de contenido a text/plain para saltar el CORS Preflight
    const httpOptions = {
      headers: {
        'Content-Type': 'text/plain'
      }
    };

    this.http.post<any>(this.apiUrl, JSON.stringify(body), httpOptions).subscribe({
      next: (res) => {
        console.log('Datos recibidos:', res);
        this.categorias = res.data || res;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error con POST:', err);
        this.cargando = false;
      }
    });
  }

  guardarCategoria() {
    this.cargando = true;

    // El objeto con los datos que espera tu script
    const payload = {
      accion: "crear",
      hoja: "categorias",
      pkCol: "id",
      data: {
        nombre: this.nuevaCategoria.nombre,
        id_image: this.resultadoImagen?.id || '', // Usamos el ID de la imagen que subiste antes
        estado: 'A'
      }
    };

    // IMPORTANTE: Enviamos el JSON como un String simple y el Content-Type como text/plain
    this.http.post(this.apiUrl, JSON.stringify(payload), {
      headers: {
        'Content-Type': 'text/plain' // Esto evita que el navegador envíe el OPTIONS
      },
      responseType: 'text' // Google a veces devuelve texto que luego parseamos
    }).subscribe({
      next: (res) => {
        console.log('Guardado correctamente:', res);
        this.obtenerCategorias();
        this.limpiarFormulario();
        this.cargando = false;
      },
      error: (err) => {
        // A veces Google redirige y Angular lo ve como error aunque se guarde.
        // Si el status es 200 o el proceso terminó, refrescamos.
        console.error('Error al guardar:', err);
        this.obtenerCategorias(); // Intentamos refrescar de todos modos
        this.cargando = false;
      }
    });
  }

  eliminarCategoria(id: any) {
    if (confirm('¿Estás seguro de eliminar esta categoría?')) {
      const body = {
        accion: "eliminar",
        hoja: "categorias",
        id: id
      };
      this.http.post(this.apiUrl, body).subscribe(() => this.obtenerCategorias());
    }
  }

  editarCategoria(categoria: any) {
    this.nuevaCategoria = { ...categoria }; // Carga los datos en el formulario
  }

  limpiarFormulario() {
    this.nuevaCategoria = { nombre: '' };
  }
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.archivoSeleccionado = file;
    }
  }
  subirImagen() {
    if (!this.archivoSeleccionado) return;

    this.cargando = true;
    const reader = new FileReader();

    // Se ejecuta cuando la lectura termina
    reader.onload = () => {
      const base64String = (reader.result as string).split(',')[1]; // Extrae solo el contenido base64

      const payload = {
        filename: this.archivoSeleccionado?.name,
        folder: "API",
        content: base64String
      };

      // Enviamos como text/plain para evitar el Preflight de CORS
      this.http.post<any>(this.apiSubirArchivo, JSON.stringify(payload), {
        headers: { 'Content-Type': 'text/plain' }
      }).subscribe({
        next: (res) => {
          this.resultadoImagen = res;
          this.cargando = false;
          alert('Imagen subida con éxito: ' + res.id);
        },
        error: (err) => {
          console.error('Error al subir:', err);
          this.cargando = false;
        }
      });
    };

    reader.readAsDataURL(this.archivoSeleccionado);
  }
}