import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { LeadsService } from './leads';

describe('LeadsService', () => {
  let service: LeadsService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient()] });
    service = TestBed.inject(LeadsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
