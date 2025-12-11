import { HttpClientModule } from '@angular/common/http';
import { HttpClientTestingModule,HttpTestingController } from '@angular/common/http/testing';
import { fakeAsync, TestBed } from '@angular/core/testing';

import { CustomerService } from './customer.service';

describe('CustomerService', () => {
  let service: CustomerService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, HttpClientModule],
      providers: [CustomerService]
    });
    service = TestBed.inject(CustomerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('loadcustomer',() => {
    service.LoadCustomer().subscribe(value=>{
      expect(value).toBe(`https://localhost:7219/api/Members`);
      
    });
  });

  it('loadcustomerbycode',()=>{
    service.LoadCustomerbycode(4).subscribe(value=>{
      expect(value).toBe(`https://localhost:7219/api/Members/4`);
      
    });
  });
  it('removecustomer',()=>{
    service.RemoveCustomer(21).subscribe(value=>{
      expect(value).toBe('https://localhost:7219/api/Members?id=21');
      
    });
  });
  it('updatecustomer',()=>{
    service.EditCustomer(20).subscribe(value=>{
      expect(value).toBe('https://localhost:7219/api/Members/update');
      
    });
  });
  /*it('load',fakeAsync(()=>{
    let service=fixture.debugElement.injector.get(CustomerService);
    const
  }
  ))*/
});


