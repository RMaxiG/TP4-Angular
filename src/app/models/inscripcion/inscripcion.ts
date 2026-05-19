export class Inscripcion {
    dni: string = '';
    precio: number = 0;
    categoriaAlumno: number = 0; 
    fechaInscripcion: Date = new Date();
    email: string = '';
    curso: String = '';
    precioFinal: number = 0;

    constructor(dni?: string, precio?: number, categoriaAlumno?: number, fechaInscripcion?: Date, email?: string, curso?: string, precioFinal?: number) {
        if (dni) this.dni = dni;
        if (precio) this.precio = precio;
        if (categoriaAlumno) this.categoriaAlumno = categoriaAlumno;
        if (fechaInscripcion) this.fechaInscripcion = fechaInscripcion;
        if (email) this.email = email;
        if (curso) this.curso = curso;
        if (precioFinal) this.precioFinal = precioFinal;
    }
}
