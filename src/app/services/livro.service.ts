import { Injectable } from '@angular/core';

export interface Livro {
  titulo: string;
  autores: string[];
}

@Injectable({
  providedIn: 'root'
})
export class LivroService {
  private livros: Livro[] = [];

  listar(): Livro[] {
    return this.livros;
  }

  adicionar(livro: Livro) {
    this.livros.push(livro);
  }
}