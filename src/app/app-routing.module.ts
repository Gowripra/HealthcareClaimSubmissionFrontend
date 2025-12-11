import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddnewComponent } from './addnew/addnew.component';
import { ClaimComponent } from './claim/claim.component';
import { CustomerComponent } from './customer/customer.component';
import { EditComponent } from './edit/edit.component';
import { ListingComponent } from './listing/listing.component';
import { LoginComponent } from './login/login.component';
const routes: Routes = [
  {path:"login",component:LoginComponent},
  {path:"customer",component:CustomerComponent,
    children:[{ path:"",component:ListingComponent,
              },
              {path:"create",component:AddnewComponent},
              {path:"Edit/:memberId",component:EditComponent},
              {path:"claim/:userId/:memberName",component:ClaimComponent}
              ]
  }
  
 
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
