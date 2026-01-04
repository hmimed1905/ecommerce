import { Component, inject, Signal, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { PostService } from '../services/post.services';
import { Post } from '../models/post.model';
import { catchError, of, finalize } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'posts-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './posts-list.html',
  styleUrls: ['./posts-list.css'],
})
export class PostsList {
  private postService = inject(PostService);

  isLoading = signal(true);
  errorMessage = signal<string | null>(null);
  private router = inject(Router); // Inject Router

  // Pagination signals
  currentPage = signal(1);
  pageSize = signal(10);

  posts: Signal<Post[]> = toSignal(
    this.postService.getAllPosts().pipe(
      catchError(err => {
        this.errorMessage.set('Failed to load posts');
        return of([]);
      }),
      finalize(() => this.isLoading.set(false))
    ),
    { initialValue: [] }
  );

  // Computed signal for total pages
  totalPages = computed(() => {
    const total = this.posts().length;
    const size = this.pageSize();
    return Math.ceil(total / size) || 1;
  });

  // Computed signal for current page posts
  paginatedPosts = computed(() => {
    const allPosts = this.posts();
    const start = (this.currentPage() - 1) * this.pageSize();
    const end = start + this.pageSize();
    return allPosts.slice(start, end);
  });

  // Reset to page 1 when posts load
  constructor() {
    effect(() => {
      const postsLength = this.posts().length;
      if (postsLength > 0 && this.currentPage() > this.totalPages()) {
        this.currentPage.set(1);
      }
    });
  }


  trackById(index: number, post: Post) {
    return post.id;
  }

  // Pagination controls
  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.set(this.currentPage() + 1);
    }
  }

    selectPost(postId: number) {
      console.log('Navigating to post:', postId);
    this.router.navigate(['/posts', postId]); // Navigate to post detail
    // OR use: this.router.navigate(['/post', postId]);
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.set(this.currentPage() - 1);
    }
  }
}