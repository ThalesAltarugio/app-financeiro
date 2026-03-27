import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: false,
})

export class CadastroPage implements OnInit {
  nome: string = '';
  tipo: string = '';
  endereco: string = '';
  listaCadastros: any[] = [];

  cadastrar(){
    if(this.nome && this.tipo && this.endereco){
      const novoCadastro = {nome: this.nome, tipo: this.tipo, endereco: this.endereco};
      this.listaCadastros.unshift(novoCadastro);
      this.limparFormulario();
    }else{
      alert("Por favor, prencha todos os campos!")
    }
  }

  excluir(index: number){
    this.listaCadastros.splice(index,1  )
  }

  limparFormulario(){
    this.nome = '';
    this.tipo = '';
    this.endereco = '';
  }

  voltar(){
    this.router.navigate(['./menu'])
  }

  constructor(private router: Router) { }

  ngOnInit() {
  }

}
