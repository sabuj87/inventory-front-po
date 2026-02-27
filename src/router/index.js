import { createRouter, createWebHistory } from 'vue-router'
// User


// Auth
import LoginView from '@/components/auth/LoginView.vue'
import RegisterView from '@/components/auth/RegisterView.vue'
import VerificationView from '@/components/auth/VerificationView.vue'

//User
// import HomeView from '@/components/HomeView.vue'

// Partner

import ApplicationListView from '@/components/partner/ApplicationListView'
import DashboardView from '@/components/partner/DashboardView'
import ProductPartnersView from '@/components/partner/ProductPartnersView.vue'
import PartnerUserListView from '@/components/partner/PartnerUserListView.vue'
import RoleView from '@/components/partner/RoleView.vue'
import ProductCategoryView from '@/components/partner/ProductCategoryView.vue'
import ProductBrandView from '@/components/partner/ProductBrandView.vue'
import ProductsView from '@/components/partner/ProductsView.vue'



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
  
  

  // admin Route
  {
    path: '/partner',
    name: 'partner',
    meta: { layout: "partner", login: true },
    children: [
        {
           path: 'dashboard',
           name: 'dashboard',
           meta: { partner_dashboard: true },
           component: DashboardView,
        },
   
        {
         path: 'applications',
         name: 'applications',
         meta: { partner_applications: true },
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
         meta: { partner_partner_users_list: true },
         component: PartnerUserListView,
        },

        {
         path: 'role-list',
         name: 'role-list',
         component: RoleView,
        },

        {
         path: 'product-category',
         name: 'product-category',
         component: ProductCategoryView,
        },

        {
         path: 'product-brand',
         name: 'product-brand',
         component: ProductBrandView,
        },

       {
         path: 'products',
         name: 'products',
         meta: { partner_products: true },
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

       var permissions = JSON.parse(user.data.role.permissions);

       if (to.matched.some(record => record.meta.partner_dashboard)) {

          if (permissions.partner.dashboard){
            next();


          }


              

       }



       if (to.matched.some(record => record.meta.partner_applications)) {

          if (permissions.partner.applications){
            next();


          }


              

       }



        if (to.matched.some(record => record.meta.partner_partner_users_list)) {

          if (permissions.partner.user_management){
            next();

          }


              

       }

       if (to.matched.some(record => record.meta.partner_products)) {

          if (permissions.partner.products){
            next();

          }


              

       }






        // next();
 

      
 
 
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
