import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { UserService } from '../../services/user/user.service';
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(private userService: UserService, private router: Router) {}

  goToFeed() {
    this.userService.login(this.email, this.password).subscribe({
      next: user => {
        if (user) {
          localStorage.setItem('USER', JSON.stringify(user));
          this.router.navigate(['/feed']);
        } else {
          // 401 géré ici
          alert('Email ou mot de passe incorrect');
        }
      },
      error: err => {
        // ici tu ne verras que les VRAIES erreurs (500, etc.)
        console.error('Erreur serveur :', err);
        alert('Erreur serveur (' + err.status + ').');
      }
    });
  }


}
