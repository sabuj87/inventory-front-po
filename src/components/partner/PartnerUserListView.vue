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
               
                <li class="breadcrumb-item active" aria-current="page">
                  Partner Users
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
              <div class="form-group mb0">
                <input
                  type="text"
                  class="form-control"
                  placeholder="Partner User Name"
                />
              </div>
            </div>
            <div class="col-sm-6 col-md-3">
              <div class="form-group mb0">
                <input
                  type="text"
                  class="form-control"
                  placeholder="DMS ID"
                />
              </div>
            </div>
            <!-- <div class="col-sm-6 col-md-3">
              <div class="form-group mb0">
                <select class="form-control form-select">
                  <option>Select Position</option>
                  <option>Global Technologies</option>
                  <option>Delta Infotech</option>
                </select>
              </div>
            </div> -->
            <div class="col-sm-6 col-md-3">
              <i class="fas fa-search mt-3 secondary_color"></i>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="add-emp-section">
            
            <a
              href="#"
              class="btn btn-success btn-add-emp"
              data-bs-toggle="modal"
              data-bs-target="#addModal"
              ><i class="fas fa-plus"></i> Add {{ title }}</a
            >
          </div>
        </div>
      </div>


      <!-- /Search Filter -->

      <div class="row">
        <div class="col-md-12">
         <table id="partnersTable" class="display table table-striped custom-table" style="width:100%">
      <thead>
        <tr>
          <th>DMS ID</th>
          <th>Name</th>
          <th>Partner</th>
          <th>Email</th>
          <th>Dealer ID</th>
          <th>Store Name</th>
          <th>Action</th>




            
        </tr>
      </thead>
    </table>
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
                      >Full Name<span class="text-danger">*</span></label
                    >
                    <input
                      type="text"
                      @input="errors.name = null"
                      v-model="name"
                      class="form-control"
                    />
                    
                    <p class="text-danger mt-1" v-if="errors.name">
                      {{ errors.name[0] }}
                    </p>


                  </div>


                   

                </div>

               <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Email</label
                    >
                    <input
                      type="email"
                      @input="errors.email = null"
                      v-model="email"
                      class="form-control"
                    />
                    
                    <p class="text-danger mt-1" v-if="errors.email">
                      {{ errors.email[0] }}
                    </p>


                  </div>


                   

                </div>

                 <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Store Name<span class="text-danger">*</span></label
                    >
                    <input
                      type="text"
                      @input="errors.dms_org_name = null"
                      v-model="dms_org_name"
                      class="form-control"
                    />
                    
                    <p class="text-danger mt-1" v-if="errors.dms_org_name">
                      {{ errors.dms_org_name[0] }}
                    </p>


                  </div>


                   

                </div>


              <div class="col-md-6">

                   <label class="col-form-label"
                      >District<span class="text-danger">*</span></label
                    >
                <div class="form-group mb0 ">
                  <select v-model="dms_district" class="form-control form-select">
                    <option disabled  value="">Select District</option>
                    <option v-for="district in dist_infos" :key="district" :value="district.dist_name" >{{ district.dist_name }}</option>



              
                  </select>

                       <p class="text-danger mt-1" v-if="errors.dms_district">
                      {{ errors.dms_district[0] }}
                    </p>
            
            
                </div>
              </div>

                 <div class="col-md-6">

                   <label class="col-form-label"
                      >Role<span class="text-danger">*</span></label
                    >
                <div class="form-group mb0 ">
                  <select  @change="errors.role_id=''"  v-model="role_id" class="form-control form-select">
                    <option disabled value="" >Select Role</option>
                    <option  v-for="role in roles" :key="role.id" :value="role.id"  >{{ role.name }}</option>
                  </select>
            
                </div>

                 <p class="text-danger mt-1" v-if="errors.role_id">
                      {{ errors.role_id[0] }}
                    </p>

              </div>



                 <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Mobile<span class="text-danger">*</span></label
                    >
                    <input
                      type="text"
                      @input="errors.dms_phone = null"
                      v-model="dms_phone"
                      class="form-control"
                    />
                    
                    <p class="text-danger mt-1" v-if="errors.dms_phone">
                      {{ errors.dms_phone[0] }}
                    </p>


                  </div>


                   

                  </div>

                     <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label"
                      >DMS ID<span class="text-danger">*</span></label
                    >
                    <input
                      type="text"
                      @input="errors.dms_id = null"
                      v-model="dms_id"
                      class="form-control"
                    />
                    
                    <p class="text-danger mt-1" v-if="errors.dms_id">
                      {{ errors.dms_id[0] }}
                    </p>


                  </div>


                   

                </div>

                 <div class="col-md-6">

                   <label class="col-form-label"
                      >Bank Name<span class="text-danger">*</span></label
                    >
                <div   class="form-group mb0 ">
                  <select @change="getBranchlist($event.target.value)" v-model="selected_bank_name" class="form-control form-select">
                    <option disabled value="" >Select bank</option>
                    <option v-for="bank_info in bank_infos" :key="bank_info" :value="bank_info.bank_name" >{{ bank_info.bank_name }}</option>
           
                  </select>


                      <p class="text-danger mt-1" v-if="errors.dms_bank_name">
                      {{ errors.dms_bank_name[0] }}
                    </p>
            
                </div>
              </div>

               <div class="col-md-6">

                   <label class="col-form-label"
                      >Branch Name<span class="text-danger">*</span></label
                    >
                <div   class="form-group mb0 ">
                  <select  @change="showRoutigNumber" v-model="selected_branch" class="form-control form-select">
                    <option disabled value="" >Select Branch</option>
                    <option v-for="branch_info in branch_infos" :key="branch_info" :value="branch_info" >{{ branch_info.branch_name }}</option>
           
                  </select>


                      <p class="text-danger mt-1" v-if="errors.dms_bank_branch">
                      {{ errors.dms_bank_branch[0] }}
                    </p>
            
                </div>
              </div>



                       <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Bank Account Title<span class="text-danger">*</span></label
                    >
                    <input
                      type="text"
                      @input="errors.dms_bank_account_title = null"
                      v-model="dms_bank_account_title"
                      class="form-control"
                    />
                    
                    <p class="text-danger mt-1" v-if="errors.dms_bank_account_title">
                      {{ errors.dms_bank_account_title[0] }}
                    </p>


                  </div>


                   

                </div>


                    <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Bank Account Number<span class="text-danger">*</span></label
                    >
                    <input
                      type="number"
                      @input="errors.dms_bank_account = null"
                      v-model="dms_bank_account"
                      class="form-control"
                    />
                    
                    <p class="text-danger mt-1" v-if="errors.dms_bank_account">
                      {{ errors.dms_bank_account[0] }}
                    </p>


                  </div>


                   

                </div>


        


                 <div class="col-md-12">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Address<span class="text-danger">*</span></label
                    >
                    <input
                      type="text"
                      @input="errors.dms_address = null"
                      v-model="dms_address"
                      class="form-control"
                    />
                    
                    <p class="text-danger mt-1" v-if="errors.dms_address">
                      {{ errors.dms_address[0] }}
                    </p>


                  </div>


                   

                </div>

                  <div class="col-md-12">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Remark<span class="text-danger">*</span></label
                    >
                    <input
                      type="text"
                      @input="errors.dms_remark = null"
                      v-model="dms_remark"
                      class="form-control"
                    />
                    
                    <p class="text-danger mt-1" v-if="errors.dms_remark">
                      {{ errors.dms_remark[0] }}
                    </p>


                  </div>


                   

                </div>


                  
 



 



              
                <!-- <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label">Icon</label>
                    <input
                    
                      type="file"
                      @change="handleFileUpload"
                      @input="errors.brand_icon = null"
                      class="form-control "
                    />
                    <p class="text-danger mt-1" v-if="errors.brand_icon">
                      {{ errors.brand_icon[0] }}
                    </p>

                     <img :src="brand_icon" alt="" style="height: 100x; width: 100px;" />

                     <i @click.prevent="brand_icon=''" v-if="brand_icon" class='fas fa-trash-alt'></i>

                  </div>
                </div> -->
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
    <div id="editModal" class="modal custom-modal fade" role="dialog">
       <div class="modal-dialog modal-dialog-centered modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Edit {{ title }}</h5>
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
                <div class="col-md-12">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Full Name<span class="text-danger">*</span></label
                    >
                    <input
                      type="text"
                      @input="errors.name = null"
                      v-model="dms.dms_name"
                      class="form-control"
                    />
                    
                    <p class="text-danger mt-1" v-if="errors.name">
                      {{ errors.name[0] }}
                    </p>


                  </div>


                   

                </div>

            

                 
             
            

              
 


              


                <div class="col-md-6">

                   <label class="col-form-label"
                      >Bank Name<span class="text-danger">*</span></label
                    >
                <div   class="form-group mb0 ">
                  <select @change="getBranchlist($event.target.value)" v-model="dms.dms_bank_name" class="form-control form-select">
                    <option disabled value="" >Select bank</option>
                    <option v-for="bank_info in bank_infos" :key="bank_info" :value="bank_info.bank_name" >{{ bank_info.bank_name }}</option>
           
                  </select>


                      <p class="text-danger mt-1" v-if="errors.dms_bank_name">
                      {{ errors.dms_bank_name[0] }}
                    </p>
            
                </div>
              </div>

               <div class="col-md-6">

                   <label class="col-form-label"
                      >Branch Name<span class="text-danger">*</span></label
                    >
                <div   class="form-group mb0 ">
                  <select  @change="changeRoutigNumber($event.target.value)" v-model="dms.dms_bank_branch" class="form-control form-select">
                    <option disabled value="" >Select Branch</option>
                    <option v-for="branch_info in branch_infos" :key="branch_info" :value="branch_info.branch_name" >{{ branch_info.branch_name }}</option>
           
                  </select>


                      <p class="text-danger mt-1" v-if="errors.dms_bank_branch">
                      {{ errors.dms_bank_branch[0] }}
                    </p>
            
                </div>
              </div>



                       <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Bank Account Title<span class="text-danger">*</span></label
                    >
                    <input
                      type="text"
                      @input="errors.dms_bank_account_title = null"
                      v-model="dms.dms_bank_account_title"
                      class="form-control"
                    />
                    
                    <p class="text-danger mt-1" v-if="errors.dms_bank_account_title">
                      {{ errors.dms_bank_account_title[0] }}
                    </p>


                  </div>


                   

                </div>


                    <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Bank Account Number<span class="text-danger">*</span></label
                    >
                    <input
                      type="number"
                      @input="errors.dms_bank_account = null"
                      v-model="dms.dms_bank_account"
                      class="form-control"
                    />
                    
                    <p class="text-danger mt-1" v-if="errors.dms_bank_account">
                      {{ errors.dms_bank_account[0] }}
                    </p>


                  </div>


                   

                </div>


        


             

                  <div class="col-md-12">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Remark<span class="text-danger">*</span></label
                    >
                    <input
                      type="text"
                      @input="errors.dms_remark = null"
                      v-model="dms.dms_remark"
                      class="form-control"
                    />
                    
                    <p class="text-danger mt-1" v-if="errors.dms_remark">
                      {{ errors.dms_remark[0] }}
                    </p>


                  </div>


                   

                </div>


                  
 



 



              
                <!-- <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label">Icon</label>
                    <input
                    
                      type="file"
                      @change="handleFileUpload"
                      @input="errors.brand_icon = null"
                      class="form-control "
                    />
                    <p class="text-danger mt-1" v-if="errors.brand_icon">
                      {{ errors.brand_icon[0] }}
                    </p>

                     <img :src="brand_icon" alt="" style="height: 100x; width: 100px;" />

                     <i @click.prevent="brand_icon=''" v-if="brand_icon" class='fas fa-trash-alt'></i>

                  </div>
                </div> -->
              </div>

              <div class="submit-section">
                <button
                  class="btn btn-primary cancel-btn"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                >
                  Cancel
                </button>
                <button @click.prevent="update" class="btn btn-primary submit-btn">
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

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
import axios from "axios";
import DataTable from "datatables.net-vue3";
import DataTablesCore from "datatables.net-bs5";

