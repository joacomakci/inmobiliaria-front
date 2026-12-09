import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';
import { environment } from '../../../../environments/environment';

import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  let http: HttpTestingController;

  const property = (id: number) => ({
    id: String(id),
    title: `Casa ${id}`,
    slug: `casa-${id}`,
    price: '1000.00',
    currency: 'USD',
    address: 'Calle 1',
    featured: true,
    images: [],
  });

  const respond = async (body: unknown[]) => {
    http.expectOne(`${environment.apiUrl}/properties?featured=true`).flush(body);
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  it('muestra hasta 6 destacadas', async () => {
    await respond([1, 2, 3, 4, 5, 6, 7].map(property));
    expect(fixture.nativeElement.querySelectorAll('app-property-card').length).toBe(6);
  });

  it('avisa cuando no hay destacadas', async () => {
    await respond([]);
    expect(fixture.nativeElement.querySelector('.featured__status').textContent).toContain(
      'no hay destacadas',
    );
  });

  it('busca con los filtros elegidos', async () => {
    await respond([]);
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    component.operation = 'venta';
    component.type = 'casa';
    component.city = ' Palermo ';
    fixture.nativeElement.querySelector('button[type="submit"]').click();

    expect(navigate).toHaveBeenCalledWith(['/', 'comprar'], {
      queryParams: { type: 'casa', city: 'Palermo' },
    });
  });
});
