import { Component, OnInit, ViewChild, ChangeDetectorRef } from '@angular/core';
import { OverlayEventDetail } from '@ionic/core';
import { HeaderPage } from '../components/header/header.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { IonItem, IonAvatar, IonContent, IonMenu, IonIcon, IonButton, IonInput, IonLabel, IonList, IonTitle, IonTextarea, IonButtons, IonToolbar, IonHeader, IonModal, IonSelect, IonSelectOption, } from '@ionic/angular';
import { SocialLogin } from '@capgo/capacitor-social-login';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { arrowBackOutline, cameraOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { Auth } from '../shared/services/auth';
import { Crud } from '../shared/services/crud';

@Component({
  selector: 'app-tab5',
  templateUrl: './tab5.page.html',
  styleUrls: ['./tab5.page.scss'],
  imports: [ IonItem, IonButtons, IonToolbar, IonHeader, IonModal, IonAvatar, HeaderPage, SidenavPage, IonContent, IonMenu, IonIcon, IonButton, IonInput, IonLabel, IonList, IonTitle, IonTextarea, IonSelect, IonSelectOption, ReactiveFormsModule,],
})
export class Tab5Page implements OnInit {
  @ViewChild('profileModal') profileModal!: IonModal;
  @ViewChild('productModal') productModal!: IonModal;

  
  
  tokenId: any = '';
  userData: any;
  profileForm!: FormGroup;
  createProduct!: FormGroup;
  isUpdating = false;
  isSubmitting = false;
  productId: string | null = null;
  isEditMode = false;
  selectedFile: File | null = null;
  imagePreview: string | null = null;



  constructor(
    private authService: Auth,
    private crudService : Crud,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder,
  ) {
    addIcons({ cameraOutline, arrowBackOutline });
    this.profileForm = this.fb.group({
      mobile: ['', [Validators.pattern(/^[0-9]{10}$/)]],
      country: ['India'],
      address: [''],
      village: [''],
      district: [''],
      state: [''],
      pincode: ['', [Validators.pattern(/^[0-9]{6}$/)]],
      role: ['buyer', Validators.required],
    });

    // Product Reactive Form
    this.createProduct = this.fb.group({
      productName: ['', Validators.required],
      price: [''],
      location: [''],
      quantity: [''],
      purpose: ['buy'],
      deliveryDate: [''],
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


 // ---------------- PRODUCT IMAGE ----------------
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      if (this.imagePreview?.startsWith('blob:')) {
        URL.revokeObjectURL(this.imagePreview);
      }
      this.imagePreview = URL.createObjectURL(this.selectedFile);
    }
  }


  // ---------------- CREATE PRODUCT ----------------
  addProduct() {
    this.isEditMode = false;
    this.productId = null;
    this.createProduct.reset({productName: '', price: '', location: '', quantity: '', purpose: 'buy', deliveryDate: ''});
    this.selectedFile = null;
    this.imagePreview = null;
    this.productModal.present();
  }


  // ---------------- EDIT PRODUCT ----------------

  editProduct(product: any) {
    this.isEditMode = true;
    this.productId = product._id;
    this.createProduct.patchValue({
      productName: product.productName,
      price: product.price,
      location: product.location,
      quantity: product.quantity,
      purpose: product.purpose,
      deliveryDate: product.deliveryDate ? product.deliveryDate.substring(0, 10) : ''
    });
    this.selectedFile = null;
    this.imagePreview = product.productImage || null;
    this.productModal.present();
  }


  // ---------------- SUBMIT PRODUCT ----------------
  submitProduct() {
    if (this.createProduct.invalid) {
      this.createProduct.markAllAsTouched();
      return;
    }

    // if (!this.isEditMode && !this.selectedFile) {
    //   alert('Please select product image');
    //   return;
    // }

    const formData = new FormData();
    const productData = this.createProduct.getRawValue();
    Object.entries(productData).forEach(([key, value]) => {
      formData.append(key, value !== null ? String(value) : '');
    });

    if (this.selectedFile) {
      formData.append('productImage', this.selectedFile);
    }

    this.isSubmitting = true;

    // Update existing product
    if (this.isEditMode && this.productId) {
      this.crudService.updateOrder( this.productId, formData).subscribe({
        next: (res: any) => {
          if (res.success) {
            alert('Product updated successfully');
            this.closeProductModal();
          }
          this.isSubmitting = false;
        },
        error: (err:any) => {
          console.error('Product Update Error:', err);
          this.isSubmitting = false;
        }
      });
    }

    // Create new product
    else {
      this.crudService.addOrder(formData).subscribe({
        next: (res: any) => {
          if (res.success) {
            alert('Product added successfully');
            this.closeProductModal();
          }
          this.isSubmitting = false;
        },

        error: (err:any) => {
          console.error('Product Create Error:', err);
          this.isSubmitting = false;
        }
      });
    }
  }


  // ---------------- CLOSE PRODUCT MODAL ----------------
  closeProductModal() {
    this.productModal.dismiss(null, 'confirm');
    this.resetProductForm();
  }

  resetProductForm() {
    this.createProduct.reset({productName: '', price: '', location: '', quantity: '', purpose: 'buy', deliveryDate: ''});
    this.productId = null;
    this.isEditMode = false;
    this.selectedFile = null;
    if (this.imagePreview?.startsWith('blob:')) {
      URL.revokeObjectURL(this.imagePreview);
    }
    this.imagePreview = null;
    this.isSubmitting = false;
  }


  // ---------------- MODAL CANCEL / CONFIRM ----------------

  cancel(modal: IonModal) {
    if (modal === this.profileModal) {
      this.setProfileForm();
    }
    if (modal === this.productModal) {
      this.resetProductForm();
    }
    modal.dismiss(null, 'cancel');
  }


  confirm(modal: IonModal) {
    modal.dismiss(null, 'confirm');
  }


  onWillDismiss(event: CustomEvent<OverlayEventDetail>) {
    if (event.detail.role === 'confirm') {console.log('Modal confirmed');}
    if (event.detail.role === 'cancel') {console.log('Modal cancelled');}
  }


}
