import { Component, OnInit } from '@angular/core';
import { FormControl,FormGroup,Validators } from '@angular/forms';
import { CustomerService } from '../service/customer.service';
import { ActivatedRoute } from '@angular/router';

import { Location } from '@angular/common';
@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})
export class EditComponent implements OnInit {

  constructor(private service: CustomerService, private route: ActivatedRoute,private location:Location) { }
  showform:boolean=true;
  editdata:any;
  cusid:any;
  ngOnInit(): void {
    this.cusid=this.route.snapshot.params['memberId'];
    console.log(this.cusid);
    if(confirm("Do you want to update data?")){
      if(this.cusid !=null){
        this.UpdateCustomer(this.cusid);
      }
    }
  }
  register1 = new FormGroup({
    
    memberId: new FormControl( ""),
    memberName:new FormControl("",Validators.required),
    mobile: new FormControl("", Validators.required),
    emailId: new FormControl("", [Validators.required,Validators.email]),
    memberaddress: new FormControl("", Validators.required),
    age: new FormControl("", Validators.required),
    sex: new FormControl("", Validators.required),
    maritalStatus: new FormControl("", Validators.required),
    userId: new FormControl("", Validators.required),
  });
  onSubmit(){
    var result=this.register1.value;
    console.log(result);
    if(confirm("Data updated successfully")){
      this.service.EditCustomer(result).subscribe((res)=>{
        console.log(res);
      });
    }
    
  }
  back(){
    this.location.back();
  }
  UpdateCustomer(memberId: number) {
    this.service.LoadCustomerbycode(memberId).subscribe(data => {
      this.editdata = data;
      
      if(this.editdata != null){
        this.register1.setValue({
            memberId:this.editdata.memberId,
            memberName:this.editdata.memberName,
            mobile:this.editdata.mobile,
            emailId:this.editdata.emailId,
            memberaddress:this.editdata.memberaddress,
            age:this.editdata.age,
            sex:this.editdata.sex,
            maritalStatus:this.editdata.maritalStatus,
            userId:this.editdata.userId,
        });
        
      }
      
      
      
    });


  }
  cancel(){
    this.showform=false;
  }
  get memberId():FormControl{
    return this.register1.get("memberId") as FormControl;
  }
  get memberName():FormControl{
    return this.register1.get("memberName") as FormControl;
  }
  get mobile():FormControl{
    return this.register1.get("mobile") as FormControl;
  }
  get emailId():FormControl{
    return this.register1.get("emailId") as FormControl;
  }
  get memberaddress():FormControl{
    return this.register1.get("memberaddress") as FormControl;
  }
  get age():FormControl{
    return this.register1.get("age") as FormControl;
  }
  get sex():FormControl{
    return this.register1.get("sex") as FormControl;
  }
  get maritalStatus():FormControl{
    return this.register1.get("maritalStatus") as FormControl;
  }
  get userId():FormControl{
    return this.register1.get("userId") as FormControl;
  }
  


}
