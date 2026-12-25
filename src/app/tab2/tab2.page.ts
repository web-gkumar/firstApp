import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IonContent, IonMenu, IonModal, IonItem, IonIcon, IonTitle, IonList, IonButtons, IonButton, IonAvatar, IonLabel, IonHeader, IonToolbar, IonSegment, IonSegmentButton, IonItemOption, IonItemOptions, IonItemSliding} from '@ionic/angular';
import { DatePipe } from '@angular/common';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { LoaderPage } from '../components/loader/loader.page'
import { Crud } from '../shared/services/crud';
import { addIcons } from 'ionicons';
import { arrowBackOutline} from 'ionicons/icons';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [ HeaderPage, LoaderPage, SearchPage, SidenavPage, IonContent, IonMenu, IonModal, IonItem, IonIcon, IonTitle, IonList, IonButtons, IonButton, IonAvatar, IonLabel , IonHeader, IonToolbar, IonSegment, IonSegmentButton, DatePipe, IonItemOption, IonItemOptions, IonItemSliding],
})
export class Tab2Page implements OnInit {
  activeTab: 'all' | 'buyer' | 'seller' = 'all';
  allData: any[] = [];
  buyerData: any[] = [];
  sellerData: any[] = [];

  constructor( private cdr: ChangeDetectorRef, private CrudService: Crud) {
    addIcons({ arrowBackOutline });
  }

  ngOnInit(): void {
    this.getAllData();
  }

  getAllData() {
    this.CrudService.getOrders().subscribe((res: any) => {
      this.allData = res.data || [];
      this.buyerData = this.allData.filter((item: any) => item.purpose === 'buy');
      this.sellerData = this.allData.filter((item: any) => item.purpose === 'sell');
      this.cdr.detectChanges();
    });
  }

  onTabChange(event: any) {
    this.activeTab = event.detail.value as 'all' | 'buyer' | 'seller';
  }

  selectedProduct: any = null;
  isProductModalOpen = false;
  userDetails(item: any) {
    this.selectedProduct = item;
    this.isProductModalOpen = true;
  }

  closeProductModal() {
  this.isProductModalOpen = false;
  this.selectedProduct = null;
}


}
