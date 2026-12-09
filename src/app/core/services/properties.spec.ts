import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { PropertiesService } from './properties';

describe('PropertiesService', () => {
  let service: PropertiesService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient()] });
    service = TestBed.inject(PropertiesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
