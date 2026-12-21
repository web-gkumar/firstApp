import { Component, OnInit, ViewChild, ChangeDetectorRef } from '@angular/core';
import { OverlayEventDetail } from '@ionic/core';
import { HeaderPage } from '../components/header/header.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { ProfileProductsPage } from '../components/profile-products/profile-products.page'
import { IonItem, IonAvatar, IonContent, IonMenu, IonIcon, IonButton, IonInput, IonLabel, IonList, IonTitle, IonTextarea, IonButtons, IonToolbar, IonHeader, IonModal } from '@ionic/angular';
import { SocialLogin } from '@capgo/capacitor-social-login';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { arrowBackOutline, cameraOutline, logoGoogle, createOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { Auth } from '../shared/services/auth';
import { Crud } from '../shared/services/crud';

@Component({
  selector: 'app-tab5',
  templateUrl: './tab5.page.html',
  styleUrls: ['./tab5.page.scss'],
  imports: [ IonItem, IonButtons, IonToolbar, IonHeader, IonModal, IonAvatar, HeaderPage, SidenavPage, ProfileProductsPage, IonContent, IonMenu, IonIcon, IonButton, IonInput, IonLabel, IonList, IonTitle, IonTextarea, ReactiveFormsModule,],
})
export class Tab5Page implements OnInit {
  @ViewChild('profileModal') profileModal!: IonModal;


  
  
  tokenId: any = '';
  userData: any;
  profileForm!: FormGroup;
  isUpdating = false;
  isSubmitting = false;
 




  constructor(
    private authService: Auth,
    private crudService : Crud,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder,
  ) {
    addIcons({ cameraOutline, arrowBackOutline, logoGoogle, createOutline });
    this.profileForm = this.fb.group({
      mobile: ['', [Validators.pattern(/^[0-9]{10}$/)]],
      country: ['India'],
      address: [''],
      village: [''],
      district: [''],
      state: [''],
      pincode: ['', [Validators.pattern(/^[0-9]{6}$/)]]
    });

  }

  ngOnInit() {
    this.tokenId = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    this.userData = user ? JSON.parse(user) : null;
    this.setProfileForm();
  }


  
  async googleLogin() {
    try {
      const response = await SocialLogin.login({ provider: 'google', options: {} });
      const googleUser = response.result;
      if (!('idToken' in googleUser) || !googleUser.idToken) {
        throw new Error('Google sign-in did not return an ID token.');
      }
      const requestData = { idToken: googleUser.idToken };
      this.authService.googlelogin(requestData).subscribe({
        next: (res: any) => {
          if (res.success) {
            localStorage.setItem('token', res.token);
            localStorage.setItem('user', JSON.stringify(res.user));
            this.userData = res.user;
            this.tokenId = localStorage.getItem('token');
            this.cdr.detectChanges();
          }
        },
        error: (err) => {
          console.error('API Error:', err.error);
        },
      });
    } catch (error) {
      console.error('Google Login Error:', error);
    }
  }

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    console.error('Image Loading Failed:', img.src);
    console.error('Image Status:', img.naturalWidth, img.naturalHeight);
  }

  setProfileForm() {
    this.profileForm.patchValue({
      mobile: this.userData?.mobile || '',
      country: this.userData?.country || 'India',
      address: this.userData?.address || '',
      village: this.userData?.village || '',
      district: this.userData?.district || '',
      state: this.userData?.state || '',
      pincode: this.userData?.pincode || '',
      role: this.userData?.role || 'buyer',
    });
  }

  updateProfile() {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }
    this.isUpdating = true;
    const formData = this.profileForm.getRawValue();
    this.authService.updateProfile(formData).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.userData = res.user;
          localStorage.setItem('user', JSON.stringify(res.user));
          this.profileForm.patchValue(res.user);
          this.profileModal.dismiss(null, 'cancel');
        }
        this.isUpdating = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Profile Update Error:', err);
        this.isUpdating = false;
        this.cdr.detectChanges();
      },
    });
  }




  cancel(modal: IonModal) {
    if (modal === this.profileModal) {
      this.setProfileForm();
    }
    modal.dismiss(null, 'cancel');
  }


  onWillDismiss(event: CustomEvent<OverlayEventDetail>) {
    if (event.detail.role === 'cancel') {console.log('Modal cancelled');}
  }


}
