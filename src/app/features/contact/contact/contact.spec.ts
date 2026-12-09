import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../../../environments/environment';

import { Contact } from './contact';

describe('Contact', () => {
  let component: Contact;
  let fixture: ComponentFixture<Contact>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    await fixture.whenStable();
  });

  afterEach(() => http.verify());

  // Completa solo los campos que el usuario ve en pantalla
  const fill = (name: string, value: string) => {
    const el = fixture.nativeElement.querySelector(`[formControlName="${name}"]`);
    el.value = value;
    el.dispatchEvent(new Event('input'));
  };
  const submit = () => fixture.nativeElement.querySelector('button[type="submit"]').click();

  it('envía la consulta al completar los campos visibles', async () => {
    fill('firstName', 'Ana');
    fill('email', 'ana@example.com');
    fill('message', 'Hola');
    submit();

    const req = http.expectOne({ method: 'POST', url: `${environment.apiUrl}/leads` });
    expect(req.request.body).toEqual({
      firstName: 'Ana',
      email: 'ana@example.com',
      phone: undefined,
      message: 'Hola',
    });
    req.flush({});
    await fixture.whenStable();

    expect(component.sent()).toBe(true);
    expect(fixture.nativeElement.querySelector('.contact__success')).toBeTruthy();
  });

  it('no envía si faltan datos y muestra los errores', async () => {
    submit();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelectorAll('.form-error').length).toBe(3);
  });
});
