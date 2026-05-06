export interface Departamento {
  depCod: string;
  nombre: string;
  estado: string;
}

export interface Provincia {
  provCod: string;
  nombre: string;
  depCod: string;
  estado: string;
}

export interface Distrito {
  distCod: string;
  nombre: string;
  provCod: string;
  estado: string;
}
