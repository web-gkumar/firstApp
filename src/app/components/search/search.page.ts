import { Component } from '@angular/core';
import { IonSearchbar, IonToolbar } from '@ionic/angular';
import { Crud } from '../../shared/services/crud';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  imports: [IonSearchbar, IonToolbar],
})
export class SearchPage {
  constructor(private crud: Crud) {}

  onSearchChange(event: any) {
    const val = event.detail.value || '';
    this.crud.setSearchQuery(val);
  }
}
