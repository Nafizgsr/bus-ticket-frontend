import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Logo } from '../../../shared/components/logo/logo';
import { HeroLogo } from '../../../shared/components/hero-logo/hero-logo';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { InputOtpModule } from 'primeng/inputotp';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../../../services/auth/auth-service';
import { Toast } from '../../../services/Toast/toast';

type AuthView = 'login' | 'register' | 'forgot' | 'reset-pass' | 'varify-code';

@Component({
  imports: [InputTextModule, ButtonModule, Logo, HeroLogo,FormsModule,ReactiveFormsModule,SelectModule,InputOtpModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login implements OnInit{
  genders:any = ['male','female','other'];
  loginForm !:FormGroup;
  loginLoading = signal(false);
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);
  private toast = inject(Toast);
  view = signal<AuthView>((this.route.snapshot.queryParamMap.get('view') as AuthView) ?? 'login');

  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        const v = params.get('view') as AuthView | null;
        this.view.set(v ?? 'login');
      });
    this.loginForm = this.fb.group({
      emailOrPhone: ['', [Validators.required, Validators.pattern(/^([^\s@]+@[^\s@]+\.[^\s@]+|01[3-9]\d{8})$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    })
  }

  setView(v: AuthView) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { view: v },
      queryParamsHandling: 'merge'
    });
  }

  onLogin(){
    if(this.loginForm.valid){
      this.loginLoading.set(true);
      this.auth.login(this.loginForm.value).subscribe({
        next:(res:any)=>{
          this.toast.handleResponse(res);
          this.auth.setSession(res.data);
          this.router.navigate(['/main']);
          this.loginLoading.set(false);
        },error:(err:any)=>{
          console.log(err);
          this.toast.handleError(err);
          this.loginLoading.set(false);
        }
      })
    }else{
      this.loginForm.markAllAsTouched();
    }
  }
}