import  $ from "jquery";


DataTable.use(DataTablesCore);

export default {
  data() {
    return {
      title: "Partner's User",
      errors: {},
      holidays: [],
      partners: [],
      brands: [],
      partner_users: [],

      selected_bank_name: "",
      selected_branch: {},
      selected_branch_name: {},

       selected_routing_number: "",

      token : JSON.parse(localStorage.getItem("user")).data.token,


       branch_infos: "",

       dist_infos: "",

       dms_district: "",

       dms :{},



      department: {},
      uuid: "",
      holiday: {}, 
      role_id: "",
      partner_uuid :"",
      roles: [],
      brand_icon: "",// Used for the edit form
      date: "",
      holiday_name: "",
      rate: "",
    };
  },
  methods: {
    list() {
      axios
        .get("/partner/user/by_partner/"+this.partner_uuid)
        .then((response) => {
          if (response) {
            const partner_users = response.data.data;
            this.partner_users = [];

            partner_users.forEach((partner_user) => {
              const uuid = partner_user.uuid; // Make sure the UUID is correctly retrieved here
              const phone = partner_user.phone;
              const name = partner_user.dms.dms_name;
              const partner = partner_user?.dms?.partner?.partner_name ?? null;
              const email = partner_user.dms.dms_email;
              const dms_id = partner_user.dms.dms_id;
              const org_name = partner_user.dms.dms_org_name;
           
                const action = `<a href='#' onclick='edit("${uuid}")' data-bs-toggle='modal' data-bs-target='#editModal'><i class='fas fa-pen'></i></a> 
                 `;
     

              this.partner_users.push([ phone,name, partner, email, dms_id,   org_name, action]);
            });
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

    handleFileUpload(event) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.brand_icon = reader.result;
      };
      reader.readAsDataURL(file);
    },


    add() {

      axios
          .post("partner/user", {
            name: this.name,
            user_name: this.user_name,
            dms_id: this.dms_id,
            type : "partner",
            email: this.email,
            dms_district: this.dms_district,
            dms_remark: this.dms_remark,
            dms_address: this.dms_address,
            partner_uuid: this.partner_uuid,
            dms_bank_name : this.selected_bank_name,
            dms_bank_account: this.dms_bank_account,
            dms_bank_branch: this.selected_branch_name,
            dms_bank_routing_no: this.selected_routing_number,
            dms_bank_account_title: this.dms_bank_account_title,
            dms_org_name: this.dms_org_name,
            dms_phone: this.dms_phone,
            role_id: this.role_id,
            password: "erd1234",
          })
          .then((response) => {
            if (response) {





              this.name = "";
              this.user_name = "";
              this.dms_id = "";
              this.email = "";
              this.dms_district = "";
              this.dms_remark = "";
              this.dms_address = "";
              this.dms_bank_account = "";
              this.dms_bank_branch = "";
              this.dms_org_name = "";
              this.dms_phone = "";
              this.role_id = "";

              

              
              
              this.list();

              $("#addModal .close").click();
            }
          })
          .catch((error) => {
            this.errors = error.response.data.errors;
          });

    
    },
  

     getroles() {
      axios
        .get("partner/role")
        .then((response) => {
          if (response) {
            this.roles = response.data.data;
      
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

      getPartners() {
      axios
        .get("/partner/partner")
        .then((response) => {
          if (response) {
            this.partners = response.data.data;
           
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },



    getBanklist() {
      axios
        .get("/partner/bank_info")
        .then((response) => {
          if (response) {
            this.bank_infos = response.data.data;
           
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },



    list2(){


    $('#partnersTable').DataTable({
    destroy: true,
    processing: true,
    serverSide: true,
    ajax: {
        url: 'https://erin-device-core-development.ghashful.com/api/v1/core/partner/user',
        type: 'GET',
        headers: {
            'Authorization': 'Bearer ' + this.token
    },
    },
    columns: [
        { data: 'dms.dms_id' },
        { data: 'dms.dms_name' },
        { data: 'dms.partner.partner_name' },
        { data: 'dms.dms_email' },
        { data: 'dms.dms_id' },
        { data: 'dms.dms_org_name' },
        

        {
    data: 'uuid',
    render: function(data) {
        return `
            <a href="#" 
               onclick="edit('${data}')" 
               data-bs-toggle="modal" 
               data-bs-target="#editModal">
               <i class="fas fa-pen"></i>
            </a>
        `;
    }
}


       
    ]
  });




    },
  




      getDistlist() {
      axios
        .get("/partner/dist_info")
        .then((response) => {
          if (response) {
            this.dist_infos = response.data.data;
           
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

    showRoutigNumber(){

      this.selected_routing_number = this.selected_branch.routing_no
      this.selected_branch_name = this.selected_branch.branch_name


   
      
    },

    changeRoutigNumber(brnach_name){


      this.selected_routing_number = this.branch_infos.find(b => b.branch_name === brnach_name)?.routing_no || null;
      this.selected_branch_name = brnach_name;
     


   
      
    },



    getBranchlist(bank_name) {

      
      axios
        .post("/partner/bank_info_branch", { bank_name: bank_name })
        .then((response) => {
          if (response) {
            this.branch_infos = response.data.data;
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

   


    delete_single() {
      axios
        .delete("/admin/holidays/" + this.uuid)
        .then((response) => {
          if (response) {
            $("#deleteModal .close").click();
            this.list();
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },
    edit(uuid) {
      axios
        .get("/partner/user/" + uuid)
        .then((response) => {
          if (response) {
            this.dms = response.data.data.dms;
            this.getBranchlist(this.dms.dms_bank_name);
            this.selected_branch_name = this.dms.dms_bank_branch;
            this.selected_routing_number = this.dms.dms_bank_routing_no;



          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

     update() {  
      axios
        .put("/partner/user/" + this.dms.uuid, {
          dms_name: this.dms.dms_name,
          dms_bank_name : this.dms.dms_bank_name,
          dms_bank_account: this.dms.dms_bank_account,
          dms_bank_branch: this.selected_branch_name,
          dms_bank_routing_no: this.selected_routing_number,
          dms_bank_account_title: this.dms.dms_bank_account_title,
          dms_remark: this.dms.dms_remark,



      })
        .then((response) => {
          if (response) {
            this.list2();
            $("#editModal .close").click();

          }
        })
        .catch((error) => {
          console.log(error);
        });
    },


    deletePopUp(uuid) {
      this.uuid = uuid;
    },
  },
  mounted() {

     if(JSON.parse(localStorage.getItem("user"))){

        this.partner_uuid=JSON.parse(localStorage.getItem("user")).data.more.partner_uuid
            

      }
    // this.name = JSON.parse(localStorage.getItem("user")).user.name;
    window.edit = this.edit;
    this.getroles();
    this.getBanklist();
    this.getDistlist();
    window.deletePopUp = this.deletePopUp;
    this.getPartners();
    this.list2();

    

},
};
</script>

<style>
@import "datatables.net-bs5";
</style>
