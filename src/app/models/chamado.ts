import { Prioridade } from '../types/prioridade';
import { Setor } from '../types/setor';
import { Status } from '../types/status';

export interface Chamado {
  id: number;
  titulo: string;
  prioridade: Prioridade;
  status: Status;
  setor: Setor;
}
