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
      Inventory
      <br><span style="font-size: 17px">{{ role_name }}</span>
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
          <li class="nav-item">
            <router-link class="nav-link" :to="{ name: 'dashboard' }">
              <i  class="icon icon-dashboard nav-icon primary_color  mr-2"></i>

              <p>Dashboard</p>
            </router-link>
          </li>

          <li class="nav-item">
            <a href="#" class="nav-link">
              <i class="fas fa-building nav-icon primary_color mr-2"></i>
              <p>
                Manage Tenants
                <i class="fas fa-angle-left right menuicon"></i>
              </p>
            </a>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'tenant-list' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Tenant List
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Add Tenant
                </router-link>
              </li>
            </ul>
          </li>

          <li class="nav-item">
            <a href="#" class="nav-link">
              <i class="fas fa-credit-card nav-icon primary_color mr-2"></i>
              <p>
                Manage subscription & billing
                <i class="fas fa-angle-left right menuicon"></i>
              </p>
            </a>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Subscriptions
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Billing History
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Payment Methods
                </router-link>
              </li>
            </ul>
          </li>

          <li class="nav-item">
            <a href="#" class="nav-link">
              <i class="fas fa-cogs nav-icon primary_color mr-2"></i>
              <p>
                Full system settings control
                <i class="fas fa-angle-left right menuicon"></i>
              </p>
            </a>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>General Settings
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>System Configuration
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>API Settings
                </router-link>
              </li>
            </ul>
          </li>

          <li class="nav-item">
            <a href="#" class="nav-link">
              <i class="fas fa-chart-bar nav-icon primary_color mr-2"></i>
              <p>
                Global reports
                <i class="fas fa-angle-left right menuicon"></i>
              </p>
            </a>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Sales Reports
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>User Activity
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>System Performance
                </router-link>
              </li>
            </ul>
          </li>

          <li class="nav-item">
            <a href="#" class="nav-link">
              <i class="fas fa-users-cog nav-icon primary_color mr-2"></i>
              <p>
                User & role management
                <i class="fas fa-angle-left right menuicon"></i>
              </p>
            </a>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Users
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Roles
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Permissions
                </router-link>
              </li>
            </ul>
          </li>

          <li class="nav-item">
            <a href="#" class="nav-link">
              <i class="fas fa-shield-alt nav-icon primary_color mr-2"></i>
              <p>
                Security & audit logs
                <i class="fas fa-angle-left right menuicon"></i>
              </p>
            </a>
            <ul class="nav nav-treeview">
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Audit Logs
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Security Settings
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" :to="{ name: 'applications' }">
                  <i class="far fa-circle nav-icon fs80 ml-3 sc"></i>Login History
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
      role_name: "",
    };
  },

  methods: {
    userInfo() {},
  },

  mounted: function () {

       if(JSON.parse(localStorage.getItem("user"))){

          var permissions=JSON.parse(localStorage.getItem("user")).data.role.permissions

         this.permission = JSON.parse(permissions).partner;
         this.role_name = JSON.parse(localStorage.getItem("user")).data.role.name;

        
        
        
  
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