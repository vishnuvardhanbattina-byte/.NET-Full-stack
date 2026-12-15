import { Component, inject } from '@angular/core';
import { productData } from '../../../model/ProductModel';
import { ProductType } from './../../types/ProductType';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  urlPath = inject(ActivatedRoute);
  paramsId: any;
  productDetails: ProductType | any;

  constructor() {
    this.paramsId = this.urlPath.snapshot.params;
    this.paramsId = Number(this.paramsId.id);

    productData.map((item) => {
      if (item.id == this.paramsId) {
        this.productDetails = item;
      }
    });
  }
}
