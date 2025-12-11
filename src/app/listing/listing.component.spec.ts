import { HttpClientModule } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomerService } from '../service/customer.service';
import { NgxPaginationModule } from 'ngx-pagination';
import { ListingComponent } from './listing.component';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
describe('ListingComponent', () => {
  let component: ListingComponent;
  let fixture: ComponentFixture<ListingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports:[HttpClientModule,HttpClientTestingModule,NgxPaginationModule,Ng2SearchPipeModule],
      providers:[CustomerService],
      declarations: [ ListingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
