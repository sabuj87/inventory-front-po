<template>

    <div class="p-rela"  >
        <TopbarView/>
        <sidebar-view/>
        <progressbar-view/>
        
         <router-view class="mt-5" > </router-view>
         <downbar-view/>

        <!-- <div class="p-center loader-admin"  >
                    <span class="loading__dot_small"></span>
                    <span class="loading__dot_small"></span>
                    <span class="loading__dot_small"></span>
      </div> -->





 

    </div>
    
  
</template>

<script>
import TopbarView from '@/components/partner/partial/TopbarView.vue'
import DownbarView from '@/components/partner/partial/DownbarView.vue'
import SidebarView from '@/components/sidebar/PartnerSidebarView.vue'
import ProgressbarView from '@/components/common/ProgressbarView.vue'

export default {
components:{
    TopbarView,
    SidebarView,
    DownbarView,
    ProgressbarView
    
},








}
</script>

<style>

</style>