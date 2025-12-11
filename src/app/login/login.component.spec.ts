import { HttpClientModule } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import {​​​​​​ HttpClientTestingModule }​​​​​​ from '@angular/common/http/testing';
import { LoginComponent } from './login.component';
import { ToastrModule, ToastrService} from 'ngx-toastr';
import { MatSnackBarModule } from '@angular/material/snack-bar';


describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports:[HttpClientModule,HttpClientTestingModule,ToastrModule.forRoot(),MatSnackBarModule],
      providers:[AuthService],
      declarations: [ LoginComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('Valid Password', () => {
    let password = component.f.controls['password']
    password.setValue('password')
    expect(password.value).toEqual('password');
  });
  it('Invalid Password', () => {
    let password = component.f.controls['password']
    expect(password.valid).toBeFalse();
    expect(password.errors).toBeTruthy();
  });
  it('Valid Username', () => {
    let username = component.f.controls['username']
    username.setValue('username')
    expect(username.value).toEqual('username');
  });
  it('Invalid Username', () => {
    let username = component.f.controls['username']
    expect(username.valid).toBeFalse();
    expect(username.errors).toBeTruthy();
  });
});
