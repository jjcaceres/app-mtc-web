export interface CentroMedico {
  cmId: number;
  numCentro: string;
  nomCentro: string;
  dirDomicilio: string;
  telefono: string;
  email: string;
  distCod: string;
  distNombre: string;
  provCod: string;
  provNombre: string;
  depCod: string;
  depNombre: string;
  estCod: string;
  estDescripcion: string;
  fecCreacion: string;
  usrCreacion: string;
  fecModificacion: string;
  usrModificacion: string;
}

export interface CentroMedicoRequest {
  numCentro: string;
  nomCentro: string;
  dirDomicilio?: string;
  telefono?: string;
  email?: string;
  distCod: string;
  estCod: string;
}
