import { Routes } from '@angular/router';
import { About } from './about/about';
import { Service } from './service/service';
import { Contactus } from './contactus/contactus';
import { Home } from './home/home';
import { Product } from './product/product';



export const routes: Routes = [
    {path:"",component:Home},

    {path:'about',component:About
    },
    {path:'service',component : Service},
    {path:'contactus',component:Contactus},
    {path: 'Product',component:Product }
];
