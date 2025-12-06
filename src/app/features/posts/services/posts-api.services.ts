import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Post } from '../../../shared/models/api.models';

@Injectable({
  providedIn: 'root',
})
export class PostsApiServices {
 
  private readonly apiUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getPosts() {
    return this.http.get(`${this.apiUrl}/posts`);
  }

  getPostById(postId: number) {
    return this.http.get(`${this.apiUrl}/posts/${postId}`);
  }
  
  getCommentsByPostId(postId: number) {
    return this.http.get(`${this.apiUrl}/posts/${postId}/comments`);
  }

  createPost(post: Post) {
    return this.http.post(`${this.apiUrl}/posts`, post);
  }

  updatePost(postId: number, post: Post) {
    return this.http.put(`${this.apiUrl}/posts/${postId}`, post);
  }

  deletePost(postId: number) {
    return this.http.delete(`${this.apiUrl}/posts/${postId}`);
  } 
  
}
