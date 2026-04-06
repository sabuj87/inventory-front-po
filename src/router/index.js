import { createRouter, createWebHistory } from 'vue-router'
// User


// Auth
import LoginView from '@/components/auth/LoginView.vue'
import RegisterView from '@/components/auth/RegisterView.vue'
import VerificationView from '@/components/auth/VerificationView.vue'

//User
// import HomeView from '@/components/HomeView.vue'

// Partner

import ApplicationListView from '@/components/pages/ApplicationListView'
import DashboardView from '@/components/pages/DashboardView'
import ProductPartnersView from '@/components/pages/ProductPartnersView.vue'
import PartnerUserListView from '@/components/pages/PartnerUserListView.vue'
import RoleView from '@/components/pages/RoleView.vue'
import TenantsView from '@/components/pages/TenantsView.vue'
import ProductBrandView from '@/components/pages/ProductBrandView.vue'
import ProductsView from '@/components/pages/ProductsView.vue'



const routes = [
  


   // Auth Route
   {
    path: '/',
    name: 'login',
    meta: { layout: "auth"},
    component: LoginView
   },

   {
      path: '/register',
      name: 'register',
      meta: { layout: "auth"},
      component: RegisterView
     },

     {
      path: '/verification',
      name: 'verification',
      meta: { layout: "auth"},
      component: VerificationView
     },
  
  

  // Page Route
  {
    path: '/po',
    name: 'po',
    meta: { layout: "page", login: true },
    children: [
        {
           path: 'dashboard',
           name: 'dashboard',
           meta: { dashboard: true },
           component: DashboardView,
        },
   
        {
         path: 'applications',
         name: 'applications',
         meta: { applications: true },
         component: ApplicationListView,
        },

        {
         path: 'product-partners-list',
         name: 'product-partners-list',
         component: ProductPartnersView,
        },
        

        {
         path: 'partner-users-list',
         name: 'partner-users-list',
         meta: { partner_users_list: true },
         component: PartnerUserListView,
        },

        {
         path: 'role-list',
         name: 'role-list',
         component: RoleView,
        },

        {
         path: 'tenant-list',
         name: 'tenant-list',
         component: TenantsView,
        },

        {
         path: 'product-category',
         name: 'product-category',
         component: TenantsView,
        },

        {
         path: 'product-brand',
         name: 'product-brand',
         component: ProductBrandView,
        },

       {
         path: 'products',
         name: 'products',
         meta: { products: true },
         component: ProductsView,
       },
   
   
   
   
   
   
   

     
  

     
      

      
       
    ]
  },


  



]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})


router.beforeEach((to, from, next) => {

   if (to.matched.some(record => record.meta.login)) {
 
     const user = JSON.parse(localStorage.getItem("user"));
 
     if (user) {

      
      next();
 
 
     }
     else {
 
       next({ name: "login" });
 
     }
   }

 
   else {
     next()
 
 
 
   }
 
 
 
 
 });
 
 
export default router
