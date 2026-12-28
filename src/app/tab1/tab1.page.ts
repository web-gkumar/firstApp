import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonContent,
  IonMenu,
  IonCol,
  IonGrid,
  IonRow,
  IonModal,
  IonButton,
  IonIcon,
  IonCard,
  IonThumbnail,
  IonCardTitle,
  IonLabel,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonTitle,
  IonList,
  IonItem,
} from '@ionic/angular';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { Crud } from '../shared/services/crud';
import { environment } from '../../environments/environment';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  locationOutline,
  gridOutline,
  personOutline,
  chatbubbleEllipsesOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    HeaderPage,
    SearchPage,
    SidenavPage,
    IonMenu,
    IonContent,
    IonCol,
    IonGrid,
    IonRow,
    IonModal,
    IonButton,
    IonIcon,
    IonCard,
    IonThumbnail,
    IonCardTitle,
    IonLabel,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonTitle,
    IonList,
    IonItem,
  ],
})
export class Tab1Page implements OnInit {
  serverUrl = environment.baseUrl.replace('/api', '');
  selectedCategoryId: number = 0; // 0 मतलब 'All'

  categories: any[] = [];
  allProducts: any[] = [];
  filteredProducts: any[] = [];

  selectedProduct: any = null;
  isProductModalOpen = false;
  searchText = '';

  constructor(
    private crud: Crud,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {
    addIcons({ arrowBackOutline, locationOutline, gridOutline, personOutline, chatbubbleEllipsesOutline });
  }

  ngOnInit() {
    this.loadCategories();
    this.loadLocalProducts();
    this.crud.searchQuery$.subscribe((query) => {
      this.applyFilters(query);
    });
  }

  // लॉग-इन यूज़र की प्रोफाइल अपडेट होने पर ताज़ा डेटा लाना
  ionViewWillEnter() {
    this.loadLocalProducts();
  }

  loadCategories() {
    this.crud.getCatalog().subscribe((res: any) => {
      if (res.success) {
        this.categories = [{ catId: 0, name: 'All', image: '/assets/img/masala.jpg' }, ...(res.categories || [])];
      }
    });
  }

  loadLocalProducts() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.crud.getOrders({ location: user.district || '' }).subscribe((res: any) => {
      this.allProducts = res.data || [];
      this.selectCategory(this.selectedCategoryId);
      this.cdr.detectChanges();
    });
  }

  selectCategory(catId: number) {
    this.selectedCategoryId = catId;
    this.applyFilters(this.searchText);
    if (catId === 0) {
      this.filteredProducts = this.allProducts;
    } else {
      this.filteredProducts = this.allProducts.filter((item: any) => Number(item.catId) === Number(catId));
    }
  }

  getProductImage(item: any): string {
    if (item?.files && item.files.length > 0) {
      return this.serverUrl + item.files[0].url;
    }
    return item?.productImage || '/assets/img/tomato.jpg';
  }

  openProductModal(product: any) {
    this.selectedProduct = product;
    this.isProductModalOpen = true;
  }

  closeProductModal() {
    this.isProductModalOpen = false;
    this.selectedProduct = null;
  }

  contactSeller(product: any) {
    this.closeProductModal();
    this.router.navigate(['/myApp/sellers'], {
      queryParams: { receiverId: product.userId, receiverName: product.userName, productName: product.productName },
    });
  }

  applyFilters(query: string) {
  this.searchText = query;
  this.filteredProducts = this.allProducts.filter((item: any) => {
    const matchesCat = this.selectedCategoryId === 0 || Number(item.catId) === Number(this.selectedCategoryId);
    const matchesSearch = !query ||
      item.productName?.toLowerCase().includes(query) ||
      item.hindiName?.toLowerCase().includes(query) ||
      item.userName?.toLowerCase().includes(query) ||
      item.location?.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });
  this.cdr.detectChanges();
}
}
