import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HometotalcardPage } from './hometotalcard.page';

describe('HometotalcardPage', () => {
  let component: HometotalcardPage;
  let fixture: ComponentFixture<HometotalcardPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HometotalcardPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
