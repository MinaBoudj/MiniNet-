import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user/user.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  email = '';
  username = '';
  password = '';

  isLoading = false;

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  register() {
    if (!this.email || !this.username || !this.password) {
      alert('Merci de remplir tous les champs');
      return;
    }

    this.isLoading = true;

    this.userService.register(this.email, this.username, this.password)
      .subscribe({
        next: user => {
          this.isLoading = false;
          alert('Compte créé avec succès ! Vous pouvez maintenant vous connecter.');
          this.router.navigate(['/login']);
        },
        error: err => {
          this.isLoading = false;
          console.error('Erreur register : ', err);
          if (err.status === 400) {
            alert('Cet email est déjà utilisé.');
          } else {
            alert('Erreur serveur pendant l’inscription (' + err.status + ').');
          }
        }
      });
  }
}
