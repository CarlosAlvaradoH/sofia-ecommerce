import { Component, OnInit } from '@angular/core';
import { ProductserviceService } from '../productservice.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  btn = `<a class="btn btn-danger m-auto ">
    <i class="fas fa-minus mr-2 "></i>
    <i class="fas fa-plus"></i>
    </a>`;
  allPrdoucts = [];
  term: string;
  allItems = [];
  productsArr;
  newObj;
  isLoaded = false;
  constructor(public _ProductserviceService: ProductserviceService) {
    _ProductserviceService.getAllProducts().subscribe(allData => {
      this.allPrdoucts = allData;
      this.isLoaded = true;
    });
  }

  getData(proData) {
    this.newObj = proData;
    if (localStorage.getItem('productsData') == null) {
      this.productsArr = [];
      this.productsArr.push(proData);
      localStorage.setItem('productsData', JSON.stringify(this.productsArr));
    } else {
      this.productsArr.push(proData);
      localStorage.setItem('productsData', JSON.stringify(this.productsArr));
    }
  }

  ngOnInit() {}
}
