import { Routes } from '@angular/router';
import { PostsList } from './posts-list/posts-list';
import { PostDetail } from './post-detail/post-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'posts', pathMatch: 'full' },
  { path: 'posts', component: PostsList },
  { path: 'posts/:id', component: PostDetail },
  { path: '**', redirectTo: 'posts' }
];
