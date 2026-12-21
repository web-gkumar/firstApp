import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfileProductsPage } from './profile-products.page';

describe('ProfileProductsPage', () => {
  let component: ProfileProductsPage;
  let fixture: ComponentFixture<ProfileProductsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProfileProductsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
