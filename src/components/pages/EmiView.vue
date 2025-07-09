<template>
    <div class="wrapper">
      <!-- Preloader -->
      <!-- <div class="preloader flex-column justify-content-center align-items-center">
            <img class="animation__shake" src="dist/img/AdminLTELogo.png" alt="AdminLTELogo" height="60" width="60">
          </div> -->
  
      <!-- Content Wrapper. Contains page content -->
      <div class="content-wrapper bg-white">
        <!-- Content Header (Page header) -->
           <div class="content-header">
        <div class="container-fluid">
          <h3 class=" pc-bg text-white p-3 pl-3 title-round">Delivery Management</h3>

          <div class="row mb-2">
            <!-- /.col -->

            <!-- /.col -->
          </div>
          <!-- /.row -->
        </div>
        <!-- /.container-fluid -->
      </div>
        <!-- /.content-header -->
  
        <!-- Main content -->
        <section class="content">
          <div class="container-fluid">
            <div class="row">
              <div class="col-lg-12">
                <div class="card">
                
                  <!-- /.card-header -->
                  <div class="card-body">
                 
                    <DataTable
                      :data="applications"
                      class="display table table-striped table-bordered mt-2"
                    >
                      <thead style="font-size: 15px">
                        <tr>
                          <th>Application ID</th>
                          <th>Date</th>
                          <th>Loan Account No</th>
                          <th>User Ref No</th>
                          <th>Customer Name</th>
                          <th>Mobile</th>
                          <th>Device Name</th>
                          <th>Color/Verient</th>


                          <th>Status</th>

                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody style="font-size: 15px"></tbody>
                    </DataTable>
  
           
                  </div>
                  <!-- /.card-body -->
                  <div class="card-footer clearfix"></div>
                </div>
                <!-- /.card -->
  
                <!-- /.card -->
              </div>
            </div>
          </div>
        </section>
        <!-- /.content -->
      </div>
  
      <div
        class="modal fade"
        id="addModal"
        tabindex="-1"
        role="dialog"
        aria-labelledby="addModal"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-lg" role="document">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Add new EMI</h5>
              <button
                type="button"
                class="close"
                data-dismiss="modal"
                aria-label="Close"
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div class="modal-body">
              <form ref="addForm">
                <div class="row">
                  <div class="col-lg-6">
                    <div class="form-group">
                      <label style="font-size: 18px">EMI Tenure</label>
                      <input
                        type="text"
                        @input="errors.duration = null"
                        v-model="duration"
                        class="form-control"
                      />
                       <p class="text-danger mt-1" v-if="errors.duration">
                        {{ errors.duration[0] }}
                      </p>
                    </div>
                  </div>
                  <div class="col-lg-6">
                    <div class="form-group">
                      <label style="font-size: 18px">Interest Rate </label>
                      <input
                        type="text"
                        @input="errors.interest_rate = null"
                        v-model="interest_rate"
                        class="form-control"
                      />
                      <p class="text-danger mt-1" v-if="errors.interest_rate">
                        {{ errors.interest_rate[0] }}
                      </p>
                    </div>
                  </div>
                  <div class="col-lg-6">
                    <div class="form-group">
                      <label style="font-size: 18px">Process Fee </label>
                      <input
                        type="text"
                        v-model="process_fee"
                        class="form-control"
                      />
                      <p class="text-danger mt-1"></p>
                    </div>
                  </div>
  
                  <div class="col-lg-6">
                    <div class="form-group">
                      <label style="font-size: 18px">Down Payment</label>
                      <input
                        type="text"
                        v-model="down_payment"
                        class="form-control"
                      />
                      <p class="text-danger mt-1"></p>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn-pc-sm" data-dismiss="modal">
                Cancel
              </button>
              <button @click.prevent="addemi" type="button" class="btn-sc-sm">
                Add
              </button>
            </div>
          </div>
        </div>
      </div>
  
      <div
        class="modal fade"
        id="knox_Modal"
        tabindex="-1"
        role="dialog"
        aria-labelledby="editModal"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-lg" role="document">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Knox guard Activation</h5>
              <button
                type="button"
                class="close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
  
            <div class="modal-body">

              <div class="row">
                 
                <div class="col-lg-6">

                    <p style="font-size: 15px"  ><strong> Device Serial Number :</strong> {{ feedback.customer_name }}</p>
                    <input type="text" v-model="feedback.serial_number" class="form-control " />
             



                </div>


                 <div class="col-lg-6">

                    <p style="font-size: 15px"  ><strong> Knox Guard Serial Number :</strong> {{ feedback.customer_name }}</p>
                    <input type="text" v-model="feedback.serial_number" class="form-control " />
             



                </div>


                  <div class="col-lg-6 mt-2">

                    <p style="font-size: 15px"  ><strong> IMEI 1 :</strong> {{ feedback.customer_name }}</p>
                    <input type="text" v-model="feedback.serial_number" class="form-control " />
             



                </div>

                 <div class="col-lg-6 mt-2">

                    <p style="font-size: 15px"  ><strong> IMEI 2 :</strong> {{ feedback.customer_name }}</p>
                    <input type="text" v-model="feedback.serial_number" class="form-control " />
             



                </div>






              </div>

          


              

            
              <form  v-if="feedback.status==0" ref="addForm">
                <div class="row">
                  <div class="col-lg-12">
                    <div class="form-group">
                      <label style="font-size: 18px">Answer</label>
                      <textarea
                        height="100px"
                        type="text"
                        v-model="feedback.answer"
                        class="form-control"
                      ></textarea>
                      <p class="text-danger mt-1"></p>
                    </div>
                  </div>
      
                </div>
              </form>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn-pc-sm" data-bs-dismiss="modal">
                Cancel
              </button>
              <button   @click.prevent="updatefeedback(feedback.id)" type="button" class="btn-sc-sm">
                Update
              </button>
            </div>
          </div>
        </div>
      </div>
    

      
      <div
        class="modal fade"
        id="delivery_Modal"
        tabindex="-1"
        role="dialog"
        aria-labelledby="editModal"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-lg" role="document">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title"> Device Delivery</h5>
              <button
                type="button"
                class="close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
  
            <div class="modal-body">

              <div class="row">
                 
                <div class="col-lg-12">
                    

                    <p style="font-size: 20px"  ><strong> Delivery Info :</strong> </p>

                     <p style="font-size: 15px"  ><strong> ID :</strong> {{ delivery_info.application_id }} </p>

                  
                    <p style="font-size: 15px"  ><strong> Customer Name :</strong> {{ delivery_info.customer_name }} </p>
                    <p style="font-size: 15px"  ><strong> Mobile :</strong> {{ delivery_info.mobile }} </p>

                    <p style="font-size: 15px"  ><strong> Delivery Adress :</strong> {{ delivery_info.delivery_address }} </p>
                    
                </div>







              </div>

          


              

            
              <form  v-if="feedback.status==0" ref="addForm">
                <div class="row">
                  <div class="col-lg-12">
                    <div class="form-group">
                      <label style="font-size: 18px">Answer</label>
                      <textarea
                        height="100px"
                        type="text"
                        v-model="feedback.answer"
                        class="form-control"
                      ></textarea>
                      <p class="text-danger mt-1"></p>
                    </div>
                  </div>
      
                </div>
              </form>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn-pc-sm" data-bs-dismiss="modal">
                Cancel
              </button>
              <button   @click.prevent="updatefeedback(feedback.id)" type="button" class="btn-sc-sm">
                Update
              </button>
            </div>
          </div>
        </div>
      </div>

      



  
      
    </div>
  </template>
  
  <script>
  import $ from "jquery";
  import axios from "axios";
  import DataTable from "datatables.net-vue3";
  import DataTablesCore from "datatables.net-bs5";
  DataTable.use(DataTablesCore);
  export default {
    components: { DataTable },
  
    data() {
      return {
        errors: {},
        feedbacks: [],
        tes_data: [],
        feedback: {},

        delivery_info: {},
        applications_raw_data: [],
        applications: [],

        application: {},

  
        emi: {},
        uuid: "",
      };
    },
    methods: {
      getApplications() {
      axios
        .get("/excel/application/by_status/10")
        .then((response) => {
          if (response) {
            this.applications = [];
            var applications = response.data.data;
            this.applications_raw_data = applications;
            for (var application of applications) {
              var uuid = application.uuid;

              var application_id = application.application_id;

              var product_selection_info = JSON.parse(application.product_selection_info);

              var color_name = product_selection_info.color.color_name;

              var variant_name = product_selection_info.specification.variant_name;



              var cv = color_name + " ," + variant_name;




              


              var loan_account_no = JSON.parse(application.loan_creation_details).loanaccno;
              var user_ref_no = application.user_ref_no;
            

              var customer_name = JSON.parse(application.customer.personal_information).name;
             
              var workflow = JSON.parse(application.workflow);


              var workflow_tcs = workflow.find((x) => x.activity == "TCSA Disbursed")
              

              var tcsa_time = workflow_tcs.time;


              var mobile = application.customer.phone;



              var splited = tcsa_time.split("T");

              var date = splited[0];

              var format_date = date.split("-");

              var year = format_date[0];
              var month = format_date[1];
              var day = format_date[2];

              var updated_date = day + "-" + month + "-" + year;

            


              var device_name= JSON.parse(application.product_info).phone_name;
              var status = application.status;
           
              var action =
                "<a href='#' class='btn  border '  onclick='showfeedback(" +
                '"' +
                uuid +
                '"' +
                ")' ' data-bs-toggle='modal' data-bs-target='#knox_Modal'><i style='height: 20px;width:20px;margin-left: 5px;margin-top: 5px;' class='icon icon-kn  sc '></i></a>  <a href='#' class='btn  border '  onclick='showApplication(" +
                '"' +
                application_id +
                '"' +
                ")' ' data-bs-toggle='modal' data-bs-target='#delivery_Modal'><i style='height: 20px;margin-left: 5px;margin-top: 5px;' class='icon icon-delivery  sc '></i></a> ";
              this.applications.push([
                application_id,
                updated_date,
                loan_account_no,
                user_ref_no,
                customer_name,
                mobile,
                device_name,
                cv,
                status,
                action,
              ]);
            }
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },
      showfeedback(id) {
        axios
          .get("/feedback/"+id)
          .then((response) => {
            if (response) {
              this.feedback = response.data.data;
            }
          })
          .catch((error) => {
            this.errors = error.response.data.errors;
          });
      },

      showApplication(application_id){


        this.application = this.applications_raw_data.find((x) => x.application_id == application_id);

        if(this.application){
          this.delivery_info = {

            customer_name : JSON.parse(this.application.customer.personal_information).name,
            mobile : this.application.customer.phone,
            application_id: application_id,
            delivery_address : JSON.parse(this.application.customer.delivery_information).full_address

          }
        }

      },
   
      updatefeedback(id) {
        axios
          .put("/feedback/" + id, {
  
            answer: this.feedback.answer,
            status : 1
          
          })
          .then((response) => {
            if (response) {
              this.getfeedback();
  
              $("#editModal .close").click();
            }
          })
          .catch((error) => {
            console.log(error);
          });
      },
    },
    mounted: function () {
      this.getApplications();
      window.showfeedback = this.showfeedback;
      window.showApplication = this.showApplication;
    },
  };
  </script>
  
  <style>
  @import "datatables.net-bs5";
  </style>
  