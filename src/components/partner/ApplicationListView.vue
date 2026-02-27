<template>
  <div class="wrapper">
    <!-- Page Content -->
    <div class="content-wrapper p-4">
      <!-- Page Header -->
      <div class="row">
        <div class="col-md-12">
          <div class="page-head-box">
            <h3>{{ title }}</h3>
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb">
                <li class="breadcrumb-item">
                  <router-link :to="{ name: 'dashboard' }">
                    <a href="dashboard">Dashboard</a>
                  </router-link>
                </li>
                <li class="breadcrumb-item active" aria-current="page">
                  Applications
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </div>
      <!-- /Page Header -->

      <!-- Search Filter -->
      <div class="row filter-row">
        <div class="col-md-8">
          <div class="row">
            <div class="col-sm-6 col-md-3">
              <div class="form-group mb0 ">
                

                <input type="text" class="form-control" placeholder="Applicant ID" />
              </div>
            </div>
            <!-- <div class="col-sm-6 col-md-3">
              <div class="form-group mb0 ">
                

                <input type="text" class="form-control" placeholder="Employee Name" />
              </div>
            </div> -->
            <div class="col-sm-6 col-md-3">
              <div class="form-group mb0 ">
                <select class="form-control form-select">
                  <option>Select Status</option>
                  <option>Global Technologies</option>
                  <option>Delta Infotech</option>
                </select>
          
              </div>
            </div>
            <div class="col-sm-6 col-md-3">
            
                <i class="fas fa-search mt-3 secondary_color "></i> 
              
            </div>
          </div>
        </div>
        <div class="col-md-4">
         
        </div>
      </div>
      <!-- /Search Filter -->

      <div class="row">
        <div class="col-12">

          <div >
                    <DataTable
    :data="applications"
    :columns="columns"
    :options="data_table_options"
           class="display table table-striped table-bordered"

  />



          </div>

   
           
        </div>
        
      </div>
    </div>
    <!-- /Page Content -->

    <!-- Add Client Modal -->
    <div id="addModal" class="modal custom-modal fade" role="dialog">
      <div class="modal-dialog modal-dialog-centered modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Add {{ title }}</h5>
            <button
              type="button"
              class="close"
              data-bs-dismiss="modal"
              aria-label="Close"
            >
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="modal-body">
            <form>
              <div class="row">
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Weekend<span class="text-danger">*</span></label
                    >
                   
                      <select v-model="day" class="form-control form-select">
                        <option disabled value="null">Select a day</option>
                        <option>Saturday</option>
                        <option>Sunday</option>
                        <option>Monday</option>
                        <option>Tuesday</option>
                        <option>Wednesday</option>
                        <option>Thursday</option>
                        <option>Friday</option>
                      </select>
                      <p class="text-danger mt-1" v-if="errors.day">
                        {{ errors.day[0] }}
                      </p>
                    
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label">Note</label>
                    <input
                      type="text"
                      @input="errors.note = null"
                      v-model="note"
                      class="form-control"
                    />
                    <p class="text-danger mt-1" v-if="errors.note">
                      {{ errors.note[0] }}
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label">Work Rate (ex:10%) </label>
                    <input
                      type="text"
                      @input="errors.rate = null"
                      v-model="rate"
                      class="form-control"
                    />
                    <p class="text-danger mt-1" v-if="errors.rate">
                      {{ errors.rate[0] }}
                    </p>
                  </div>
                </div>
              </div>

              <div class="submit-section">
                <button
                  class="btn btn-primary cancel-btn"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                >
                  Cancel
                </button>
                <button @click.prevent="add" class="btn btn-primary submit-btn">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    <!-- /Add Client Modal -->

    <!-- Edit Client Modal -->
    <div id="viewModal" class="modal custom-modal fade" role="dialog">
      <div class="modal-dialog modal-dialog-centered modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ customer_name }}</h5>
            <button
              type="button"
              class="close"
              data-bs-dismiss="modal"
              aria-label="Close"
            >
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="modal-body">
            <form>

              <div>


    <button class="btn tab-btn"
      :class="{ active_tab: activeTab === 'emi_schedule' }"
      @click.prevent="activeTab = 'emi_schedule'"
    >
      EMI'S Schedule
    </button>

      <button class="btn tab-btn"
      :class="{ active_tab: activeTab === 'settings' }"
      @click.prevent="activeTab = 'settings'"
    >
      EMIs
    </button>





              </div>
           

              <div class="submit-section">
                <button
                  class="btn btn-primary cancel-btn"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                >
                  Cancel
                </button>
                <button
                  @click.prevent="publishjobdemand"
                  class="btn btn-primary submit-btn"
                >
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    <!-- /Edit Client Modal -->

    <!-- Delete Client Modal -->
    <div class="modal custom-modal fade" id="deleteModal" role="dialog">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-body">
            <div class="form-header">
              <h3>Delete {{ title }}</h3>
              <button
                type="button"
                class="close visually-hidden"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i class="fas fa-times"></i>
              </button>
              <p>Are you sure want to delete?</p>
            </div>
            <div class="modal-btn delete-action">
              <div class="row">
                <div class="col-6">
                  <a
                    href="#"
                    @click.prevent="delete_single"
                    class="btn btn-primary continue-btn"
                    >Delete</a
                  >
                </div>
                <div class="col-6">
                  <a data-bs-dismiss="modal" class="btn btn-primary cancel-btn"
                    >Cancel</a
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- /Delete Client Modal -->
  </div>
