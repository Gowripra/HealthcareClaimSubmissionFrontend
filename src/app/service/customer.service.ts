import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http'
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  constructor(private http:HttpClient) {

   }

   LoadCustomer(){
     return this.http.get(`${environment.api_url_member}`);
  }
   SaveCustomer(Info:Array<any>){
    return this.http.post(
      `${environment.api_url_member}` + '/register',
      {
        memberId:Info[0],
        memberName:Info[1],
        mobile:Info[2],
        emailId:Info[3],
        memberaddress:Info[4],
        age:Info[5],
        sex:Info[6],
        maritalStatus:Info[7],
        userId:Info[8],
        memberPassword:Info[9],
        registerDate:Info[10]

      },
      {
        responseType:'text',
      }
    );
  }
   LoadCustomerbycode(memberId:number){
    return this.http.get(`${environment.api_url_member}`+'/'+memberId);
  }
   RemoveCustomer(memberId:number){
    return this.http.delete(`${environment.api_url_member}`+'?id='+memberId);
  }
  EditCustomer(c:any){
    return this.http.put(`${environment.api_url_member}/update`,c);
  }

  
 

}