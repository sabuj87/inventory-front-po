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
                  Holidays
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </div>
      <!-- /Page Header -->

      <!-- Search Filter -->
      <div class="row filter-row">
        <div class="col-md-6">
          <div class="row">
            <div class="col-sm-6 col-md-3">
              <div class="form-group mb0">
                <input
                  type="text"
                  class="form-control"
                  placeholder="Holiday Name"
                />
              </div>
            </div>
            <div class="col-sm-6 col-md-3">
              <div class="form-group mb0">
                <input
                  type="text"
                  class="form-control"
                  placeholder="Holiday Date"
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
        <div class="col-md-6">


           
          <div class="add-emp-section">


             <button @click.prevent="changeTab('product')" :class="{ 'btn btn-primary submit-btn': product_active , 'btn btn-primary cancel-btn': !product_active  }"  >
              Products
            </button>

                <button  @click.prevent="changeTab('color_verient')" :class="{ 'btn btn-primary submit-btn': color_verient_active , 'btn btn-primary cancel-btn': !color_verient_active  }" class="ms-2" >
             Color 
            </button>


             <a
              v-if="color_verient_active"
              href="#"
              class="btn btn-success btn-add-emp"
              data-bs-toggle="modal"
              data-bs-target="#addColorModal"
              ><i class="fas fa-plus"></i> Add Color</a
            >
            
            <a
              v-if="product_active"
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


         <div v-if="product_active" class="row">
              <div class="col-lg-12">
                <div class="">

                
                  <!-- /.card-header -->
                  <div class="">
                 
                   <DataTable
                    :data="products"
                    class="display table table-striped table-bordered mt-2"
                  >
                    <thead style="font-size: 15px">
                      <tr>
                        <th>Product ID</th>
                        <th>Product Name</th>
                        <th>Model</th>
                        <th>Specification</th>
                        <th>Color</th>
                        <th>Stock Status</th>
                        <th>Price</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody style="font-size: 15px"></tbody>
                  </DataTable>
  
           
                  </div>
                  <!-- /.card-body -->
                </div>
                <!-- /.card -->
  
                <!-- /.card -->
              </div>


          </div>


          <div v-if="color_verient_active" class="row">
              <div class="col-lg-12">
                <div >

             
                
                  <!-- /.card-header -->
                  <div class="">
                 
                  <DataTable
                    :data="color_data"
                    class="display table table-striped table-bordered mt-2"
                  >
                    <thead style="font-size: 15px">
                      <tr>
                        <th>ID</th>
                        <th>Colors Code</th>
                        <th>Colors Name</th>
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
    <!-- /Page Content -->

    
   

      <div id="addColorModal" class="modal custom-modal fade" role="dialog">
      <div class="modal-dialog modal-dialog-centered modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Add Color</h5>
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
                <div class="col-lg-6">
                  <div class="form-group">
                    <label style="font-size: 18px">Color Code</label>
                    <input
                      type="text"
                      @input="errors.color_code = null"
                      v-model="color_code"
                      class="form-control"
                    />
                     <p class="text-danger mt-1" v-if="errors.color_code">
                      {{ errors.color_code[0] }}
                    </p>
                  </div>
                </div>
                <div class="col-lg-6">
                  <div class="form-group">
                    <label style="font-size: 18px">Color Name</label>
                    <input
                      type="text"
                      @input="errors.color_name = null"
                      v-model="color_name"
                      class="form-control"
                    />
                    <p class="text-danger mt-1" v-if="errors.color_name">
                      {{ errors.color_name[0] }}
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
                <button @click.prevent="addcolor" class="btn btn-primary submit-btn">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>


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
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Product ID</label>
                    <input
                      id="product_id"
                      type="text"
                      @input="clearError('product_id')"
                      v-model="product_id"
                      class="form-control"
                    />
                  </div>
                </div>
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Product Name</label>
                    <input
                      id="phone_name"
                      type="text"
                      @input="clearError('phone_name')"
                      v-model="phone_name"
                      class="form-control"
                    />
                  </div>
                </div>
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Model</label>
                    <input id ="model" type="text"  @input="clearError('model')" v-model="model" class="form-control" />
                  </div>
                </div>

                <div class="col-lg-4">
                  <!-- Dropdown to select colors -->
                  <div class="form-group">
                    <label style="font-size: 18px">Color</label>
                    <select
                      id="color"

                    
                      v-model="selectedColor"
                      class="form-control"
                      @change="addColor"
                    >
                      <option disabled value="">Select an option</option>
                      <option
                        v-for="color in colors"
                        :key="color.id"
                        :value="color.id"
                      >
                        {{ color.color_name }}
                      </option>
                    </select>
                  </div>

                  <!-- Display selected colors with a preview -->
                  <div v-if="selectedColors!=null && selectedColors.length>0" class="mt-2">
                    <p>Selected Colors:</p>
                    <div class="selected-color-preview">
                      <span
                        v-for="colorId in selectedColors"
                        :key="colorId"
                        :style="{
                          backgroundColor: getColorById(colorId).color_code,
                          // padding: '5px',
                          marginRight: '5px',
                          marginBottom: '8px',
                          color: 'white',
                          borderRadius: '5px',
                          display: 'inline-flex',
                          alignItems: 'center',
                        }"
                      >
                        <!-- Color preview (a small circle of the selected color) -->
                        <span
                          :style="{
                            backgroundColor: getColorById(colorId).color_code,
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            display: 'inline-block',
                            marginRight: '5px',
                          }"
                        ></span>
                        <!-- Color name -->
                        {{ getColorById(colorId).color_name }}

                        <!-- Remove button -->
                        <button
                          @click="removeColor(colorId)"
                          style="
                            margin-left: 10px;
                            color: white;
                            background: transparent;
                            border: none;
                            font-weight: bold;
                            cursor: pointer;
                          "
                        >
                          &times;
                        </button>
                      </span>
                    </div>
                  </div>

                   <p id="selectedColor" class="text-danger mt-1" ></p>

                </div>

                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Category</label>
                    <select  @change="clearError('category')" id="category" v-model="category.id" class="form-control">
                      <option disabled value="">Select an option</option>
                      <option disabled v-for="category in categories" :key="category.id" :value="category.id" >{{ category.name }}</option>
                    </select>
                  </div>
                </div>

                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Brand</label>
                    <select id="brand" @change="clearError('brand')" v-model="brand.id" class="form-control ">
                      <option disabled value="">Select an option</option>
                      <option disabled v-for="brand in brands" :key="brand.id" :value="brand.id" >{{ brand.name }}</option>
                    </select>
                  </div>
                </div>



                  <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Stock Status</label>
                    <select id="selectedStock" @change="clearError('selectedStock')" v-model="selectedStock" class="form-control">
                      <option disabled value="">Select an option</option>
                      <option selected value="1">Stock In</option>
                      <option value="2">Stock Out</option>
                    </select>
                  </div>
                </div>


                

               
           

                <div class="col-lg-12">
                  <div class="form-group">
                    <label style="font-size: 18px">Description</label>

                    <quill-editor id="description"   @change="clearError('description')" style="height: 200px"    v-model:value="description" :options="editorOptions" />

                    <p id="description" class="text-danger mt-1"></p>
                  </div>
                </div>

                 <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Varient</label>
                    <input
                      id="varient"
                      type="text"
                      
                      @input="clearError('varient')"
                      v-model="newItem.varient"
                      class="form-control"
                    />
                  </div>
                </div>

                <!-- Base Price -->
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Base Price</label>
                    <input
                     id="basePrice"
                      type="text"
                      @input="clearError('basePrice')"
                      v-model="newItem.basePrice"
                      class="form-control"
                    />
                    <p class="text-danger mt-1"></p>
                  </div>
                </div>

                <!-- Promotion Price -->
                <div class="col-lg-3">
                  <div class="form-group">
                    <label style="font-size: 18px">Promotion Price</label>
                    <input
                      id="promotionPrice"
                      type="text"
                      @input="clearError('promotionPrice')"
                      v-model="newItem.promotionPrice"
                      class="form-control"
                    />
                    <p class="text-danger mt-1"></p>
                  </div>
                </div>

                <!-- Add Button -->
                <div class="col-1 pt-2">
                  <button
                   id="addVariantBtn"
                    @click="addSpecification"
                    type="button"
                    class="btn btn-default  btn-sm mt-4 mb-4"
                  >
                    <i class="fas fa-plus"></i>
                  </button>
                </div>
                <p id="specifications" class="text-danger "></p>


                <div
                  v-if="specifications.length > 0"
                  style="max-height: 400px; overflow-y: auto"
                > 
               

                  <table class="table text-center table-bordered">
                    <thead>
                      <tr>
                        <th style="width: 10px">#</th>
                        <th>Varient</th>
                        <th>Base Price</th>
                        <th>Promotion Price</th>
                        <th>Actions</th>
                        <!-- New Actions Column -->
                      </tr>
                    </thead>
                    <tbody>
                      <tr
                        v-for="(specification, index) in specifications"
                        :key="index"
                      >
                        <td>{{ index + 1 }}</td>
                        <td>{{ specification.variant_name }}</td>
                        <td>{{ specification.basePrice }}</td>
                        <td>{{ specification.promotionPrice }}</td>
                        <td>
                          <!-- Delete Button -->
                          <button
                            id="addVariantBtn"
                            @click="deleteSpecification(index)"
                            type="button"
                            class="btn  btn-sm btn-danger"
                          >
                            <i class="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>


                  
                </div>

                <div class="col-lg-8">
                  <div class="form-group">

                    <label style="font-size: 18px">Upload Images</label>
                    <input
                      type="file"
                      id="imageUpload"
                      class="form-control "
                      multiple
                      accept="image/*"
                      @change="handleFileSelect"
                    />

                   <p id="images" class="text-danger "></p>

                    <div
                      v-if="imagePreviews.length > 0"
                      class="mt-2 d-flex flex-wrap"
                    >
                      <div
                        v-for="(image, index) in imagePreviews"
                        :key="index"
                        class="image-container"
                      >
                        <img
                          :src="image"
                          alt="Image Preview"
                          class="image-preview"
                        />
                        <button
                          @click="removeImage(index)"
                          class="btn btn-danger btn-sm remove-button"
                        >
                          &times;
                        </button>
                      </div>
                    </div>
                    <p id="fileNames" class="text-info mt-1"></p>
                    <p class="text-danger mt-1"></p>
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
                <button @click.prevent="addproduct" class="btn btn-primary submit-btn">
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
            <h5 class="modal-title">Update {{ title }}</h5>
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
                      >Date<span class="text-danger">*</span></label
                    >
                    <input
                      type="date"
                      @input="errors.date = null"
                      v-model="holiday.date"
                      class="form-control"
                    />
                    <p class="text-danger mt-1" v-if="errors.date">
                      {{ errors.date[0] }}
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label">Holiday name</label>
                    <input
                      type="text"
                      @input="errors.holiday_name = null"
                      v-model="holiday.holiday_name"
                      class="form-control"
                    />
                    <p class="text-danger mt-1" v-if="errors.holiday_name">
                      {{ errors.holiday_name[0] }}
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="col-form-label">Work Rate (ex:10%)</label>
                    <input
                      type="text"
                      @input="errors.rate = null"
                      v-model="holiday.rate"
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
import { Validator } from "@/other/Validator";

 import { quillEditor } from 'vue3-quill'
  import 'quill/dist/quill.core.css'
  import 'quill/dist/quill.snow.css'


