import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Livro {
  titulo: string;
  resumo: string;
  editora: string;
  autores: string[];
}

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css']
})
export class CadastroComponent {
  titulo = '';
  resumo = '';
  editora = '';
  autoresTexto = '';

  editoras = ['Alta Books', 'Pearson', 'Addison Wesley'];

  livros: Livro[] = [];

  salvar() {
    if (!this.titulo || !this.resumo || !this.editora) return;

    const livro: Livro = {
      titulo: this.titulo,
      resumo: this.resumo,
      editora: this.editora,
      autores: this.autoresTexto.split('\n').filter(a => a.trim() !== '')
    };

    this.livros.push(livro);

    alert('Livro cadastrado com sucesso!');

    this.titulo = '';
    this.resumo = '';
    this.editora = '';
    this.autoresTexto = '';
  }
}