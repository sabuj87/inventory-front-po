<template>
  <div class="wrapper">
    <!-- Page Content -->
    <div class="content-wrapper p-4">
      <!-- Page Header -->
      <div class="row">
        <div class="col-md-12">
          <div class="page-head-box">
            <h3>Tenants</h3>
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb">
                <li class="breadcrumb-item">
                    <router-link :to="{ name: 'dashboard' }">
                  <a href="dashboard">Dashboard</a>
                   </router-link>
                </li>
                <li class="breadcrumb-item active" aria-current="page">
                  Tenants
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
                  placeholder="Tenant Name"
                />
              </div>
            </div>
            <div class="col-sm-6 col-md-3">
              <div class="form-group mb0">
                <input
                  type="text"
                  class="form-control"
                  placeholder="Tenant Email"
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
              ><i class="fas fa-plus"></i> Add Tenant</a
            >
          </div>
        </div>
      </div>


      <!-- /Search Filter -->

      <div class="row">
        <div class="col-md-12">
          <DataTable 
          :data="categories" 
          :options="dataTableOptions"
          class="table table-striped custom-table"
          ref="dataTable">
            <thead>
              <tr>
                <th>Tenant Name</th>
                <th>Subdomain</th>
                <th>Database</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody></tbody>
          </DataTable>
        </div>
      </div>
    </div>
    <!-- /Page Content -->

    <!-- Add Client Modal -->
    <div id="addModal" class="modal custom-modal fade" role="dialog">
      <div class="modal-dialog modal-dialog-centered modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Add Tenant</h5>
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
                      >Tenant Name<span class="text-danger">*</span></label
                    >
                
                        <input
                      type="text"
                      @input="errors.name = null"
                      v-model="name"
                      class="form-control"
                      placeholder="Enter tenant name"
                    />

                    <p class="text-danger mt-1" v-if="errors.name">
                      {{ errors.name[0] }}
                    </p>
                  </div>
                </div>
              
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Database<span class="text-danger">*</span></label
                    >
                
                        <input
                      type="text"
                      @input="errors.database = null"
                      v-model="database"
                      class="form-control"
                      placeholder="Enter database name"
                    />

                    <p class="text-danger mt-1" v-if="errors.database">
                      {{ errors.database[0] }}
                    </p>
                  </div>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label"
                      >Subdomain<span class="text-danger">*</span></label
                    >
                
                        <input
                      type="text"
                      @input="errors.subdomain = null"
                      v-model="subdomain"
                      class="form-control"
                      placeholder="Enter subdomain"
                    />

                    <p class="text-danger mt-1" v-if="errors.subdomain">
                      {{ errors.subdomain[0] }}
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
                <button @click.prevent="add" class="btn btn-primary submit-btn" :disabled="isSubmitting">
                  <span v-if="isSubmitting">
                    <i class="fas fa-spinner fa-spin mr-2"></i>
                    Submitting...
                  </span>
                  <span v-else>
                    Submit
                  </span>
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
            <h5 class="modal-title">Update Tenant</h5>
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
                      >Tenant Name<span class="text-danger">*</span></label
                    >
                    <input
                      type="text"
                      @input="errors.name = null"
                      v-model="tenant.name"
                      class="form-control"
                    />
                    <p class="text-danger mt-1" v-if="errors.name">
                      {{ errors.name[0] }}
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label">Tenant Email</label>
                    <input
                      type="email"
                      @input="errors.email = null"
                      v-model="tenant.email"
                      class="form-control"
                    />
                    <p class="text-danger mt-1" v-if="errors.email">
                      {{ errors.email[0] }}
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label">Tenant Phone</label>
                    <input
                      type="tel"
                      @input="errors.phone = null"
                      v-model="tenant.phone"
                      class="form-control"
                    />
                    <p class="text-danger mt-1" v-if="errors.phone">
                      {{ errors.phone[0] }}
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
                <button
                  @click.prevent="update"
                  class="btn btn-primary submit-btn"
                >
                  Submit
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
              <h3>Delete Tenant</h3>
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
  components: { DataTable },

  data() {
    return {
      title: "Tenants",
      errors: {},
      tenants: [],
      categories: [],
      uuid: "",
      tenant: {}, 
      name: "",
      database: "",
      subdomain: "",
      isSubmitting: false,
      dataTableOptions: {
        serverSide: true,
        processing: true,
        ajax: {
          url: process.env.VUE_APP_BASE_URL + 'tenant',
          type: 'GET',
          dataSrc: 'data',
          data: function(d) {
            return {
              draw: d.draw,
              start: d.start,
              length: d.length,
              search: {
                value: d.search.value,
                regex: d.search.regex
              }
            };
          },
          dataFilter: function(data) {
            const json = JSON.parse(data);
            return JSON.stringify(json);
          }
        },
        columns: [
          { data: 'name' },
          { data: 'subdomain' },
          { data: 'database' },
          { 
            data: 'status',
            render: function(data) {
              return data ? '<span class="badge badge-success">Active</span>' : '<span class="badge badge-danger">Inactive</span>';
            }
          },
          { 
            data: null,
            orderable: false,
            render: function(data, type, row) {
              const uuid = row.uuid || row.id;
              return `<a href='#' onclick='edit("${uuid}")' data-bs-toggle='modal' data-bs-target='#editModal'><i class='fas fa-pen'></i></a> 
                     <a href='#' onclick='deletePopUp("${uuid}")' data-bs-toggle='modal' data-bs-target='#deleteModal'><i class='ms-3 far fa-trash-alt'></i></a>`;
            }
          }
        ],
        order: [[0, 'asc']]
      }
    };
  },
  methods: {
    showSuccessToast() {
      // Create and show success toast
      const toast = document.createElement('div');
      toast.className = 'toast-success';
      toast.innerHTML = `
        <div class="toast-content">
          <i class="fas fa-check-circle"></i>
          <span>Tenant added successfully!</span>
        </div>
      `;
      
      // Add toast styles
      toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 9999;
        display: flex;
        align-items: center;
        min-width: 250px;
        animation: slideIn 0.3s ease-out;
      `;
      
      // Add content styles
      const toastContent = toast.querySelector('.toast-content');
      toastContent.style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
      `;
      
      // Add icon styles
      const icon = toast.querySelector('i');
      icon.style.cssText = `
        font-size: 18px;
      `;
      
      // Add animation keyframes
      const style = document.createElement('style');
      style.textContent = `
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOut {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
      
      // Add to body
      document.body.appendChild(toast);
      
      // Remove after 3 seconds
      setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
          document.body.removeChild(toast);
        }, 300);
      }, 3000);
    },

    add() {
      // Clear previous errors
      this.errors = {};
      
      // Set loading state
      this.isSubmitting = true;
      
      axios
        .post("/tenant", {
          name: this.name,
          database: this.database,
          subdomain: this.subdomain,
        })
        .then((response) => {
          if (response) {
            // Show success toast
            this.showSuccessToast();
            
            this.name = "";
            this.database = "";
            this.subdomain = "";
            
            // Refresh DataTable
            if (this.$refs.dataTable) {
              this.$refs.dataTable.DataTable.ajax.reload();
            }
            
            $("#addModal .close").click();
          }
        })
        .catch((error) => {
          if (error.response && error.response.data && error.response.data.errors) {
            this.errors = error.response.data.errors;
          } else {
            console.log(error);
          }
        })
        .finally(() => {
          // Reset loading state
          this.isSubmitting = false;
        });
    },
    update() {
      axios
        .put("/admin/tenants/" + this.tenant.uuid, {
          name: this.tenant.name,
          email: this.tenant.email,
          phone: this.tenant.phone,
        })
        .then((response) => {
          if (response) {
            this.list();
            $("#editModal .close").click();
          }
        })
        .catch((error) => {
          this.errors = error.response.data.errors;
        });
    },
    delete_single() {
      axios
        .delete("/admin/tenants/" + this.uuid)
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
        .get("/admin/tenants/" + uuid)
        .then((response) => {
          if (response) {
            this.tenant = response.data.data;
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
    // this.name = JSON.parse(localStorage.getItem("user")).user.name;
    window.edit = this.edit;
    window.deletePopUp = this.deletePopUp;
    // Initialize DataTable will be handled automatically by the component
  },
};
</script>

<style>
@import "datatables.net-bs5";
</style>
