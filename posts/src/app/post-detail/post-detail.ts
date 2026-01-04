import { Component, inject, Signal, signal, computed, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostService } from '../services/post.services';
import { Post } from '../models/post.model';
import { ActivatedRoute } from '@angular/router';
import { catchError, of, finalize, switchMap } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';

@Component({
  selector: 'post-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-detail.html',
  styleUrls: ['./post-detail.css'],
})
export class PostDetail {
  private postService = inject(PostService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
 
  isLoading = signal(true);
  errorMessage = signal<string | null>(null);

  // Use WritableSignal since you need to update it
  post: WritableSignal<Post | null> = signal(null);

  constructor() {
    this.route.paramMap
      .pipe(
        switchMap(params => {
          const id = Number(params.get('id'));
          this.isLoading.set(true);
          this.errorMessage.set(null);
          return this.postService.getPostById(id).pipe(
            catchError(err => {
              this.errorMessage.set('Failed to load post');
              return of(null);
            }),
            finalize(() => this.isLoading.set(false))
          );
        })
      )
      .subscribe(post => this.post.set(post)); // This will now work
  }
goBack() {
  this.router.navigate(['/posts']);
}

  hasPost = computed(() => !!this.post());
}