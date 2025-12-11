import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl,FormGroup,Validators } from '@angular/forms';
import {Location} from '@angular/common'; 
import { ClaimService } from './claim.service';
import { ActivatedRoute } from '@angular/router';
import {MatSnackBar} from '@angular/material/snack-bar';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-claim',
  templateUrl: './claim.component.html',
  styleUrls: ['./claim.component.css']
})
export class ClaimComponent implements OnInit {
  
  editdata:any;
  memuserid:any;
  id:any;
  memname:any;
  claimname:any;
  expense:number;
  claiming:number;
  isUserValid:boolean=false;
  constructor(private location: Location,private service:ClaimService,private route:ActivatedRoute,private _snackBar: MatSnackBar,private toastr: ToastrService) { }

  ngOnInit(): void {
    this.memuserid=this.route.snapshot.params['userId']
    this.memname=this.route.snapshot.params['memberName']
    
    this.setForm();
  }
  
  setForm():void{
    this.claim.get("memberUserId")?.setValue(this.memuserid);
    this.claim.get("memberName")?.setValue(this.memname);
    
    this.claimname=this.memname;
  }
  claim=new FormGroup({
    
    claimId:new FormControl({value:"",disabled:true}),
    memberName:new FormControl(""),
    memberUserId:new FormControl(""),
    claimType:new FormControl("",Validators.required),
    treatmentName:new FormControl("",Validators.required),
    totalExpenses:new FormControl("",[Validators.required,Validators.pattern("^[0-9]*$")]),
    claimingAmt:new FormControl("",[Validators.required,Validators.pattern("^[0-9]*$"),Validators.min(1),
      (control:AbstractControl)=>Validators.max(this.expense)(control)]),
    claimedAmt:new FormControl("",[Validators.required,Validators.pattern("^[0-9]*$"),Validators.min(1),
    (control:AbstractControl)=>Validators.max(this.claiming)(control)]),
    createddatetime:new FormControl({ value: "", disabled: true }),
    isActive:new FormControl({ value: "", disabled: true })
  });
  
  
  clear(){
    this.claim=new FormGroup({
      
      claimId:new FormControl(''),
      memberName:new FormControl(''),
      memberUserId:new FormControl(''),
      claimType:new FormControl(''),
      treatmentName:new FormControl(''),
      totalExpenses:new FormControl(''),
      claimingAmt:new FormControl(''),
      claimedAmt:new FormControl(''),
      createddatetime:new FormControl(''),
      isActive:new FormControl('')
    });
  }
  totalExpense(t:any){
    console.log(t.target.value);
    this.expense=t.target.value;
  }
  totalClaim(t:any){
    this.claiming=t.target.value;
  }
  snaksuccess(){
    this._snackBar.open("Claimed Successfully","close",{duration:6000,panelClass:['green-snackbar','claim-snackbar'],});
  }
  snackfailure(){
    this._snackBar.open("Claim Unsuccessfull..sorry","Try again",{duration:10000,panelClass:['red-snackbar','claim-snackbar'],});
  }
  showsuccess(){
    this.toastr.success('Claimed successfully','Congrats',{timeOut:2000});
  }
  showfailure(){
    this.toastr.error('Claim Unsuccessfull ..sorry','Try again!',{timeOut:10000});
  } 
  
  onsubmit(){
    if(this.claim.invalid)
    {
      
      alert("please fill required fields..");
    }
    else
    {
      this.service
      .User([this.claim.value.claimId as any,this.claim.value.memberName as any,this.claim.value.memberUserId as any,this.claim.value.claimType as any,
      this.claim.value.treatmentName as any,this.claim.value.totalExpenses as any,this.claim.value.claimingAmt as any,
    this.claim.value.claimedAmt as any,this.claim.value.createddatetime as any,this.claim.value.isActive as any])
      .subscribe(res => {
        
        if(res == "not register")
        {
          this.isUserValid=false;
          this.showfailure();
        }
        else
        {
          this.isUserValid=true;
          this.showsuccess();
         
        }
      });
    }
  }
 
  back(){
     this.location.back();
  }
  
  get claimId():FormControl{
    return this.claim.get('claimId') as FormControl;
  }
  get memberName():FormControl{
    return this.claim.get('memberName') as FormControl;
  }
  get memberUserId():FormControl{
    return this.claim.get('memberUserId') as FormControl;
  }
  get claimType():FormControl{
    return this.claim.get('claimType') as FormControl;
  }
  get treatmentName():FormControl{
    return this.claim.get('treatmentName') as FormControl;
  }
  get totalExpenses():FormControl{
    return this.claim.get('totalExpenses') as FormControl;
  }
  get claimingAmt():FormControl{
    return this.claim.get('claimingAmt') as FormControl;
  }
  get claimedAmt():FormControl{
    return this.claim.get('claimedAmt') as FormControl;
  }
  get createddatetime():FormControl{
    return this.claim.get('createddatetime') as FormControl;
  }

}
