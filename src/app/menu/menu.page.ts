import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false,
})
export class MenuPage implements OnInit {

  constructor(private router: Router) { }

  irCadastro() {
    this.router.navigate(['/cadastro']);
  }

  irContasReceber() {
    this.router.navigate(['/receber']);
  }

  irContasPagar() {
    this.router.navigate(['/pagar']);
  }

  desconectar(){
    this.router.navigate(['./login'])
  }

  ngOnInit() {
  }

}
