import { Component } from '@angular/core';
import { LivroService } from 'src/app/services/livro.service';
import { Livro } from 'src/app/models/livro.model';

@Component({
  selector: 'app-cadastrar-livro',
  templateUrl: './cadastrar-livro.component.html'
})
export class CadastrarLivroComponent {
  livro: Livro = {
    titulo: '',
    autor: '',
    ano: new Date().getFullYear(),
    editora: '',
    genero: '',
    descricao: ''
  };

  constructor(private livroService: LivroService) {}

  cadastrar() {
    this.livroService.cadastrar(this.livro).subscribe(() => {
      alert('Livro cadastrado!');
      this.livro = {
        titulo: '',
        autor: '',
        ano: new Date().getFullYear(),
        editora: '',
        genero: '',
        descricao: ''
      };
    });
  }
}
