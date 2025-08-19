import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Api } from '../../api';

@Component({
  selector: 'app-singlepage',
  imports: [],
  templateUrl: './singlepage.html',
  styleUrl: './singlepage.css'
})
export class Singlepage {
  constructor(private api:Api,private router:ActivatedRoute){}
  product: any
    ngOnInit()
    {
      let id=this.router.snapshot.params['id']
      this.api.getProductsById(id).then(res=>this.product=res)
    }
}
