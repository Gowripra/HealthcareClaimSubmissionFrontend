import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";

@Injectable({
    providedIn:'root',
})
export class AuthService{
    constructor(private http: HttpClient){}

    

    loginUser(loginInfo: Array<string>){
        return this.http.post(
            `${environment.api_url_member}` + '/LoginUser',
            {
                username:loginInfo[0],
                password:loginInfo[1],
            },
            {
                responseType:'text',
            }
        );
    }
}