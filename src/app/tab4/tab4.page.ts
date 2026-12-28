import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import {
  IonContent,
  IonMenu,
  IonIcon,
  IonModal,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonTitle,
  IonList,
  IonItem,
  IonThumbnail,
  IonLabel,
  IonBadge,
} from '@ionic/angular';
import { Crud } from '../shared/services/crud';
import { environment } from '../../environments/environment';
import { addIcons } from 'ionicons';
import { arrowForwardOutline, arrowBackOutline, locationOutline, chatbubbleEllipsesOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
  imports: [
    HeaderPage,
    SearchPage,
    SidenavPage,
    IonMenu,
    IonIcon,
    IonContent,
    IonModal,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonTitle,
    IonList,
    IonItem,
    IonThumbnail,
    IonLabel,
    IonBadge,
  ],
})
export class Tab4Page implements OnInit {
  // baseUrl से '/api' हटाकर मुख्य सर्वर URL निकालें (इमेज दिखाने के लिए)
  serverUrl = environment.baseUrl.replace('/api', '');

  categories: any[] = [];
  allMasterProducts: any[] = [];
  filteredSubCategories: any[] = [];
  selectedCategory: any = null;

  // हल्दी पर क्लिक करने पर खुलने वाले रेट्स का Modal
  isRatesModalOpen = false;
  selectedSubProduct: any = null;
  userRatesList: any[] = [];
  isLoadingRates = false;

  constructor(
    private crud: Crud,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {
    addIcons({ arrowForwardOutline, arrowBackOutline, locationOutline, chatbubbleEllipsesOutline });
  }

  ngOnInit() {
    this.crud.getCatalog().subscribe((res: any) => {
      if (res && res.success) {
        this.categories = res.categories || [];
        this.allMasterProducts = res.products || [];
        if (this.categories.length > 0) {
          this.selectCategory(this.categories[0]);
        }
        this.cdr.detectChanges(); // <-- यह लाइन स्क्रीन को तुरंत अपडेट कर देगी!
      }
    });

    // ngOnInit() में getCatalog() के अंदर जोड़ें:
    this.crud.searchQuery$.subscribe((query) => {
      if (query) {
        this.filteredSubCategories = this.allMasterProducts.filter(
          (p: any) => p.name?.toLowerCase().includes(query) || p.hindiName?.toLowerCase().includes(query),
        );
      } else if (this.selectedCategory) {
        this.selectCategory(this.selectedCategory);
      }
      this.cdr.detectChanges();
    });
  }

  selectCategory(category: any) {
    this.selectedCategory = category;
    this.filteredSubCategories = this.allMasterProducts.filter((p: any) => p.catId === category.catId);
  }

  // जैसे ही यूजर 'हल्दी' या किसी भी आइटम पर क्लिक करेगा:
  openSubCategory(sub: any) {
    this.selectedSubProduct = sub;
    this.isRatesModalOpen = true;
    this.isLoadingRates = true;

    this.crud.getOrders({ prodId: sub.prodId }).subscribe({
      next: (res: any) => {
        this.userRatesList = res.data || [];
        this.isLoadingRates = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.isLoadingRates = false;
        this.cdr.detectChanges();
      },
    });
  }

  // रियल अपलोड की गई फोटो या डिफ़ॉल्ट फोटो चुनने का फंक्शन
  getProductImage(item: any): string {
    if (item.files && item.files.length > 0) {
      return this.serverUrl + item.files[0].url;
    }
    return item.productImage || this.selectedSubProduct?.image || '/assets/img/masala.jpg';
  }

  chatWithUser(item: any) {
    this.isRatesModalOpen = false;
    this.router.navigate(['/myApp/sellers'], {
      queryParams: { receiverId: item.userId, receiverName: item.userName, productName: item.productName },
    });
  }
}
