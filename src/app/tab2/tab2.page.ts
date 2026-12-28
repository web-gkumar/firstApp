import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonMenu, IonModal, IonItem, IonIcon, IonTitle, IonList, IonButtons, IonButton, IonAvatar, IonLabel, IonHeader, IonToolbar, IonSegment, IonSegmentButton, IonItemOption, IonItemOptions, IonItemSliding } from '@ionic/angular';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { LoaderPage } from '../components/loader/loader.page';
import { Crud } from '../shared/services/crud';
import { environment } from '../../environments/environment';
import { addIcons } from 'ionicons';
import { arrowBackOutline, locationOutline, chatbubbleEllipsesOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [HeaderPage, LoaderPage, SearchPage, SidenavPage, IonContent, IonMenu, IonModal, IonItem, IonIcon, IonTitle, IonList, IonButtons, IonButton, IonAvatar, IonLabel, IonHeader, IonToolbar, IonSegment, IonSegmentButton, IonItemOption, IonItemOptions, IonItemSliding],
})
export class Tab2Page implements OnInit {
  serverUrl = environment.baseUrl.replace('/api', '');

  activeTab: 'all' | 'buyer' | 'seller' = 'all';
  allData: any[] = [];
  filteredAllData: any[] = [];
  buyerData: any[] = [];
  sellerData: any[] = [];
  isLoading = true;
  currentSearch = '';

  selectedProduct: any = null;
  isProductModalOpen = false;

  constructor(
    private cdr: ChangeDetectorRef,
    private CrudService: Crud,
    private router: Router
  ) {
    addIcons({ arrowBackOutline, locationOutline, chatbubbleEllipsesOutline });
  }

  ngOnInit(): void {
    this.getAllData();
    this.CrudService.searchQuery$.subscribe((query) => {
      this.filterUsersList(query);
    });
  }

  ionViewWillEnter() {
    this.getAllData();
  }

  getAllData() {
    this.isLoading = true;
    this.CrudService.getOrders().subscribe({
      next: (res: any) => {
        this.allData = res.data || [];
        this.filterUsersList(this.currentSearch);
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Tab2 load error:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  filterUsersList(query: string) {
    this.currentSearch = query;
    this.filteredAllData = !query
      ? this.allData
      : this.allData.filter((item: any) =>
          item.userName?.toLowerCase().includes(query) ||
          item.productName?.toLowerCase().includes(query) ||
          item.hindiName?.toLowerCase().includes(query) ||
          item.location?.toLowerCase().includes(query)
        );

    this.buyerData = this.filteredAllData.filter((item: any) => item.purpose === 'buy');
    this.sellerData = this.filteredAllData.filter((item: any) => item.purpose === 'sell');
    this.cdr.detectChanges();
  }

  getProductImage(item: any): string {
    if (item?.files && item.files.length > 0) {
      return this.serverUrl + item.files[0].url;
    }
    return item?.productImage || '/assets/img/vegetables.jpg';
  }

  onTabChange(event: any) {
    this.activeTab = event.detail.value as 'all' | 'buyer' | 'seller';
  }

  userDetails(item: any) {
    this.selectedProduct = item;
    this.isProductModalOpen = true;
  }

  closeProductModal() {
    this.isProductModalOpen = false;
    this.selectedProduct = null;
  }

  contactUser(item: any) {
    if (!item) return;
    const receiverId = item.userId;
    const receiverName = item.userName;
    const productName = item.productName;

    this.closeProductModal();

    this.router.navigate(['/myApp/sellers'], {
      queryParams: { receiverId, receiverName, productName }
    });
  }
}
