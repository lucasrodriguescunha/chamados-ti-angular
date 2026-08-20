import { Component, computed, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Chamado } from '../app/models/chamado';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  public readonly titulo: string = 'Sistema de Chamados de TI';

  public readonly chamados = signal<Chamado[]>([]);

  // Derivado da lista: nunca fica fora de sincronia e nunca fica negativo.
  public readonly totalChamados = computed<number>(() => this.chamados().length);

  // Exibe a lista no console na inicialização e sempre que ela muda.
  private readonly logChamados = effect(() => {
    console.log('Chamados:', this.chamados());
  });

  public adicionarChamado(): void {
    const listaAtual = this.chamados();
    const proximoId =
      listaAtual.length > 0 ? Math.max(...listaAtual.map((chamado) => chamado.id)) + 1 : 1;

    const novoChamado: Chamado = {
      id: proximoId,
      titulo: 'Novo chamado de teste',
      prioridade: 'Média',
      status: 'Aberto',
      setor: 'TI',
    };

    console.log('Novo chamado solicitado!');
    this.chamados.update((lista) => [...lista, novoChamado]);
  }

  public encerrarChamado(): void {
    if (this.totalChamados() === 0) {
      console.log('Não há chamados para encerrar.');
      return;
    }

    console.log('Chamado encerrado!');
    this.chamados.update((lista) => lista.slice(0, -1));
  }

  public resetarChamados(): void {
    if (this.totalChamados() === 0) {
      console.log('Não há chamados para encerrar.');
      return;
    }
    this.chamados.set([]);
  }
}
