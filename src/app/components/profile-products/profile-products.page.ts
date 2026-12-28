import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { LoaderPage } from '../loader/loader.page';
import { CommonModule } from '@angular/common';
import { OverlayEventDetail } from '@ionic/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonModal, IonLabel, IonToolbar, IonHeader, IonThumbnail, IonItem, IonButtons, IonButton, IonList, IonIcon, IonTitle, IonSelect, IonSelectOption, IonInput, IonContent, IonItemOption, IonItemOptions, IonItemSliding } from '@ionic/angular';
import { Crud } from '../../shared/services/crud';
import { environment } from '../../../environments/environment';
import { addIcons } from 'ionicons';
import { arrowBackOutline, createOutline, trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-profile-products',
  templateUrl: './profile-products.page.html',
  styleUrls: ['./profile-products.page.scss'],
  imports: [LoaderPage, CommonModule, ReactiveFormsModule, IonModal, IonLabel, IonToolbar, IonHeader, IonThumbnail, IonItem, IonButtons, IonButton, IonList, IonIcon, IonTitle, IonSelect, IonSelectOption, IonInput, IonContent, IonItemOption, IonItemOptions, IonItemSliding],
})
export class ProfileProductsPage implements OnInit {
  @ViewChild('productModal') productModal!: IonModal;

  serverUrl = environment.baseUrl.replace('/api', '');

  AllProducts: any[] = [];
  categories: any[] = [];
  allMasterProducts: any[] = [];
  filteredMasterProducts: any[] = [];

  createProduct!: FormGroup;
  isLoading = true;
  isSubmitting = false;
  productId: string | null = null;
  isEditMode = false;
  selectedFile: File | null = null;
  imagePreview: string | null = null;
  currentUser: any = null;

  constructor(
    private crudService: Crud,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    addIcons({ arrowBackOutline, createOutline, trashOutline });

    this.createProduct = this.fb.group({
      catId: ['', Validators.required],
      prodId: ['', Validators.required],
      price: ['', Validators.required],
      unit: ['kg', Validators.required],
      location: ['', Validators.required],
      quantity: ['', Validators.required],
      purpose: ['sell', Validators.required],
      deliveryDate: [''],
    });
  }

  ngOnInit() {
    this.refreshUser();
    this.loadCatalog();
    this.getAllProducts();
  }

  refreshUser() {
    const userStr = localStorage.getItem('user');
    this.currentUser = userStr ? JSON.parse(userStr) : null;
  }

  // 1. MongoDB से Categories और Master Products लाना
  loadCatalog() {
    this.crudService.getCatalog().subscribe({
      next: (res: any) => {
        if (res.success) {
          this.categories = res.categories || [];
          this.allMasterProducts = res.products || [];
          this.cdr.detectChanges();
        }
      },
      error: (err) => console.error('Catalog load error:', err),
    });
  }

  // 2. Category चुनने पर उसके अंदर के Products फ़िल्टर करना
  onCategoryChange(event: any) {
    const selectedCatId = Number(event.detail.value);
    this.filteredMasterProducts = this.allMasterProducts.filter(
      (p: any) => Number(p.catId) === selectedCatId
    );
    this.createProduct.patchValue({ prodId: '' });
  }

