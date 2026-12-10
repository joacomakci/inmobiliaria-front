import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { PropertyCard } from './property-card';

describe('PropertyCard', () => {
  let component: PropertyCard;
  let fixture: ComponentFixture<PropertyCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropertyCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(PropertyCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('property', {
      id: '1',
      title: 'Casa',
      slug: 'casa',
      type: 'casa',
      operation: 'venta',
      price: 1000,
      currency: 'USD',
      address: 'Calle 1',
      city: 'Tigre',
      images: [],
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
