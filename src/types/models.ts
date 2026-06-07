export enum EPI {
  CAPACETE = 'CAPACETE',
  LUVAS = 'LUVAS',
  OCULOS = 'OCULOS',
}

export interface PontoDeTrabalho {
  id: number;
  nome?: string;
  episRequeridos?: EPI[];
}

export interface ZonaPerigo {
  id: string;
  cameraId?: number;
  pontoDeTrabalhoId?: number | null;
  pontoDeTrabalho?: PontoDeTrabalho | null;
  areaString?: string;
  area?: { coordinates: [number, number][] };
  dataCriacao?: string;
}

export interface Camera {
  id?: number;
  nomeExibicao: string;
  uri: string;
  zonasSeguranca?: ZonaPerigo[];
}

export interface Certificado {
  id?: number;
  nome: string;
  dataEmissao?: string;
}

export interface Funcionario {
  id: number;
  nome: string;
  matricula: string;
  cargo: string;
  setor: string;
  certificados?: Certificado[];
}

export default {};
