<template>
<auth-master-view v-if="this.$route.meta.layout == 'auth'" />
<partner-master-view v-if="this.$route.meta.layout == 'partner'" />




</template>

<script>
import AuthMasterView from "@/components/masterview/AuthMasterView.vue";
import PartnerMasterView from "@/components/masterview/PartnerMasterView.vue";

export default {
  components: {
    AuthMasterView,
    PartnerMasterView,     
  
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

