import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface Dot {
  cx: number;
  cy: number;
  r: number;
  color: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {
  loginForm: FormGroup;
  dots: Dot[] = [];
  step: 'email' | 'password' = 'email';

  // Branding de tu empresa
  brandHeaderTitle = 'iCloud';
  accountName = 'Apple';
  copyrightText = 'Copyright © 2026 Apple Inc. Todos los derechos reservados.';

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      emailOrPhone: ['', [Validators.required]],
      password: ['', [Validators.required]],
      keepSignedIn: [true]
    });
  }

  ngOnInit(): void {
    this.generateConcentricDots();
  }

  private generateConcentricDots(): void {
    const rings = [
      { count: 16, radius: 34, dotSize: 2.3 },
      { count: 20, radius: 42, dotSize: 2.5 },
      { count: 24, radius: 50, dotSize: 2.7 },
      { count: 28, radius: 58, dotSize: 2.9 }
    ];

    const center = 70;

    rings.forEach((ring, ringIdx) => {
      for (let i = 0; i < ring.count; i++) {
        const angle = (i / ring.count) * Math.PI * 2 - Math.PI / 2 + (ringIdx * 0.08);
        const cx = Number((center + ring.radius * Math.cos(angle)).toFixed(2));
        const cy = Number((center + ring.radius * Math.sin(angle)).toFixed(2));

        const progress = i / ring.count;
        const color = this.getInterpolatedColor(progress);

        this.dots.push({ cx, cy, r: ring.dotSize, color });
      }
    });
  }

  private getInterpolatedColor(t: number): string {
    const stops = [
      [230, 178, 150],
      [84, 199, 252],
      [184, 92, 245],
      [255, 118, 118],
      [230, 178, 150]
    ];

    const scaled = t * (stops.length - 1);
    const idx = Math.floor(scaled);
    const frac = scaled - idx;

    const c1 = stops[idx];
    const c2 = stops[idx + 1];

    const r = Math.round(c1[0] + (c2[0] - c1[0]) * frac);
    const g = Math.round(c1[1] + (c2[1] - c1[1]) * frac);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * frac);

    return `rgb(${r}, ${g}, ${b})`;
  }

  get isEmailValid(): boolean {
    const control = this.loginForm.get('emailOrPhone');
    return !!control && control.valid && control.value.trim().length > 0;
  }

  goToPasswordStep(): void {
    if (this.isEmailValid) {
      this.step = 'password';
    }
  }

  backToEmailStep(): void {
    this.step = 'email';
    this.loginForm.get('password')?.reset('');
  }

  onSubmit(): void {
    if (this.step === 'email') {
      this.goToPasswordStep();
      return;
    }

    if (this.loginForm.valid) {
      console.log('Credenciales enviadas al backend GPS:', this.loginForm.value);
      // Aquí llamas a tu servicio de autenticación (POST /api/auth/login)
    }
  }
}