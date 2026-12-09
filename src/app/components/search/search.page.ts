import { Component, OnInit } from '@angular/core';
import { IonSearchbar, IonToolbar } from '@ionic/angular';



@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  imports: [IonSearchbar, IonToolbar],
})
export class SearchPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
