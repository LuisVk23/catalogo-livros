import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Livro {
  titulo: string;
  resumo: string;
  editora: string;
  autores: string[];
}

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.css']
})
export class CatalogoComponent {
  livros: Livro[] = [
    {
      titulo: 'Use a Cabeça: Java',
      resumo: 'Uma experiência completa de aprendizado em programação orientada a objetos (OO) e Java.',
      editora: 'Alta Books',
      autores: ['Bert Bates', 'Kathy Sierra']
    },
    {
      titulo: 'Java, como Programar',
      resumo: 'Milhões de alunos e profissionais aprenderam programação com os livros Deitel.',
      editora: 'Pearson',
      autores: ['Paul Deitel', 'Harvey Deitel']
    }
  ];

  excluirLivro(index: number) {
    this.livros.splice(index, 1);
  }
}