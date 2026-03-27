import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pagar',
  templateUrl: './pagar.page.html',
  styleUrls: ['./pagar.page.scss'],
  standalone: false,
})
export class PagarPage implements OnInit {
  fornecedor: string = '';
  vencimento: string = '';
  pagamento: string = '';
  valor: number | null = null;

  listaContasPagar: any[] = [];

  adicionarContaPagar() {
    const novaConta = {
      fornecedor: this.fornecedor,
      vencimento: this.vencimento,
      pagamento: this.pagamento,
      valor: this.valor
    };
    
    this.listaContasPagar.unshift(novaConta);
    
    this.limparFormulario();
  }

  excluir(index: number){
    this.listaContasPagar.splice(index,1);
  }

  limparFormulario(){
    this.fornecedor = '';
    this.vencimento = '';
    this.pagamento = '';
    this.valor = null;
  }

  voltar(){
    this.router.navigate(['./menu'])
  }

  constructor(private router: Router) { }

  ngOnInit() {
  }

}
