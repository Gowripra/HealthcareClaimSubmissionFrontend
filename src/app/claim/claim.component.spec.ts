import { HttpClientModule } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { ToastrModule } from 'ngx-toastr';
import { RouterTestingModule } from "@angular/router/testing";
import { ClaimComponent } from './claim.component';
import { ClaimService } from './claim.service';

describe('ClaimComponent', () => {
  let component: ClaimComponent;
  let fixture: ComponentFixture<ClaimComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports:[HttpClientModule,HttpClientTestingModule,ToastrModule.forRoot(),MatSnackBarModule,RouterTestingModule],
      providers:[ClaimService],
      declarations: [ ClaimComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClaimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('Valid Claimtype', () => {
    let claimtype = component.claim.controls['claimType']
    claimtype.setValue('claimtype')
    expect(claimtype.value).toEqual('claimtype');
  });
  it('Invalid Claimtype', () => {
    let claimtype = component.claim.controls['claimType']
    expect(claimtype.valid).toBeFalse();
    expect(claimtype.errors).toBeTruthy();
  });
  it('Valid Treatmentname', () => {
    let treatmentName = component.claim.controls['treatmentName']
    treatmentName.setValue('treatmentname')
    expect(treatmentName.value).toEqual('treatmentname');
  });
  it('Invalid Treatmentname', () => {
    let treatmentName = component.claim.controls['treatmentName']
    expect(treatmentName.valid).toBeFalse();
    expect(treatmentName.errors).toBeTruthy();
  });
 
});
