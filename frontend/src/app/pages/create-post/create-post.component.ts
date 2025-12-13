import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {PostService} from "../../services/post/post.service";

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-post.component.html',
  styleUrls: ['./create-post.component.css']
})
export class CreatePostComponent {

  content = '';
  selectedFile: File | null = null;
  userId!: number;

  constructor(
    private postService: PostService,
    private router: Router
  ) {
    const user = JSON.parse(localStorage.getItem('USER')!);
    this.userId = user.id;
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  publish() {
    const formData = new FormData();
    formData.append('userId', this.userId.toString());
    formData.append('content', this.content);

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.postService.createPostWithImage(formData).subscribe({
      next: () => {
        this.router.navigate(['/feed']);
      },
      error: () => {
        alert('Erreur lors de la publication');
      }
    });
  }

  cancel() {
    this.router.navigate(['/feed']);
  }
}
