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
import TopbarView from '@/components/pages/partial/TopbarView.vue'
import DownbarView from '@/components/pages/partial/DownbarView.vue'
import SidebarView from '@/components/sidebar/SidebarView.vue'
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