import { Component} from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms'
import { CustomerService } from '../service/customer.service'
import { Location } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-addnew',
  templateUrl: './addnew.component.html',
  styleUrls: ['./addnew.component.css']
})
export class AddnewComponent{

  messageclass = ''
  message = ''
  customerid: any;
  editdata: any;
  responsedata: any;
  showform:boolean=true;
  loaddata:any;
  saveresp:any;
  isvalid:boolean=false;

  constructor(private service: CustomerService,private location:Location,private toastr: ToastrService) {
    
  }

  register = new FormGroup({
    
    memberId: new FormControl({value:"",disabled:true}),
    memberName:new FormControl("",Validators.required),
    mobile: new FormControl("", [Validators.required,Validators.pattern("^[0-9]*$"),Validators.maxLength(10)]),
    emailId: new FormControl("", [Validators.required,Validators.email]),
    memberaddress: new FormControl("", Validators.required),
    age: new FormControl("", Validators.required),
    sex: new FormControl("", Validators.required),
    maritalStatus: new FormControl("", Validators.required),
    userId: new FormControl("", Validators.required),
    memberPassword: new FormControl("", [Validators.required,Validators.minLength(8),Validators.maxLength(15),Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/)]),
    registerDate:new FormControl({ value: "", disabled: true })
  });
  showsuccess(){
    this.toastr.success('User added successfully','ADDED',{timeOut:2000});
  }
  showfailure(){
    this.toastr.error('user not added','Try again',{timeOut:10000});
  }

  SaveCustomer() {
    if(this.register.valid){
      
        console.log(this.register.value);
        this.service.SaveCustomer([this.register.value.memberId as any,this.register.value.memberName as any,this.register.value.mobile as any,
          this.register.value.emailId as any,this.register.value.memberaddress as any,this.register.value.age as any,this.register.value.sex as any,
          this.register.value.maritalStatus as any,this.register.value.userId as any,this.register.value.memberPassword as any,this.register.value.registerDate as any])
          .subscribe(result=>{
          if(result == "user added"){
            this.isvalid=false;
            this.showsuccess();
          }
          else{
            this.isvalid=true;
            this.showfailure();
          }
        });
      
      
    }else{
      this.message="please enter valid data";
      this.messageclass="error";
    }
  }  
    
  clearCustomer() {
    this.register = new FormGroup({
    
      memberId:new FormControl(''),
      memberName: new FormControl(''),
      mobile: new FormControl(''),
      emailId: new FormControl(''),
      memberaddress: new FormControl(''),
      age: new FormControl(''),
      sex: new FormControl(''),
      maritalStatus: new FormControl(''),
      userId: new FormControl(''),
      memberPassword: new FormControl(''),
      registerDate:new FormControl('')
    });
  }
  loadCustomer(){
    this.service.LoadCustomer().subscribe(result=>{
      this.loaddata=result;
      console.log(this.loaddata);
    });
  }
  
  back(){
    location.href='/customer';
  }
 
  setForm(){
    this.register.get("memberId")?.setValue(this.editdata.memberId);
    this.register.get("memberName")?.setValue(this.editdata.memberName);
    this.register.get("mobile")?.setValue(this.editdata.mobile);
    this.register.get("emailId")?.setValue(this.editdata.emailId);
    this.register.get("memberaddress")?.setValue(this.editdata.memberaddress);
    this.register.get("age")?.setValue(this.editdata.age);
    this.register.get("sex")?.setValue(this.editdata.sex);
    this.register.get("maritalStatus")?.setValue(this.editdata.maritalStatus);
    this.register.get("userId")?.setValue(this.editdata.userId);
    this.register.get("memberPassword")?.setValue(this.editdata.memberPassword);
    this.registerDate.get("registerDate")?.setValue(this.editdata.registerDate);
  }
  cancel(){
    
    this.showform=false;
  }
  get memberId():FormControl{
    return this.register.get('memberId') as FormControl;
  }
  get memberName():FormControl{
    return this.register.get('memberName') as FormControl;
  }
  get mobile():FormControl{
    return this.register.get('mobile') as FormControl;
  }
  get emailId():FormControl{
    return this.register.get('emailId') as FormControl;
  }
  get memberaddress():FormControl{
    return this.register.get('memberaddress') as FormControl;
  }
  get age():FormControl{
    return this.register.get('age') as FormControl;
  }
  get sex():FormControl{
    return this.register.get('sex') as FormControl;
  }
  get maritalStatus():FormControl{
    return this.register.get('maritalStatus') as FormControl;
  }
  get userId():FormControl{
    return this.register.get('userId') as FormControl;
  }
  get memberPassword():FormControl{
    return this.register.get('memberPassword') as FormControl;
  }
  get registerDate():FormControl{
    return this.register.get('registerDate') as FormControl;
  }

}
