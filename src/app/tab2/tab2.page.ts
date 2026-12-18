import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonSearchbar, IonCard, IonCardHeader,
  IonCardTitle, IonCardContent, IonButton,
  IonSpinner
} from '@ionic/angular';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar,
    IonTitle, IonContent, IonSearchbar,
    IonCard, IonCardHeader, IonCardTitle,
    IonCardContent, IonButton, IonSpinner
  ]
})
export class Tab2Page implements OnInit {

  episodios: any[] = [];
  busca = '';
  pagina = 1;
  totalPaginas = 1;
  carregando = false;
  erro = '';

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.carregarEpisodios();
  }

  async carregarEpisodios() {
    this.carregando = true;
    this.erro = '';
    this.episodios = [];

    try {
      const resposta = await fetch(
        `https://rickandmortyapi.com/api/episode?page=${this.pagina}&name=${encodeURIComponent(this.busca)}`
      );

      if (resposta.status === 404) {
        this.totalPaginas = 1;
        return;
      }

      if (!resposta.ok) {
        throw new Error('Erro na consulta');
      }

      const dados = await resposta.json();

      this.episodios = dados.results;
      this.totalPaginas = dados.info.pages;

    } catch {
      this.erro = 'Não foi possível carregar os episódios.';
    } finally {
      this.carregando = false;
      this.cdr.detectChanges();
    }
  }

  pesquisar(evento: any) {
    this.busca = evento.detail.value || '';
    this.pagina = 1;
    this.carregarEpisodios();
  }

  anterior() {
    if (this.pagina > 1) {
      this.pagina--;
      this.carregarEpisodios();
    }
  }

  proxima() {
    if (this.pagina < this.totalPaginas) {
      this.pagina++;
      this.carregarEpisodios();
    }
  }
}
