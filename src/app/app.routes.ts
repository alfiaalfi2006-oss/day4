import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { Contact } from './page/contact/contact';
import { Product } from './page/product/product';
import { Singlepage } from './common/singlepage/singlepage';

export const routes: Routes = [
    {
        path:"",
        component:Home
    },
    {
        path:"contact",
        component:Contact
    },
    {
        path:"product",
        component:Product
    },
    {
        path:'products/:id',
        component:Singlepage
    }
];
