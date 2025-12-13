import { Component, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PostService } from '../../services/post/post.service';
import { PLATFORM_ID } from '@angular/core';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-post.component.html',
  styleUrls: ['./create-post.component.css']
})
export class CreatePostComponent {

  content = '';
  imageUrl = '';
  isPosting = false;
  currentUserId!: number;

  constructor(
    private postService: PostService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      const user: User = JSON.parse(localStorage.getItem('USER')!);
      this.currentUserId = user.id;
    }
  }

  selectedFile!: File;
  imagePreview!: string;

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.selectedFile = file;

    // preview locale
    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  publish(): void {
    if (!this.content.trim()) return;

    const formData = new FormData();
    formData.append('userId', this.currentUserId.toString());
    formData.append('content', this.content);

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.isPosting = true;

    this.postService.createPostWithImage(formData).subscribe({
      next: () => {
        this.router.navigate(['/feed']);
      },
      error: () => {
        alert('Erreur lors de la publication');
        this.isPosting = false;
      }
    });
  }


}
