import { Component} from '@angular/core';
import { CustomerService} from '../service/customer.service';
import { Location } from '@angular/common';
@Component({
  selector: 'app-listing',
  templateUrl: './listing.component.html',
  styleUrls: ['./listing.component.css']
})
export class ListingComponent{

  constructor(private service:CustomerService,private location:Location) { 
    this.LoadCustomer();
  }
customerdata:any;
  
  
  p=0;
  searchText:any;
  datasource:any;
  userdetails:any;
  tablesize:any=[5,10,15,20];
  LoadCustomer(){
    this.service.LoadCustomer().subscribe(data=>{
      this.customerdata=data;
      
    });
  }

  Delete(memberId:number){
    if(confirm("Do you want to remove?")){
      this.service.RemoveCustomer(memberId).subscribe(data=>{
        this.LoadCustomer();
      });
    } 
  }
  back(){
    location.href='/login';
  }
  
 
  

}
