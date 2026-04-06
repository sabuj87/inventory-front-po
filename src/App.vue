<template>
<auth-master-view v-if="this.$route.meta.layout == 'auth'" />
<master-view v-if="this.$route.meta.layout == 'page'" />




</template>

<script>
import AuthMasterView from "@/components/masterview/AuthMasterView.vue";
import MasterView from "@/components/masterview/MasterView.vue";

export default {
  components: {
    AuthMasterView,
    MasterView,     
  
  },

  mounted() {


    var scripts = [
 

      "/assets/js/jquery-3.6.0.min.js",

      "/assets/js/bootstrap.bundle.min.js",
  
      "/assets/js/jquery-ui.min.js",
     



  

      
  




      // "/assets/js/adminlte.js",

    ];
    scripts.forEach(script => {
      let tag = document.createElement("script");
      tag.setAttribute("src", script);
      var allscript = document.getElementById("allscript");
      allscript.appendChild(tag);
    });

   
  }


 





}
</script>

