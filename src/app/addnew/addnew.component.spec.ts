import { HttpClientModule } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToastrModule } from 'ngx-toastr';
import { CustomerService } from '../service/customer.service';

import { AddnewComponent } from './addnew.component';

describe('AddnewComponent', () => {
  let component: AddnewComponent;
  let fixture: ComponentFixture<AddnewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports:[HttpClientModule,HttpClientTestingModule,ToastrModule.forRoot()],
      providers:[CustomerService],
      declarations: [ AddnewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddnewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('Valid Membername', () => {
    let membername = component.register.controls['memberName']
    membername.setValue('membername')
    expect(membername.value).toEqual('membername');
  });
  it('Invalid Membername', () => {
    let membername = component.register.controls['memberName']
    expect(membername.valid).toBeFalse();
    expect(membername.errors).toBeTruthy();
  });
  it('Valid Mobile', () => {
    let mobile = component.register.controls['mobile']
    mobile.setValue('mobile')
    expect(mobile.value).toEqual('mobile');
  });
  it('Invalid Mobile', () => {
    let mobile = component.register.controls['mobile']
    expect(mobile.valid).toBeFalse();
    expect(mobile.errors).toBeTruthy();
  });
  it('Valid Emailid', () => {
    let email = component.register.controls['emailId']
    email.setValue('emailId')
    expect(email.value).toEqual('emailId');
  });
  it('Invalid Emailid', () => {
    let email = component.register.controls['emailId']
    expect(email.valid).toBeFalse();
    expect(email.errors).toBeTruthy();
  });
  it('Valid Address', () => {
    let address = component.register.controls['memberaddress']
    address.setValue('memberaddress')
    expect(address.value).toEqual('memberaddress');
  });
  it('Invalid Address', () => {
    let address = component.register.controls['memberaddress']
    expect(address.valid).toBeFalse();
    expect(address.errors).toBeTruthy();
  });
  it('Valid Age', () => {
    let age = component.register.controls['age']
    age.setValue('age')
    expect(age.value).toEqual('age');
  });
  it('Invalid Age', () => {
    let age = component.register.controls['age']
    expect(age.valid).toBeFalse();
    expect(age.errors).toBeTruthy();
  });
  it('Valid Sex', () => {
    let sex = component.register.controls['sex']
    sex.setValue('sex')
    expect(sex.value).toEqual('sex');
  });
  it('Invalid sex', () => {
    let sex = component.register.controls['sex']
    expect(sex.valid).toBeFalse();
    expect(sex.errors).toBeTruthy();
  });
  it('Valid maritalStatus', () => {
    let status = component.register.controls['maritalStatus']
    status.setValue('mstatus')
    expect(status.value).toEqual('mstatus');
  });
  it('Invalid maritalStatus', () => {
    let status = component.register.controls['maritalStatus']
    expect(status.valid).toBeFalse();
    expect(status.errors).toBeTruthy();
  });
  it('Valid UserId', () => {
    let id = component.register.controls['userId']
    id.setValue('userid')
    expect(id.value).toEqual('userid');
  });
  it('Invalid UserId', () => {
    let id = component.register.controls['userId']
    expect(id.valid).toBeFalse();
    expect(id.errors).toBeTruthy();
  });
  it('Valid Password', () => {
    let pass = component.register.controls['memberPassword']
    pass.setValue('password')
    expect(pass.value).toEqual('password');
  });
  it('Invalid Password', () => {
    let pass = component.register.controls['memberPassword']
    expect(pass.valid).toBeFalse();
    expect(pass.errors).toBeTruthy();
  });
  
});
