import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-receber',
  templateUrl: './receber.page.html',
  styleUrls: ['./receber.page.scss'],
  standalone: false,
})
export class ReceberPage implements OnInit {
  cliente: string = '';
  vencimento: string = '';
  pagamento: string = '';
  valor: number | null = null;

  listaContasReceber: any[] = [];

  adicionarContaReceber() {
    const novaConta = {
      cliente: this.cliente,
      vencimento: this.vencimento,
      pagamento: this.pagamento,
      valor: this.valor
    };
    
    this.listaContasReceber.unshift(novaConta);
    
    this.limparFormulario();
  }

  excluir(index: number){
    this.listaContasReceber.splice(index,1);
  }

  limparFormulario(){
    this.cliente = '';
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
