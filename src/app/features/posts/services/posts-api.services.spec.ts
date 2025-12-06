import { TestBed } from '@angular/core/testing';

import { PostsApiServices } from './posts-api.services';

describe('PostsApiServices', () => {
  let service: PostsApiServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PostsApiServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
