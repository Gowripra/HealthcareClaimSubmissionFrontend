import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ClaimService {

  constructor(private http:HttpClient) { }

  
  User(Info:Array<any>){
    return this.http.post(
       `${environment.api_url_claim}`+ '/Claimregister',
      {
        
        memberid:Info[0],
        memberName:Info[1],
        memberUserId:Info[2],
        claimType:Info[3],
        treatmentName:Info[4],
        totalExpenses:Info[5],
        claimingAmt:Info[6],
        claimedAmt:Info[7],
        createddatetime:Info[8],
        isActive:Info[9]
      },
      {
        responseType:'text',
      }
    );
  }
 
}