  // 3. सिर्फ लॉग-इन यूज़र के अपने Products लाना
  getAllProducts() {
    this.isLoading = true;
    this.crudService.getMyOrders().subscribe({
      next: (res: any) => {
        this.AllProducts = res.data || [];
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Fetch my orders error:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }

  // अपलोड की गई रियल फोटो या डिफ़ॉल्ट मास्टर फोटो दिखाने के लिए
  getProductImage(item: any): string {
    if (item?.files && item.files.length > 0) {
      return this.serverUrl + item.files[0].url;
    }
    return item?.productImage || '/assets/img/masala.jpg';
  }

  // ---------------- IMAGE FILE SELECTION ----------------
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      if (this.imagePreview?.startsWith('blob:')) {
        URL.revokeObjectURL(this.imagePreview);
      }
      this.imagePreview = URL.createObjectURL(this.selectedFile);
      this.cdr.detectChanges();
    }
  }

  // ---------------- CREATE PRODUCT MODAL ----------------
  addProduct() {
    this.refreshUser();
    this.isEditMode = false;
    this.productId = null;
    this.filteredMasterProducts = [];

    const defaultLoc = [this.currentUser?.village, this.currentUser?.district]
      .filter(Boolean)
      .join(', ');

    this.createProduct.reset({
      catId: '',
      prodId: '',
      price: '',
      unit: 'kg',
      location: defaultLoc,
      quantity: '',
      purpose: 'sell',
      deliveryDate: '',
    });

    this.selectedFile = null;
    this.imagePreview = null;
    this.productModal.present();
  }

  // ---------------- EDIT PRODUCT MODAL ----------------
  editProduct(product: any) {
    this.refreshUser();
    this.isEditMode = true;
    this.productId = product._id;

    this.filteredMasterProducts = this.allMasterProducts.filter(
      (p: any) => Number(p.catId) === Number(product.catId)
    );

    this.createProduct.patchValue({
      catId: Number(product.catId),
      prodId: Number(product.prodId),
      price: product.price,
      unit: product.unit || 'kg',
      location: product.location,
      quantity: product.quantity,
      purpose: product.purpose,
      deliveryDate: product.deliveryDate ? product.deliveryDate.substring(0, 10) : '',
    });

    this.selectedFile = null;
    this.imagePreview = product.files?.length > 0
      ? (this.serverUrl + product.files[0].url)
      : (product.productImage || null);

    this.productModal.present();
  }

  // ---------------- SUBMIT PRODUCT ----------------
  submitProduct() {
    if (this.createProduct.invalid) {
      this.createProduct.markAllAsTouched();
      return;
    }

    this.refreshUser();
    const formValues = this.createProduct.getRawValue();
    const selectedMaster = this.allMasterProducts.find(
      (p: any) => Number(p.prodId) === Number(formValues.prodId)
    );

    const formData = new FormData();
    formData.append('catId', String(formValues.catId));
    formData.append('prodId', String(formValues.prodId));
    formData.append('productName', selectedMaster?.name || '');
    formData.append('hindiName', selectedMaster?.hindiName || '');
    formData.append('productImage', selectedMaster?.image || '');
    formData.append('price', String(formValues.price));
    formData.append('unit', formValues.unit);
    formData.append('location', formValues.location);
    formData.append('quantity', String(formValues.quantity));
    formData.append('purpose', formValues.purpose);

    if (formValues.deliveryDate) {
      formData.append('deliveryDate', formValues.deliveryDate);
    }

    formData.append('userName', this.currentUser?.name || 'AgroMart User');
    formData.append('mobile', this.currentUser?.mobile || '');
    formData.append('pincode', this.currentUser?.pincode || '');

    if (this.selectedFile) {
      formData.append('files', this.selectedFile);
    }

    this.isSubmitting = true;

    if (this.isEditMode && this.productId) {
      this.crudService.updateOrder(this.productId, formData).subscribe({
        next: (res: any) => {
          if (res.success) {
            alert('Product updated successfully');
            this.getAllProducts();
            this.closeProductModal();
          }
          this.isSubmitting = false;
          this.cdr.detectChanges();
        },
        error: (err: any) => {
          console.error('Product Update Error:', err);
          this.isSubmitting = false;
          this.cdr.detectChanges();
        },
      });
    } else {
      this.crudService.addOrder(formData).subscribe({
        next: (res: any) => {
          if (res.success) {
            alert('Product added successfully');
            this.getAllProducts();
            this.closeProductModal();
          }
          this.isSubmitting = false;
          this.cdr.detectChanges();
        },
        error: (err: any) => {
          console.error('Product Create Error:', err);
          this.isSubmitting = false;
          this.cdr.detectChanges();
        },
      });
    }
  }

  // ---------------- DELETE PRODUCT ----------------
  deleteProduct(product: any) {
    if (!confirm(`Are you sure you want to delete "${product.productName}"?`)) {
      return;
    }

    this.crudService.deleteItem(product._id).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.AllProducts = this.AllProducts.filter((item: any) => item._id !== product._id);
          alert('Product deleted successfully');
          this.cdr.detectChanges();
        }
      },
      error: (err: any) => {
        console.error('Delete Product Error:', err);
        alert('Something went wrong while deleting product');
      },
    });
  }

  closeProductModal() {
    this.productModal.dismiss(null, 'confirm');
    this.resetProductForm();
  }

  resetProductForm() {
    this.createProduct.reset();
    this.productId = null;
    this.isEditMode = false;
    this.selectedFile = null;
    if (this.imagePreview?.startsWith('blob:')) {
      URL.revokeObjectURL(this.imagePreview);
    }
    this.imagePreview = null;
    this.isSubmitting = false;
  }

  cancel(modal: IonModal) {
    this.resetProductForm();
    modal.dismiss(null, 'cancel');
  }

  onWillDismiss(event: CustomEvent<OverlayEventDetail>) {}
}
