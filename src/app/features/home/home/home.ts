import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PropertiesService } from '../../../core/services/properties';
import { Property } from '../../../core/models/property.model';
import { PropertyCard } from '../../../shared/property-card/property-card';

const MAX_FEATURED = 6;

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink, PropertyCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private readonly router = inject(Router);
  private readonly propertiesService = inject(PropertiesService);

  featured = signal<Property[]>([]);
  loading = signal(true);
  error = signal(false);

  operation: 'alquiler' | 'venta' = 'alquiler';
  type = '';
  city = '';

  ngOnInit(): void {
    this.propertiesService.findAll({ featured: true }).subscribe({
      next: (properties) => {
        this.featured.set(properties.slice(0, MAX_FEATURED));
        this.loading.set(false);
      },
      error: (err: unknown) => {
        console.error(err);
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  search(): void {
    this.router.navigate(['/', this.operation === 'alquiler' ? 'alquilar' : 'comprar'], {
      queryParams: {
        type: this.type || null,
        city: this.city.trim() || null,
      },
    });
  }
}
