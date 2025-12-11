import { Component} from '@angular/core';
import { FormGroup,FormControl,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { PasswordValidators } from './pwd.validators';
import { UsernameValidators } from './username.validators';
import { Location } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import {MatSnackBar} from '@angular/material/snack-bar';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent{

  constructor(private loginAuth:AuthService,private router:Router,private location:Location,private toastr: ToastrService,private _snackBar: MatSnackBar) { }
  
  f=new FormGroup({
    username:new FormControl('',[Validators.required,Validators.minLength(6),UsernameValidators.cannotContainSpace]),
    password:new FormControl('',[Validators.required,Validators.minLength(8),Validators.maxLength(15),PasswordValidators.cannotContainSpaces,Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/)])
  });
  isUserValid:boolean=false;
  snaksuccess(){
   this._snackBar.open("Login Success","Success",{duration:2000});
  }
  showsuccess(){
    this.toastr.success('Login Success','success',{timeOut:1000});
  }
  showfailure(){
    this.toastr.error('Invalid credentials','Try again',{timeOut:10000});
  } 
 login()
  {
    if(this.f.invalid)
    {
      this.f.setErrors({
        invalidLogin:true
      })
    }
    else
    {
      this.loginAuth
        .loginUser([this.f.value.username as string,this.f.value.password as string])
        .subscribe(res => {
          if(res == "User not available")
          {
            this.isUserValid=false;
            this.showfailure();
            
          }
          else
          {
            this.isUserValid=true;
           
            this.router.navigate(['customer']);
            
          }
          
        });
    }
  }
  clear(){
    this.f=new FormGroup({
         username:new FormControl(''),
         password:new FormControl('')
    });
  }
  cancel(){
    this.clear();
  }

  get user():FormControl{
    return this.f.get('username') as FormControl;
  }
  get pass():FormControl{
    return this.f.get('password') as FormControl;
  }
}