</template>
      
      <script>
import $ from "jquery";
import axios from "axios";
import DataTable from "datatables.net-vue3";
import DataTablesCore from "datatables.net-bs5";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
// import Api from "@/other/Api";

DataTable.use(DataTablesCore);

export default {
  components: { DataTable },

  data() {
    return {
      title: "Applications",
      editor: ClassicEditor,
      editorData: "",
      editorConfig: {
        height: "100px",
        // The configuration of the editor.
      },
      job_demands: [],
      published_job: [],
      pending_job: [],

      applications: [],

      data_table_options: {
        responsive: true,
        autoWidth: true,
        width: "100%",
        
 
      },

  columns: [
  { data: "application_id", title: "Application ID" },
  { data: "updated_date", title: "Date" },
  { data: "user_ref_no", title: "User Ref No" },
  { data: "tax_id", title: "Dhaka Bank: TrxID" , render: (data) => {
      return `<div class="two-line"><p>${data}</div>`;
    }},
  { data: "customer_name", title: "Customer Name" },
  { data: "mobile", title: "Mobile" },
  { data: "device_name", title: "Device Name" },
  { data: "device_price", title: "Device Price" },
  { data: "cv", title: "Color/Verient" },
  { data: "device_collection", title: "Device Collection" },
  { data: "status", title: "Status" },


  {
    data: "action",
    title: "Action",
    orderable: false,
    searchable: false,
    
  }
],

      application : {},
      activeTab : "emi_schedule",

      customer_name : "",


      positions: [],
      departments: [],
      job_demand: "",
      exprience_level: "",
      place: "",
      job_type: "",
      uuid: "",
      errors: {},
      department: {},
      work_place: "",
      day: null,
    };
  },

  methods: {
  

    handleClick(id) {
      this.getjobdemanddetails(id);
      this.uuid = id;

      // this.$router.push({ name: "jobdetails", query: { uuid: id } });
    },



   



     getApplications() {
      axios
        .get("/partner/application/by_status/10")
        .then((response) => {
          if (response) {
            this.applications = [];
            var applications = response.data.data;
            this.applications_raw_data = applications;




            for (var application of applications) {
              // var uuid = application.uuid;

              var application_id = application.application_id;

              var product_selection_info = JSON.parse(
                application.product_selection_info
              );

              var color_name = product_selection_info.color.color_name;

              var device_price = "Tk. " +
                product_selection_info.specification.basePrice ;

              var variant_name =
                product_selection_info.specification.variant_name;

              var cv = color_name + " , <br>" + variant_name;

              var loan_account_no = JSON.parse(
                application.loan_creation_details
              ).loanaccno;
              var user_ref_no = application.user_ref_no;
              var tax_id = "DDFINUS : <br>" + loan_account_no + " : <br> " + application.user_ref_no;


              var customer_name = JSON.parse(
                application.customer.personal_information
              ).name;

               var updated_date = "N/A";
              var mobile = application.customer.phone;

              if(application.workflow!=null) {

                 var workflow = JSON.parse(application.workflow);

              var workflow_tcs = workflow.find(
                (x) => x.activity == "TCSA Disbursed"
              );

              var tcsa_time = workflow_tcs.time;


              var splited = tcsa_time.split("T");

              var date = splited[0];

              var format_date = date.split("-");

              var year = format_date[0];
              var month = format_date[1];
              var day = format_date[2];

               updated_date = day + "-" + month + "-" + year;


              }

            
              var device_name = JSON.parse(application.product_info).phone_name;

              var device_collection = ""

              var delivery_info = JSON.parse(application.customer.delivery_information)

              if (delivery_info?.media !== undefined) {
               


              if(JSON.parse(application.customer.delivery_information).media=="With courier"){
                device_collection = "Currier Delivery"
              }else if(JSON.parse(application.customer.delivery_information).media=="From outlet" && JSON.parse(application.customer.rm_information).assisted_organization_name==JSON.parse(application.customer.delivery_information).outlet){
                device_collection = "DMS Direct Sales (RT)"

              }else {

                device_collection = "Self Collection (RT)"


              }

              }else{

                device_collection = "Currier Delivery"

              }


            


              var status = application.status;


              if( status == 10){
                status = "<span style='color:green;'> Disbursed</span>"
              }

              var action = `
        <div class="action-menu">
          <button class="dots-btn" data-id="${application.application_id}">⋮</button>
          <div class="menu">
            <a data-bs-toggle='modal' data-bs-target='#viewModal' onclick='view(${application.application_id})' class="view" data-id="${application.application_id}">View</a>
            <a class="edit" data-id="${application.application_id}">Edit</a>
            <a class="delete" data-id="${application.application_id}">Delete</a>
          </div>
        </div>
      `
    
              

              this.applications.push({
                 "application_id":application_id,
                 "updated_date":updated_date,
                "user_ref_no":user_ref_no,
                "tax_id":tax_id,
                "customer_name":customer_name,
                "mobile":mobile,
                "device_name":device_name,
                "device_price":device_price,
                "cv":cv,
                "device_collection":device_collection,
                "status":status,
                "action":action
            });
            }
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

   view(application_id) {
       this.application = this.applications_raw_data.find(
        (x) => x.application_id == application_id
      );

      this.customer_name = JSON.parse(
        this.application.customer.personal_information
      ).name;

      if (this.application) {
        this.delivery_info = {
          customer_name: JSON.parse(
            this.application.customer.personal_information
          ).name,
          mobile: this.application.customer.phone,
          application_id: application_id,

          media : JSON.parse(
            this.application.customer.delivery_information
          ).media,

          outlet : JSON.parse(
            this.application.customer.delivery_information
          ).outlet,

          delivery_address: JSON.parse(
            this.application.customer.delivery_information
          ).full_address,
        };
      }
      
    },

   
   
    deletePopUp(uuid) {


      this.uuid = uuid;


    },
 
    clearError(field) {
      $("#" + field).css("display", "none");
    },
  },

  mounted: function () {
    this.getApplications();
    window.view = this.view;
  },
};
</script>
      
      
            
         <style>
@import "datatables.net-bs5";

.ck-content {
  min-height: 150px !important;
}

.table-responsives {
  width: 100%;
}




 .action-menu {
  position: relative;
}

.dots-btn {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
}

.menu {
  display: none;
  position: absolute;
  right: 0;
  background: #fff;
  border: 1px solid #ddd;
  min-width: 100px;
  z-index: 200;
}

.action-menu:hover .menu {
  display: block;
}

.menu a {
  display: block;
  padding: 8px;
  cursor: pointer;
  text-decoration: none;
}

.menu a:hover {
  background: #f2f2f2;
}
/* 
td{
  text-overflow: ellipsis;
  max-width: 100px;
  white-space: nowrap
} */




</style>