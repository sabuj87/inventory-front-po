<template>
  <aside class="main-sidebar sidebar-light-primary elevation-2">
    <!-- Brand Logo -->
    <a style="font-size: 25px" class="brand-link text-center font-weight-bold pc">
      <!-- <img
        class="pb-3"
        src="/assets/img/logo_color.png"
        width="140px"
        height="100px"
        alt=""
      /> -->
      eRin Device
      <br><span style="font-size: 17px">(Partner)</span>
    </a>
    

    <!-- 
    <div class="user-panel  py-3  d-flex">
        <div class="image">
          <img height="70px" width="50px" style="border-radius: 50%;" :src="logourl" class="ml-3" alt="User Image">
        </div>
        <div class="info ml-2">
          <a href="#" style="color:gray" class="d-block">{{name}}</a>
        </div>
       
      </div>
   -->

    <!-- Sidebar -->
    <div class="sidebar mt-2">
      <!-- Sidebar Menu -->
      <nav class="mt-2">
        <ul
          class="nav nav-pills nav-sidebar flex-column"
          data-widget="treeview"
          role="menu"
          data-accordion="false"
        >
          <!-- Add icons to the links using the .nav-icon class
                 with font-awesome or any other icon font library -->
          <li v-if="permission.dashboard" class="nav-item">
            <router-link class="nav-link" :to="{ name: 'dashboard' }">
              <i  class="icon icon-dashboard nav-icon primary_color  mr-2"></i>

              <p>Dashboard</p>
            </router-link>
          </li>

      
          <li  class="nav-item">
            <a v-if="permission.applications" href="#" class="nav-link">
              <i  class="icon icon-onboard nav-icon primary_color  mr-2"></i>

              <p>
                Applications
                <i class="fas fa-angle-left right menuicon"></i>
              </p>
            </a>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <router-link
                  class="nav-link"
                  :to="{ name: 'applications' }"
                >
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Applications
                </router-link>
              </li>
              
              
             

             
             
            
            </ul>
          </li>


          <li class="nav-item">
            <a v-if="permission.products" href="#" class="nav-link">
              <i  class="icon icon-payroll nav-icon primary_color  mr-2"></i>

              <p>
                Products
                <i class="fas fa-angle-left right menuicon"></i>
              </p>
            </a>
            <ul v-if="permission.products" class="nav nav-treeview">
              <!-- <li class="nav-item">
                <router-link
                  class="nav-link"
                  :to="{ name: 'product-category' }"
                >
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Product Category
                </router-link>
              </li> -->
              

               <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'products' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Products
                </router-link>
              </li>



            </ul>
          </li>

          <li  class="nav-item">
            <a v-if="permission.user_management" href="#" class="nav-link">
              <i  class="icon icon-payroll nav-icon primary_color  mr-2"></i>

              <p>
                Partner User
                <i class="fas fa-angle-left right menuicon"></i>
              </p>
            </a>
            <ul v-if="permission.user_management" class="nav nav-treeview">
       
              <li class="nav-item">
                <router-link
                  class="nav-link"
                  :to="{ name: 'partner-users-list' }"
                >
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Partner User
                </router-link>
              </li>
           
            </ul>
          </li>

           <li  class="nav-item">
            <a v-if="permission.delivery" href="#" class="nav-link">
              <i  class="icon icon-payroll nav-icon primary_color  mr-2"></i>

              <p>
                Product Delivery
                <i class="fas fa-angle-left right menuicon"></i>
              </p>
            </a>
            <ul v-if="permission.delivery" class="nav nav-treeview">
       
              <li class="nav-item">
                <router-link
                  class="nav-link"
                  :to="{ name: 'partner-users-list' }"
                >
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Delivery
                </router-link>
              </li>
           
            </ul>
          </li>
          
       
      
        </ul>
      </nav>
      <!-- /.sidebar-menu -->
    </div>
    <!-- /.sidebar -->
  </aside>
</template>

<script>
// import Constant from "@/other/Constant";
import $ from "jquery";
export default {
  data() {
    return {
      name: "",
      permission :{},
      logourl: "",
    };
  },

  methods: {
    userInfo() {},
  },

  mounted: function () {

       if(JSON.parse(localStorage.getItem("user"))){

          var permissions=JSON.parse(localStorage.getItem("user")).data.role.permissions

         this.permission = JSON.parse(permissions).partner;

        
        
        
  
        }
   
  
    
    $(".nav-item").click(function () {
      $(this)
        .toggleClass("menu-open")
        .children(".nav-treeview")
        .click(function () {
          return false;
        });

      $(this).children(".nav-treeview").toggleClass("animate-in");
    });

   $("#pushbtn").click(function () {

    $("body").toggleClass("sidebar-collapse");
   


    });

  },
};
</script>


<style>
</style>