import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OverlayEventDetail } from '@ionic/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonModal, IonLabel, IonToolbar, IonHeader, IonThumbnail, IonItem, IonButtons, IonButton, IonList, IonIcon, IonTitle, IonSelect, IonSelectOption, IonInput, IonContent, IonItemOption, IonItemOptions, IonItemSliding } from '@ionic/angular';
import { Crud } from '../../shared/services/crud';
import { addIcons } from 'ionicons';
import { arrowBackOutline, createOutline, trashOutline,  } from 'ionicons/icons';


@Component({
  selector: 'app-profile-products',
  templateUrl: './profile-products.page.html',
  styleUrls: ['./profile-products.page.scss'],
  imports: [CommonModule, ReactiveFormsModule, IonModal, IonLabel, IonToolbar, IonHeader, IonThumbnail, IonItem, IonButtons, IonButton, IonList, IonIcon, IonTitle, IonSelect, IonSelectOption, IonInput, IonContent, IonItemOption, IonItemOptions, IonItemSliding],
})
export class ProfileProductsPage implements OnInit {
  @ViewChild('productModal') productModal!: IonModal;
  AllProducts:any = [];
  createProduct!: FormGroup;
  isUpdating = false;
  isSubmitting = false;
  productId: string | null = null;
  isEditMode = false;
  selectedFile: File | null = null;
  imagePreview: string | null = null;

constructor(
    private crudService : Crud,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder,
  ) {
    addIcons({ arrowBackOutline, createOutline, trashOutline });
    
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
    this.getAllProducts();
  }


getAllProducts(){
    this.crudService.getOrders().subscribe((res: any) => {
      this.AllProducts = res.data;
      console.log(this.AllProducts)
    })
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
              this.AllProducts = res.data;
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
  

// ---------------- DELETE PRODUCT ----------------
deleteProduct(product: any) {

  if (!confirm(`Are you sure you want to delete "${product.productName}"?`)) {
    return;
  }

  this.crudService.deleteItem(product._id).subscribe({

    next: (res: any) => {

      if (res.success) {

        // Remove product from frontend list
        this.AllProducts = this.AllProducts.filter(
          (item: any) => item._id !== product._id
        );

        alert('Product deleted successfully');

      } else {
        alert(res.message || 'Product could not be deleted');
      }

    },

    error: (err: any) => {
      console.error('Delete Product Error:', err);
      alert('Something went wrong while deleting product');
    }

  });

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
  
    cancel(modal: IonModal) {
      this.resetProductForm();
      modal.dismiss(null, 'cancel');
    }
  
  
    onWillDismiss(event: CustomEvent<OverlayEventDetail>) {
      if (event.detail.role === 'cancel') {

      }
    }



}