import  $ from "jquery";


DataTable.use(DataTablesCore);

export default {
  components: { DataTable, quillEditor },
  data() {
    return {
      title: "Products",
      holidays: [],
      categories: [],
      department: {},
      holiday: {}, 
      category_icon: "",// Used for the edit form
      date: "",
      holiday_name: "",
      rate: "",

       feedback: {},
        product_active : true,
        color_verient_active : false,
             selectedColor: "", 
      selectedColors: [], 

      selectedVariation: "",
      selectedStock: "",
     
      description: "",
      variations: [],
      colors: [],
      brands: [],
      partners: [],
   


      category_id: "",
      brand_id: "",
      partner_id: "",



      color_data: [],

      variations_data: [],

      color  :{},


       ram: "",
      rom: "",

      variation: {},

      productdetails: [],

      newItem: {
        varient: "",
        basePrice: "",
        promotionPrice: "",
      },
      specifications: [], 
      errors: {},
      products: [],
      tes_data: [],
      category : {},
      brand : {},

      partner : {},



      mod_variation: "",

      file_url: process.env.VUE_APP_FILE_URL_DMZ,

      existingImages: [], showProducts: {}, files: [], 
      imagePreviews: [], 
      currentImage: "",
        emi: {},
        uuid: "",









    };
  },
   methods: {


  clearError(field) {
      $("#" + field).removeClass("error-input");
     
    },
   
     changeTab(title) {
      if (title == "product") {

        this.product_active = true
        this.color_verient_active = false

      }

      if (title == "color_verient") {

        this.product_active = false
        this.color_verient_active = true
      
      }

    },


      delete_single_variation() {
      axios
        .delete("partner/productSpecification/" + this.uuid)
        .then((response) => {
          if (response) {
            this.getvariation();
            $("#delete_variation_Modal .close").click();
            
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },
    

    
    updatevariations(uuid) {
      // this.forupdateVariation(); 
      axios
        .put("partner/productSpecification/" + uuid, {
          ram: this.variation.ram,
          rom: this.variation.rom,
          // variation: this.variant_name,
          variant_name: this.mod_variation
          
        })
        .then((response) => {
          if (response) {
            this.getvariation();

            $("#edit_variation_Modal .close").click();
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },


    
    changeImage(newImagePath) {
      this.currentImage = this.file_url + newImagePath;
    },

  

    updateVariation() {
      this.mod_variation = `${this.ram}GB/${this.rom}GB`;
      
    },


    forupdateVariation() {
      this.mod_variation = `${this.variation.ram}GB/${this.variation.rom}GB`;
      
    },



  addVariation() {
      axios
        .post("partner/productSpecification", {
          ram: this.ram,
          rom: this.rom,
          variant_name: this.mod_variation,
        })
        .then((response) => {
          if (response) {
            // Reset the form and clear the inputs
            this.$refs.addForm.reset();
            this.ram = "";
            this.rom = "";
            this.variation = "";

            // Refresh the data if needed
            this.getvariation();
            $("#add_variation_Modal .close").click(); // Close modal
          }
        })
        .catch((error) => {
          // Handle validation errors from API
          if (error.response && error.response.data.errors) {
            this.errors = error.response.data.errors;
          } else {
            console.error("Something went wrong:", error);
          }
        });
    },

    showVariation(uuid) {
      axios
        .get("partner/productSpecification/" + uuid)
        .then((response) => {
          if (response) {
            this.variation = response.data.data;
            this.forupdateVariation();
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },



    addColor() {

      this.clearError('selectedColor')

      $("#color").removeClass("error-input");


      if (
        this.selectedColor &&
        !this.selectedColors.includes(this.selectedColor)
      ) {
        this.selectedColors.push(this.selectedColor); // Add selected color to the list
        this.selectedColor = ""; // Reset the dropdown
      }
    },

    // Method to remove a color from the selected colors array
    removeColor(colorId) {
      this.selectedColors = this.selectedColors.filter((id) => id !== colorId);
    },

    // Helper method to get color details by its ID
    getColorById(colorId) {
      return (
        this.colors.find((color) => color.id === colorId) || {
          color_name: "Unknown",
          color_code: "#000",
        }
      );
    },

   

    addSpecification() {
    
        this.clearError('specifications')

        var error = false


        if(this.newItem.varient==""){
          $("#varient").addClass("error-input");

          error = true

        }

        if(this.newItem.basePrice==""){
          $("#basePrice").addClass("error-input");
          error = true

        }

         if(this.newItem.promotionPrice==""){
          $("#promotionPrice").addClass("error-input");
          error = true

        }

        if(error){
          return false
        }else{


        this.specifications.push({
          id: 0,
          variant_name: this.newItem.varient,
          basePrice: this.newItem.basePrice,
          promotionPrice: this.newItem.promotionPrice,
        });



        }




      
      
      
    },

    deleteSpecification(index) {
      // Remove the specification from the array based on the index
      this.specifications.splice(index, 1);
    },

    handleFileSelect(event) {
      this.clearError('images')
      const newFiles = Array.from(event.target.files);
      this.files.push(...newFiles);

      // Generate previews for new files
      this.imagePreviews.push(
        ...newFiles.map((file) => URL.createObjectURL(file))
      );

      // Update file names display
      // const fileNames = this.files.map((file) => file.name).join(", ");
      // document.getElementById("fileNames").textContent =
      //   "Selected files: " + fileNames;
    },

    removeImage(index) {
      // Remove from new files and previews
      this.files.splice(index, 1);
      this.imagePreviews.splice(index, 1);

      // Update file names display
      // const fileNames = this.files.map((file) => file.name).join(", ");
      // document.getElementById("fileNames").textContent =
      //   "Selected files: " + fileNames;
    },

    removeExistingImage(index) {
      // Remove from existing images array
      this.existingImages.splice(index, 1);
    },

    getvariation() {
      axios
        .get("partner/productSpecification")
        .then((response) => {
          if (response) {
            this.variations = response.data.data;
            this.variations_data = [];

             for (var variation of this.variations) {
              var uuid = variation.uuid;
              var id = variation.id;
              var ram = variation.ram + "GB";
              var rom = variation.rom + "GB";
              var variant_name = variation.variant_name;
             
              var action =
                "<a href='#' onclick='showVariation(" +
                '"' +
                uuid +
                '"' +
                ")' ' data-bs-toggle='modal' data-bs-target='#edit_variation_Modal'><i class='icon icon-edit sc  '></i></a>   <a href='#' onclick='deletePopUp(" +
                '"' +
                uuid +
                '"' +
                ")' '  data-bs-toggle='modal' data-bs-target='#delete_variation_Modal'><i class='icon icon-delete text-red pc'></i></a> ";
              this.variations_data.push([
                id,
                ram,
                rom,
                variant_name,
                action,
              ]);
            }
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },
      

      addcolor() {
      axios
        .post("partner/productColor", {
          color_code: this.color_code,
          color_name: this.color_name,
         
        })
        .then((response) => {
          if (response) {
            this.$refs.addForm.reset();

            this.color_code = "";
            this.color_name = "";

            this.getcolor();
            $("#add_color_Modal .close").click();
          }
        })
        .catch((error) => {
          this.errors = error.response.data.errors;
        });
    },


    getcolor() {
      axios
        .get("partner/productColor")
        .then((response) => {
          if (response) {

            this.color_data = [];
            this.colors = [];
            this.colors = response.data.data;

            var colors = this.colors

            for (var color of colors) {

            var uuid = color.uuid;
            var id = color.id;
            var color_code = color.color_code;
            var color_name = color.color_name;
            
            var action =
              "<a href='#' onclick='showColor(" +
              '"' +
              uuid +
              '"' +
              ")' ' data-bs-toggle='modal' data-bs-target='#edit_color_Modal'><i class='fas fa-pen'></i></a>   <a href='#' onclick='deletePopUp(" +
              '"' +
              uuid +
              '"' +
              ")' '  data-bs-toggle='modal' data-bs-target='#delete_color_Modal'><i class='far fa-trash-alt'></i></a> ";
            this.color_data.push([
              id,
              color_code,
              color_name, 
              action,
            ]);
          }



             this.getproduct();



            
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },


     deletePopUp(uuid) {
      this.uuid = uuid;
    },


     delete_single() {
      axios
        .delete("partner/productColor/" + this.uuid)
        .then((response) => {
          if (response) {
            this.getcolor();
            $("#delete_color_Modal .close").click();
            
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

    /**
     * Fetches products from the server and updates the products array
     * @param {none} 
     * @returns {none}
     */
    
    
    showColor(uuid) {
      axios
        .get("partner/productColor/" + uuid)
        .then((response) => {
          if (response) {
            this.color = response.data.data;
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },
  
    updatecolor(uuid) {
      axios
        .put("partner/productColor/" + uuid, {

          color_code: this.color.color_code,
          color_name: this.color.color_name,
        })
        .then((response) => {
          if (response) {
            this.getcolor();

            $("#edit_color_Modal .close").click();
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



      getproduct() {
      axios
        .get("partner/" + this.partner.id + "/product")
        .then((response) => {
          if (response && response.data && response.data.data) {
            this.products = [];
            var products = response.data.data;

            for (var product of products) {
              var uuid = product.uuid;
              var product_id = product.product_identity;
              var phone_name = product.phone_name;
              var model = product.model;

              // Handle color(s)
            
              var colorIds = product.color ? JSON.parse(product.color) : [];
              var colorDisplay = colorIds.map((colorId) => {
                  var selectedColor = this.colors.find((c) => c.id == colorId);
                  return selectedColor
                    ? `<span style="background-color: ${selectedColor.color_code}; padding: 5px; margin-right: 5px; color: white; border-radius: 5px;">${selectedColor.color_name}</span>`
                    : "No Color";
                })
                .join("");

              // Stock status display
              var stockStatus =
                product.stock_status == "1"
                  ? '<span style="padding: 5px; color: green; border-radius: 5px;">Stock In</span>'
                  : '<span style="padding: 5px; color: red; border-radius: 5px;">Stock Out</span>';

              // Parse the specification field
              var specificationArray = product.specification
                ? JSON.parse(product.specification)
                : [];
              var specification =
                specificationArray.length > 0
                  ? specificationArray
                      .map((spec) => spec.variant_name)
                      .join(", ")
                  : "N/A";

              // Get basePrice
              var basePrice =
                specificationArray.length > 0
                  ? specificationArray.map((spec) => spec.basePrice).join(", ")
                  : "N/A";

              var action =
                "<a href='#' onclick='viewDetails(" +
                '"' +
                uuid +
                '"' +
                ")' data-bs-toggle='modal' data-bs-target='#view_product_Modal'><i class='fas fa-eye'></i></a> <a href='#' onclick='handleClick(" +
                '"' +
                uuid +
                '"' +
                ")' data-bs-toggle='modal' data-bs-target='#edit_product_Modal'><i class='fas fa-edit '></i></a>";

          

              // Push the product details to the products array
              this.products.push([
                product_id,
                phone_name,
                model,
                specification,
                colorDisplay,
                stockStatus,
                basePrice,
                action,
              ]);
            }
          }
        })
        .catch((error) => {
          console.error("Error fetching products:", error);
        });
    },

    addproduct() {

      var validator = new Validator();
      var error = validator.validated([
        { field: "product_id", value: this.product_id, type: "required" },
        { field: "phone_name", value: this.phone_name, type: "required" },
        { field: "model", value: this.model, type: "required" },
        { field: "description", value: this.description, type: "required" },
      ]);

       if( this.selectedColors.length == 0){


       $("#color").addClass("error-input");

        error = true
      }

      if( this.category.id == ""){


       $("#category").addClass("error-input");

        error = true
      }

       if( this.partner.id == ""){


      $("#partner").addClass("error-input");

        error = true
      }

      if( this.brand.id == ""){


       $("#brand").addClass("error-input");

        error = true
      }

      if( this.selectedStock == ""){


       $("#selectedStock").addClass("error-input");

        error = true
      }



      if( this.specifications.length == 0){

      

       $("#addVariantBtn").addClass("error-input");

        error = true
      }

      if( this.files.length == 0){


             $("#imageUpload").addClass("error-input");

             error = true

        
      }

      if (error) {
        console.log(error);
      } else {

      let formData = new FormData();
      formData.append("product_id", this.product_id);
      formData.append("phone_name", this.phone_name);
      formData.append("model", this.model);
      formData.append("category_id", this.category.id);
      formData.append("partner_id", this.partner.id);
      formData.append("brand_id", this.brand.id);
      if (this.selectedColors.length > 0) {
        formData.append("color", JSON.stringify(this.selectedColors));
      } else {
        formData.append("color", "[]"); 
      }

      formData.append("brand_name", this.brand_name);
      formData.append("stock_status", this.selectedStock);
      formData.append("description", this.description);

      formData.append("specification", JSON.stringify(this.specifications));

      if (this.files.length > 0) {
        for (let i = 0; i < this.files.length; i++) {
          formData.append("file_name[]", this.files[i]); // Use "file_name[]" for multiple files
        }
      }

      axios
        .post("partner/product", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })
        .then((response) => {
          if (response) {
            this.product_id = "";
            this.phone_name = "";
            this.model = "";
            this.selectedColors = []; 
            this.brand_name = "";
            this.selectedStock = "";
            this.description = "";
            this.specifications = [];
            this.files = [];
            this.imagePreviews = [];
            $("#addModal .close").click(); 
            this.getproduct();
          }
        })
        .catch((error) => {
          console.error("Error adding product:", error);
        });



      }


    
    },

    handleClick(uuid) {
      axios
        .get("partner/product/" + uuid)
        .then((response) => {
          if (response && response.data) {
            this.showProducts = response.data.data;
            this.selectedColors = JSON.parse(response.data.data.color || "[]"); // Assuming colors are stored as a JSON string
            this.specifications = response.data.data.specification
              ? JSON.parse(response.data.data.specification)
              : [];

            this.selectedStock = response.data.data.stock_status || "";
            this.description = response.data.data.description || "";

            this.existingImages = response.data.data.file || [];
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

        getCategories() {
      axios
        .get("/partner/category")
        .then((response) => {
          if (response) {
            this.categories = response.data.data;
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

     getBrands() {
      axios
        .get("/partner/brand")
        .then((response) => {
          if (response) {
            this.brands = response.data.data;
          
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },


    viewDetails(uuid) {
      axios
        .get("partner/product/" + uuid)
        .then((response) => {
          if (response) {
            this.productdetails = response.data.data;

            // Parse color if it's a JSON string
            if (this.productdetails.color) {
              this.productdetails.color = JSON.parse(this.productdetails.color);
            }

            // Parse the specification field
            if (this.productdetails.specification) {
              this.productdetails.specification = JSON.parse(
                this.productdetails.specification
              );
            }

            // Set the initial image URL from the product details
            if (
              this.productdetails.file &&
              this.productdetails.file.length > 0
            ) {
              this.currentImage = this.file_url + this.productdetails.file[0];
            }
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

 
    updateproduct() {
      if (this.showProducts.uuid) {

        
      let formData = new FormData();

      formData.append("product_identity", this.showProducts.product_identity);
      formData.append("phone_name", this.showProducts.phone_name);
      formData.append("model", this.showProducts.model);

      if (this.selectedColors.length > 0) {
        formData.append("color", JSON.stringify(this.selectedColors));
      } else {
        formData.append("color", "[]"); 
      }

      formData.append("brand_name", this.showProducts.brand_name);
      formData.append("stock_status", this.selectedStock);
      formData.append("description", this.showProducts.description);
      formData.append("specification", JSON.stringify(this.specifications));
      formData.append("_method", "PUT");


      if (this.files.length > 0) {
        for (let i = 0; i < this.files.length; i++) {
          formData.append("file_name[]", this.files[i]); // Use "file_name[]" for multiple files
        }
      }

      axios
        .post("partner/product/"+this.showProducts.uuid, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })
        .then((response) => {
          if (response) {
            this.product_id = "";
            this.phone_name = "";
            this.model = "";
            this.selectedColors = []; 
            this.brand_name = "";
            this.selectedStock = "";
            this.description = "";
            this.specification = [];
            this.files = [];
            this.imagePreviews = [];

            $("#addModal .close").click(); 
            this.getproduct();
          }
        })
        .catch((error) => {
          console.error("Error adding product:", error);
        });




      }
   
    },

   


   
   
    },
    mounted: function () {
      this.getcolor();
      this.getvariation();
      this.getBrands();
      this.getCategories();
      this.getPartners();


      window.handleClick = this.handleClick;
      window.viewDetails = this.viewDetails;
      window.showfeedback = this.showfeedback;
      window.showColor = this.showColor;
      window.deletePopUp = this.deletePopUp;
      window.showVariation = this.showVariation;

       if(JSON.parse(localStorage.getItem("user"))){

          var more=JSON.parse(localStorage.getItem("user")).data.more

          this.partner=more.partner
          this.category=more.partner.category
          this.brand=more.partner.brand
        
        
        }
   


    },
};
</script>

 <style>
@import "datatables.net-bs5";

/* .image-container {
  position: relative;
  margin-right: 10px;
  margin-bottom: 10px;
}

.image-preview {
  max-width: 200px;
  max-height: 200px;
}

.remove-button {
  position: absolute;
  top: 5px;
  right: 5px;
  background-color: red;
  color: white;
  border: none;
  font-size: 16px;
  cursor: pointer;
} */

.remove-button:hover {
  background-color: darkred;
}

.section-box {
  border: 1px solid #ddd;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 5px;
  background-color: #f9f9f9;
}

.section-heading {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 15px;
  color: #333;
  border-bottom: 2px solid #333;
  padding-bottom: 5px;
}

.section-box p {
  font-size: 16px;
  margin: 8px 0;
}

.border-left {
  border-left: 1px solid #ddd;
  padding-left: 20px;
}

.btn-pc-sm {
  background-color: #ff6f61;
  color: #fff;
  font-size: 16px;
}

.btn-sc-sm {
  background-color: #4caf50;
  color: #fff;
  font-size: 16px;
}

.btn-excel,
.btn-pdf {
  background-color: #2c6b2f; /* Excel button background color */
  color: white;
  border: none;
  padding: 10px 20px;
  margin-left: 10px;
  border-radius: 5px;
  display: flex;
  align-items: center;
}

.btn-pdf {
  background-color: #e53e3e; /* PDF button background color */
}

.btn-excel:hover,
.btn-pdf:hover {
  opacity: 0.9;
}

.btn-excel .fa-file-excel,
.btn-pdf .fa-file-pdf {
  font-size: 1.5rem; /* Custom size for icons */
  margin-right: 8px; /* Space between icon and text */
}

.product-image {
  height: 450; /* Maintain aspect ratio */
  width: auto;
}

.product-image-thumb.active {
  border: 2px solid blue; /* Highlight active thumbnail */
}

.image-container {
  margin-right: 10px;
  position: relative;
}

.image-preview {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border: 1px solid #ddd;
  padding: 5px;
}

.remove-button {
  position: absolute;
  top: 5px;
  right: 5px;
}

.product-image {
  max-width: 80%;
  height: auto;
  width: 100%;
  max-height: 500px;
}

.product-image-thumbs {
  -ms-flex-align: stretch;
  align-items: stretch;
  display: -ms-flexbox;
  display: flex;
  margin-top: 2rem;
}

/* .product-image-thumb {
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.075);
  border-radius: 0.25rem;
  background-color: #fff;
  border: 1px solid #dee2e6;
  display: -ms-flexbox;
  display: flex;
  margin-right: 1rem;
  max-width: 7rem;
  padding: 0.5rem;
}

.product-image-thumb img {
  max-width: 100%;
  height: auto;
  -ms-flex-item-align: center;
  align-self: center;
}

.product-image-thumb:hover {
  opacity: .5;
} */

/* .product-image,
.product-image-thumb img {
  width: 200px;  
  height: 200px;
  object-fit: cover;
}


.product-image-thumb {
  cursor: pointer; 
  margin-right: 5px; 
}

.product-image-thumb.active {
  border: 2px solid #007bff;
} */

.product-image-thumb img {
  width: 75px;
  height: 75px;
  object-fit: cover;
  border: 2px solid transparent;
  cursor: pointer;
}

.product-image-thumb.active img {
  border-color: #007bff;
}
</style>

