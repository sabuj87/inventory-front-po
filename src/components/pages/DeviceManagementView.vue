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
          <h3 class="pc-bg text-white p-3 pl-3 title-round">
            Device Management
          </h3>
          <div>
            <button
              @click.prevent="changeTab('product')"
              :class="{ 'btn-sc': product_active, 'btn-pc': !product_active }"
            >
              Applications
            </button>

            <button
              @click.prevent="changeTab('color_verient')"
              :class="{
                'btn-sc': color_verient_active,
                'btn-pc': !color_verient_active,
              }"
              class="ms-2"
            >
              Knox guard and Delivery
            </button>
          </div>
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
          <div v-if="product_active" class="row">
            <div class="col-lg-12">
              <div class="card">
                <div class="card-header">
                  <h3 class="card-title d-inline float-left text-black mt-2">
                    <strong>Applications</strong>
                  </h3>
          
                </div>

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

          <div v-if="color_verient_active" class="row">
            <div class="col-lg-6">
              <div class="card">
                <div class="card-header">
                  <h3 class="card-title d-inline float-left text-black mt-2">
                    <strong>Deliveries</strong>
                  </h3>
               
                </div>

                <!-- /.card-header -->
                <div class="card-body">
                  <DataTable
                    :data="deliveries"
                    class="display table table-striped table-bordered mt-2"
                  >
                    <thead style="font-size: 15px">
                      <tr>
                        <th>Sl</th>
                        <th>Application ID</th>
                        <th>Customer Name</th>
                        <th>Mobile</th>
                        <th>Delivery Address</th>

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

            <div class="col-lg-6">
              <div class="card">
                <div class="card-header">
                  <h3 class="card-title d-inline float-left text-black mt-2">
                    <strong>knox guard </strong>
                  </h3>
               
                </div>

                <!-- /.card-header -->
                <div class="card-body">
                  <DataTable
                    :data="knoxs"
                    class="display table table-striped table-bordered mt-2"
                  >
                    <thead style="font-size: 15px">
                      <tr>
                        <th>SL</th>
                        <th>Applicaton ID</th>
                        <th>Knox Serial Number</th>
                        <th>Phone Serial Number</th>
                        <th>Phone IMEI 1 </th>
                        <th>Phone IMEI 2 </th>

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

    <!-- Modal -->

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
      id="editModal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="editModal"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Feeback</h5>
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
            <p style="font-size: 15px">
              <strong> Customer Name :</strong> {{ feedback.customer_name }}
            </p>
            <p style="font-size: 15px">
              <strong> Mobile :</strong> {{ feedback.mobile }}
            </p>

            <p style="font-size: 15px">
              <strong> Time and Date :</strong> {{ feedback.created_at }}
            </p>

            <p style="font-size: 15px">
              <strong> Feedback :</strong> {{ feedback.question }}
            </p>

            <p v-if="feedback.status == 1" style="font-size: 15px">
              <strong> Answer :</strong>{{ feedback.answer }}
            </p>

            <p v-if="feedback.status == 1" style="font-size: 15px">
              <strong> Status :</strong> Answered
            </p>

            <p v-if="feedback.status == 0" style="font-size: 15px">
              <strong> Status :</strong> Not answered
            </p>

            <form v-if="feedback.status == 0" ref="addForm">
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
            <button
              v-if="feedback.status == 0"
              @click.prevent="updatefeedback(feedback.id)"
              type="button"
              class="btn-sc-sm"
            >
              Update
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      class="modal fade"
      id="add_product_Modal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="add_product_Modal"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Add New Product</h5>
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
            <form ref="addForm">
              <div class="row">
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Product ID</label>
                    <input
                      type="text"
                      @input="clearError('product_id')"
                      v-model="product_id"
                      class="form-control"
                    />
                    <p id="product_id" class="text-danger mt-1"></p>
                  </div>
                </div>
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Phone Name</label>
                    <input
                      type="text"
                      @input="clearError('phone_name')"
                      v-model="phone_name"
                      class="form-control"
                    />
                    <p id="phone_name" class="text-danger mt-1"></p>
                  </div>
                </div>
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Model</label>
                    <input
                      type="text"
                      @input="clearError('model')"
                      v-model="model"
                      class="form-control"
                    />
                    <p id="model" class="text-danger mt-1"></p>
                  </div>
                </div>

                <div class="col-lg-4">
                  <!-- Dropdown to select colors -->
                  <div class="form-group">
                    <label style="font-size: 18px">Color</label>
                    <select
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
                  <div v-if="selectedColors.length" class="mt-2">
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

                  <p id="selectedColor" class="text-danger mt-1"></p>
                </div>

                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Brand</label>
                    <input
                      type="text"
                      @input="clearError('brand_name')"
                      v-model="brand_name"
                      class="form-control"
                    />
                    <p id="brand_name" class="text-danger mt-1"></p>
                  </div>
                </div>

                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Stock Status</label>
                    <select
                      @change="clearError('selectedStock')"
                      v-model="selectedStock"
                      class="form-control"
                    >
                      <option disabled value="">Select an option</option>
                      <option selected value="1">Stock In</option>
                      <option value="2">Stock Out</option>
                    </select>
                    <p id="selectedStock" class="text-danger mt-1"></p>
                  </div>
                </div>

                <div class="col-lg-12">
                  <div class="form-group">
                    <label style="font-size: 18px">Description</label>

                    <quill-editor
                      @change="clearError('description')"
                      style="height: 200px"
                      v-model:value="description"
                      :options="editorOptions"
                    />

                    <p id="description" class="text-danger mt-1"></p>
                  </div>
                </div>

                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Specification</label>
                    <select
                      v-model="newItem.specification"
                      class="form-control"
                    >
                      <option disabled value="">Select an option</option>
                      <option
                        v-for="variation in variations"
                        :key="variation.id"
                        :value="variation"
                      >
                        {{ variation.variant_name }}
                      </option>
                    </select>
                    <p class="text-danger mt-1"></p>
                  </div>
                </div>

                <!-- Base Price -->
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Base Price</label>
                    <input
                      type="text"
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
                      type="text"
                      v-model="newItem.promotionPrice"
                      class="form-control"
                    />
                    <p class="text-danger mt-1"></p>
                  </div>
                </div>

                <!-- Add Button -->
                <div class="col-1 pt-2">
                  <button
                    @click="addSpecification"
                    type="button"
                    class="btn btn-sm mt-4 mb-4"
                  >
                    <i class="icon icon-plus sc"></i>
                  </button>
                </div>
                <p id="specifications" class="text-danger"></p>

                <div
                  v-if="specifications.length > 0"
                  style="max-height: 400px; overflow-y: auto"
                >
                  <table class="table text-center table-bordered">
                    <thead>
                      <tr>
                        <th style="width: 10px">#</th>
                        <th>Specification</th>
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
                            @click="deleteSpecification(index)"
                            type="button"
                            class="btn btn-sm"
                          >
                            <i class="icon icon-delete text-danger"></i>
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
                      class="form-control"
                      multiple
                      accept="image/*"
                      @change="handleFileSelect"
                    />

                    <p id="images" class="text-danger"></p>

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
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-pc-sm" data-bs-dismiss="modal">
              Cancel
            </button>
            <button @click.prevent="addproduct" type="button" class="btn-sc-sm">
              Add
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      class="modal fade"
      id="edit_product_Modal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="edit_product_Modal"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Edit Product</h5>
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
            <form ref="addForm">
              <div class="row">
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Product ID</label>
                    <input
                      type="text"
                      @input="clearError('product_id_edit')"
                      v-model="showProducts.product_identity"
                      class="form-control"
                    />
                    <p id="product_id_edit" class="text-danger mt-1"></p>
                  </div>
                </div>
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Phone Name</label>
                    <input
                      type="text"
                      @input="clearError('phone_name_edit')"
                      v-model="showProducts.phone_name"
                      class="form-control"
                    />

                    <p id="phone_name_edit" class="text-danger mt-1"></p>
                  </div>
                </div>
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Model</label>
                    <input
                      type="text"
                      @input="clearError('model_edit')"
                      v-model="showProducts.model"
                      class="form-control"
                    />
                    <p id="model_edit" class="text-danger mt-1"></p>
                  </div>
                </div>

                <div class="col-lg-4">
                  <!-- Dropdown to select colors -->
                  <div class="form-group">
                    <label style="font-size: 18px">Color</label>
                    <select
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
                  <div v-if="selectedColors.length" class="mt-2">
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
                          @click.prevent="removeColor(colorId)"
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
                </div>

                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Brand</label>
                    <input
                      type="text"
                      v-model="showProducts.brand_name"
                      class="form-control"
                    />
                    <p class="text-danger mt-1"></p>
                  </div>
                </div>

                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Stock Status</label>
                    <select v-model="selectedStock" class="form-control">
                      <option disabled value="">Select an option</option>
                      <option value="1">Stock In</option>
                      <option value="2">Stock Out</option>
                    </select>
                    <p class="text-danger mt-1"></p>
                  </div>
                </div>

                <div class="col-lg-12">
                  <div class="form-group">
                    <label style="font-size: 18px">Description</label>
                    <quill-editor
                      @change="clearError('showProducts.description')"
                      style="height: 200px"
                      v-model:value="description"
                      :options="editorOptions"
                    />

                    <p class="text-danger mt-1"></p>
                  </div>
                </div>

                <!-- <div class="col-lg-12">
                  <div class="form-group">
                    <label style="font-size: 18px">Description</label>
                    <ckeditor
                      style="height: 100px !important"
                      :editor="editor"
                      v-model="description"
                      :config="editorConfig"
                    ></ckeditor>
                    <p class="text-danger mt-1"></p>
                  </div>
                </div> -->

                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Specification</label>
                    <select
                      v-model="newItem.specification"
                      class="form-control"
                    >
                      <option disabled value="">Select an option</option>
                      <option
                        v-for="variation in variations"
                        :key="variation.id"
                        :value="variation"
                      >
                        {{ variation.variant_name }}
                      </option>
                    </select>
                    <p class="text-danger mt-1"></p>
                  </div>
                </div>

                <!-- Base Price -->
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Base Price</label>
                    <input
                      type="text"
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
                      type="text"
                      v-model="newItem.promotionPrice"
                      class="form-control"
                    />
                    <p class="text-danger mt-1"></p>
                  </div>
                </div>

                <!-- Add Button -->
                <div class="col-1 pt-2">
                  <button
                    @click="addSpecification"
                    type="button"
                    class="btn btn-default btn-sm mt-4 mb-4"
                  >
                    <i class="fas fa-plus"></i>
                  </button>
                </div>

                <div
                  v-if="specifications.length > 0"
                  style="max-height: 400px; overflow-y: auto"
                >
                  <table class="table text-center table-bordered">
                    <thead>
                      <tr>
                        <th style="width: 10px">#</th>
                        <th>Specification</th>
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
                            @click.prevent="deleteSpecification(index)"
                            type="button btn-sm"
                            class="btn"
                          >
                            <i class="icon icon-delete text-danger"></i>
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
                      class="form-control"
                      multiple
                      accept="image/*"
                      @change="handleFileSelect"
                    />

                    <!-- Image Preview Section -->
                    <div
                      v-if="
                        imagePreviews.length > 0 || existingImages.length > 0
                      "
                      class="mt-2 d-flex flex-wrap"
                    >
                      <!-- Preloaded Existing Images -->
                      <div
                        v-for="(image, index) in existingImages"
                        :key="'existing-' + index"
                        class="image-container"
                      >
                        <img
                          :src="file_url + image.path"
                          alt="Existing Image"
                          class="image-preview"
                        />
                        <button
                          @click.prevent="removeExistingImage(index)"
                          class="btn btn-danger btn-sm remove-button"
                        >
                          &times;
                        </button>
                      </div>
                      <!-- New Uploaded Image Previews -->
                      <div
                        v-for="(image, index) in imagePreviews"
                        :key="'new-' + index"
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
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-pc-sm" data-bs-dismiss="modal">
              Cancel
            </button>
            <button
              @click.prevent="updateproduct(showProducts.uuid)"
              type="button"
              class="btn-sc-sm"
            >
              Update
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      class="modal fade"
      id="add_color_Modal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="addModal"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Add New Color</h5>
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
            <form ref="addForm">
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
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-pc-sm" data-bs-dismiss="modal">
              Cancel
            </button>
            <button @click.prevent="addcolor" type="button" class="btn-sc-sm">
              Add
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      class="modal fade"
      id="edit_color_Modal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="editModal"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Update Color</h5>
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
            <form ref="addForm">
              <div class="row">
                <div class="col-lg-6">
                  <div class="form-group">
                    <label style="font-size: 18px">Color Code</label>
                    <input
                      type="text"
                      @input="errors.color_code = null"
                      v-model="color.color_code"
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
                      v-model="color.color_name"
                      class="form-control"
                    />
                    <p class="text-danger mt-1" v-if="errors.color_name">
                      {{ errors.color_name[0] }}
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-pc-sm" data-bs-dismiss="modal">
              Cancle
            </button>
            <button
              @click.prevent="updatecolor(color.uuid)"
              type="button"
              class="btn-sc-sm"
            >
              Update
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      class="modal fade"
      id="delete_color_Modal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="deleteModal"
      aria-hidden="true"
    >
      <div class="modal-dialog" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Delete Color</h5>
            <button
              type="button"
              class="close"
              data-bs-dismiss="modal"
              aria-label="Close"
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>

          <div class="modal-body text-center">
            <h6>Are you sure you want to delete this color?</h6>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-pc-sm" data-bs-dismiss="modal">
              Cancel
            </button>
            <button
              @click.prevent="delete_single"
              type="button"
              class="btn-sc-sm"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      class="modal fade"
      id="view_product_Modal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="viewModal"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-xl" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Product Details</h5>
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
            <!-- Default box -->
            <div class="card card-solid">
              <div class="card-body">
                <div class="row">
                  <div class="col-12 col-sm-6">
                    <!-- Main Product Image -->
                    <div
                      v-if="
                        productdetails &&
                        productdetails.file &&
                        productdetails.file.length > 0
                      "
                    >
                      <img
                        :src="file_url + productdetails.file[0].path"
                        class="product-image"
                        alt="Product Image"
                      />
                    </div>
                    <div v-else>
                      <p>No product image available</p>
                    </div>

                    <!-- Thumbnail Images -->
                    <div class="col-12 product-image-thumbs">
                      <div
                        v-if="
                          productdetails &&
                          productdetails.file &&
                          productdetails.file.length > 0
                        "
                        class="product-image-thumbs"
                      >
                        <div
                          v-for="(file, index) in productdetails.file"
                          :key="index"
                          class="product-image-thumb"
                          :class="{
                            active: currentImage === file_url + file.path,
                          }"
                          @click="changeImage(file.path)"
                        >
                          <img :src="file_url + file.path" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-12 col-sm-6">
                    <h3 class="my-3">
                      {{
                        productdetails.phone_name
                          ? productdetails.phone_name
                          : "N/A"
                      }}
                    </h3>
                    <p
                      v-html="
                        productdetails.description
                          ? productdetails.description
                          : 'N/A'
                      "
                    ></p>

                    <hr />
                    <h4>Available Colors</h4>

                    <p>
                      <template
                        v-if="
                          productdetails.color && productdetails.color.length
                        "
                      >
                        <span
                          v-for="(colorId, index) in productdetails.color"
                          :key="index"
                        >
                          <span v-if="colors.length > 0">
                            <!-- Find the color object using colorId -->
                            {{
                              colors.find((c) => c.id == colorId)?.color_name ||
                              "Unknown Color"
                            }}
                            <span v-if="index < productdetails.color.length - 1"
                              >,
                            </span>
                          </span>
                        </span>
                      </template>
                      <span v-else>N/A</span>
                    </p>
                    <!-- <div
                      class="btn-group btn-group-toggle"
                      data-toggle="buttons"
                    >
                      <label class="btn btn-default text-center active">
                        <input
                          type="radio"
                          name="color_option"
                          id="color_option_a1"
                          autocomplete="off"
                          checked
                        />
                        Green
                        <br />
                        <i class="fas fa-circle fa-2x text-green"></i>
                      </label>
                      <label class="btn btn-default text-center">
                        <input
                          type="radio"
                          name="color_option"
                          id="color_option_a2"
                          autocomplete="off"
                        />
                        Blue
                        <br />
                        <i class="fas fa-circle fa-2x text-blue"></i>
                      </label>
                      <label class="btn btn-default text-center">
                        <input
                          type="radio"
                          name="color_option"
                          id="color_option_a3"
                          autocomplete="off"
                        />
                        Purple
                        <br />
                        <i class="fas fa-circle fa-2x text-purple"></i>
                      </label>
                      <label class="btn btn-default text-center">
                        <input
                          type="radio"
                          name="color_option"
                          id="color_option_a4"
                          autocomplete="off"
                        />
                        Red
                        <br />
                        <i class="fas fa-circle fa-2x text-red"></i>
                      </label>
                      <label class="btn btn-default text-center">
                        <input
                          type="radio"
                          name="color_option"
                          id="color_option_a5"
                          autocomplete="off"
                        />
                        Orange
                        <br />
                        <i class="fas fa-circle fa-2x text-orange"></i>
                      </label>
                    </div> -->

                    <h3 class="my-3">Price</h3>
                    <div class="py-2">
                      <table class="table table-bordered">
                        <thead>
                          <tr>
                            <th>Specification</th>
                            <th>Base Price</th>
                            <th>Promotional Price</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr
                            v-for="(
                              spec, index
                            ) in productdetails.specification"
                            :key="index"
                          >
                            <td>{{ spec.variant_name }}</td>
                            <td>{{ spec.basePrice }}</td>
                            <td>{{ spec.promotionPrice }}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div class="row mt-4">
                  <nav class="w-100">
                    <div class="nav nav-tabs" id="product-tab" role="tablist">
                      <a
                        class="nav-item nav-link active"
                        id="product-desc-tab"
                        data-toggle="tab"
                        href="#product-desc"
                        role="tab"
                        aria-controls="product-desc"
                        aria-selected="true"
                        >Specification</a
                      >
                    </div>
                  </nav>
                  <div class="tab-content p-3" id="nav-tabContent">
                    <div
                      class="tab-pane fade show active"
                      id="product-desc"
                      role="tabpanel"
                      aria-labelledby="product-desc-tab"
                    >
                      <div class="section-box">
                        <!-- <h7 class="section-heading">Specification Details</h7> -->
                        <!-- <hr /> -->
                        <div class="row">
                          <div class="col-md-6">
                            <p><strong>Phone Name:</strong></p>
                            <p><strong>Model:</strong></p>
                            <p><strong>Brand:</strong></p>
                            <p><strong>RAM & ROM:</strong></p>
                            <p><strong>Colors:</strong></p>
                          </div>
                          <div class="col-md-6 border-left">
                            <p>
                              {{
                                productdetails.phone_name
                                  ? productdetails.phone_name
                                  : "N/A"
                              }}
                            </p>
                            <p>
                              {{
                                productdetails.model
                                  ? productdetails.model
                                  : "N/A"
                              }}
                            </p>
                            <p>Samsung</p>
                            <p>
                              <template
                                v-if="
                                  productdetails.specification &&
                                  productdetails.specification.length
                                "
                              >
                                <span
                                  v-for="(
                                    spec, index
                                  ) in productdetails.specification"
                                  :key="index"
                                >
                                  {{ spec.variant_name }}
                                  <span
                                    v-if="
                                      index <
                                      productdetails.specification.length - 1
                                    "
                                    >,
                                  </span>
                                </span>
                              </template>
                              <span v-else>N/A</span>
                            </p>

                            <p>
                              <template
                                v-if="
                                  productdetails.color &&
                                  productdetails.color.length
                                "
                              >
                                <span
                                  v-for="(
                                    colorId, index
                                  ) in productdetails.color"
                                  :key="index"
                                >
                                  <span v-if="colors.length > 0">
                                    <!-- Find the color object using colorId -->
                                    {{
                                      colors.find((c) => c.id == colorId)
                                        ?.color_name || "Unknown Color"
                                    }}
                                    <span
                                      v-if="
                                        index < productdetails.color.length - 1
                                      "
                                      >,
                                    </span>
                                  </span>
                                </span>
                              </template>
                              <span v-else>N/A</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <!-- <div
                      class="tab-pane fade"
                      id="product-comments"
                      role="tabpanel"
                      aria-labelledby="product-comments-tab"
                    >
                      Vivamus rhoncus nisl sed venenatis luctus. Sed condimentum
                      risus ut tortor feugiat laoreet. Suspendisse potenti.
                      Donec et finibus sem, ut commodo lectus. Cras eget neque
                      dignissim, placerat orci interdum, venenatis odio. Nulla
                      turpis elit, consequat eu eros ac, consectetur fringilla
                      urna. Duis gravida ex pulvinar mauris ornare, eget
                      porttitor enim vulputate. Mauris hendrerit, massa nec
                      aliquam cursus, ex elit euismod lorem, vehicula rhoncus
                      nisl dui sit amet eros. Nulla turpis lorem, dignissim a
                      sapien eget, ultrices venenatis dolor. Curabitur vel
                      turpis at magna elementum hendrerit vel id dui. Curabitur
                      a ex ullamcorper, ornare velit vel, tincidunt ipsum.
                    </div> -->
                    <!-- <div
                      class="tab-pane fade"
                      id="product-rating"
                      role="tabpanel"
                      aria-labelledby="product-rating-tab"
                    >
                      Cras ut ipsum ornare, aliquam ipsum non, posuere elit. In
                      hac habitasse platea dictumst. Aenean elementum leo augue,
                      id fermentum risus efficitur vel. Nulla iaculis malesuada
                      scelerisque. Praesent vel ipsum felis. Ut molestie, purus
                      aliquam placerat sollicitudin, mi ligula euismod neque,
                      non bibendum nibh neque et erat. Etiam dignissim aliquam
                      ligula, aliquet feugiat nibh rhoncus ut. Aliquam efficitur
                      lacinia lacinia. Morbi ac molestie lectus, vitae hendrerit
                      nisl. Nullam metus odio, malesuada in vehicula at,
                      consectetur nec justo. Quisque suscipit odio velit, at
                      accumsan urna vestibulum a. Proin dictum, urna ut varius
                      consectetur, sapien justo porta lectus, at mollis nisi
                      orci et nulla. Donec pellentesque tortor vel nisl commodo
                      ullamcorper. Donec varius massa at semper posuere. Integer
                      finibus orci vitae vehicula placerat.
                    </div> -->
                  </div>
                </div>
              </div>
              <!-- /.card-body -->
            </div>
            <!-- /.card -->
          </div>
        </div>
      </div>
    </div>

    <div
      class="modal fade"
      id="add_color_Modal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="addModal"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Add New Color</h5>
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
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-pc-sm" data-dismiss="modal">
              Cancle
            </button>
            <button @click.prevent="addcolor" type="button" class="btn-sc-sm">
              Add
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      class="modal fade"
      id="add_variation_Modal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="addModal"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Add New Variation</h5>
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
            <form ref="addForm">
              <div class="row">
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">RAM</label>
                    <input
                      type="text"
                      @input="updateVariation"
                      v-model="ram"
                      class="form-control"
                    />
                    <p class="text-danger mt-1" v-if="errors.ram">
                      {{ errors.ram[0] }}
                    </p>
                  </div>
                </div>
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">ROM</label>
                    <input
                      type="text"
                      @input="updateVariation"
                      v-model="rom"
                      class="form-control"
                    />
                    <p class="text-danger mt-1" v-if="errors.rom">
                      {{ errors.rom[0] }}
                    </p>
                  </div>
                </div>
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Variation</label>
                    <input
                      type="text"
                      :value="mod_variation"
                      class="form-control"
                      disabled
                    />
                    <p class="text-danger mt-1" v-if="errors.variation">
                      {{ errors.variation[0] }}
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-pc-sm" data-bs-dismiss="modal">
              Cancel
            </button>
            <button
              @click.prevent="addVariation"
              type="button"
              class="btn-sc-sm"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      class="modal fade"
      id="edit_variation_Modal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="editModal"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Update Variation</h5>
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
            <form ref="addForm">
              <div class="row">
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">RAM</label>
                    <input
                      type="text"
                      @input="forupdateVariation"
                      v-model="variation.ram"
                      class="form-control"
                    />
                    <p class="text-danger mt-1" v-if="errors.interest_rate">
                      {{ errors.interest_rate[0] }}
                    </p>
                  </div>
                </div>
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">ROM</label>
                    <input
                      type="text"
                      @input="forupdateVariation"
                      v-model="variation.rom"
                      class="form-control"
                    />
                    <p class="text-danger mt-1"></p>
                  </div>
                </div>
                <div class="col-lg-4">
                  <div class="form-group">
                    <label style="font-size: 18px">Variation</label>
                    <input
                      type="text"
                      :value="mod_variation"
                      class="form-control"
                      disabled
                    />
                    <p class="text-danger mt-1" v-if="errors.duration">
                      {{ errors.duration[0] }}
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-pc-sm" data-dismiss="modal">
              Cancle
            </button>
            <button
              @click.prevent="updatevariations(variation.uuid)"
              type="button"
              class="btn-sc-sm"
            >
              Update
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Delete specification Modal -->
    <div
      class="modal fade"
      id="delete_variation_Modal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="deleteModal"
      aria-hidden="true"
    >
      <div class="modal-dialog" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Delete Variation</h5>
            <button
              type="button"
              class="close"
              data-bs-dismiss="modal"
              aria-label="Close"
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>

          <div class="modal-body text-center">
            <h6>Are you sure you want to delete this variation?</h6>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-pc-sm" data-bs-dismiss="modal">
              Cancel
            </button>
            <button
              @click.prevent="delete_single_variation"
              type="button"
              class="btn-sc-sm"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Knox add Modal -->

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
                <p style="font-size: 15px">
                  <strong> Device Serial Number :</strong>
                </p>
                <input
                  @input="clearError('phone_serial_number')"
                  type="text"
                  v-model="phone_serial_number"
                  class="form-control"
                />

                <p id="phone_serial_number" class="text-danger mt-1"></p>
              </div>

              <div class="col-lg-6">
                <p style="font-size: 15px">
                  <strong> Knox Guard Serial Number :</strong>
                  {{ feedback.customer_name }}
                </p>
                <input
                  @input="clearError('knox_serial_number')"
                  type="text"
                  v-model="knox_serial_number"
                  class="form-control"
                />

                <p id="knox_serial_number" class="text-danger mt-1"></p>
              </div>

              <div class="col-lg-6 mt-2">
                <p style="font-size: 15px">
                  <strong> IMEI 1 :</strong> {{ feedback.customer_name }}
                </p>
                <input
                  @input="clearError('phone_imei1')"
                  type="text"
                  v-model="phone_imei1"
                  class="form-control"
                />

                <p id="phone_imei1" class="text-danger mt-1"></p>
              </div>

              <div class="col-lg-6 mt-2">
                <p style="font-size: 15px">
                  <strong> IMEI 2 :</strong> {{ feedback.customer_name }}
                </p>
                <input
                  @input="clearError('phone_imei2')"
                  type="text"
                  v-model="phone_imei2"
                  class="form-control"
                />

                <p id="phone_imei2" class="text-danger mt-1"></p>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-pc-sm" data-bs-dismiss="modal">
              Cancel
            </button>
            <button
              @click.prevent="activeKnox()"
              type="button"
              class="btn-sc-sm"
            >
              Activated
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
            <h5 class="modal-title">Device Delivery</h5>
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
                <p style="font-size: 20px"><strong> Delivery Info :</strong></p>

                <p style="font-size: 15px">
                  <strong> ID :</strong> {{ delivery_info.application_id }}
                </p>

                <p style="font-size: 15px">
                  <strong> Customer Name :</strong>
                  {{ delivery_info.customer_name }}
                </p>
                <p style="font-size: 15px">
                  <strong> Mobile :</strong> {{ delivery_info.mobile }}
                </p>

                <p style="font-size: 15px">
                  <strong> Delivery Adress :</strong>
                  {{ delivery_info.delivery_address }}
                </p>
              </div>
            </div>

            <form v-if="feedback.status == 0" ref="addForm">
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
            <button
              @click.prevent="addDelivery()"
              type="button"
              class="btn-sc-sm"
            >
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
  
  <script>
import { Validator } from "@/other/Validator";
import $ from "jquery";
import axios from "axios";
import DataTable from "datatables.net-vue3";
import DataTablesCore from "datatables.net-bs5";

import { quillEditor } from "vue3-quill";
import "quill/dist/quill.core.css";
import "quill/dist/quill.snow.css";

DataTable.use(DataTablesCore);
export default {
  components: {
    quillEditor,
    DataTable,
  },

  data() {
    return {
      content: "<p>Hello Quill</p>",
      editorOptions: {
        theme: "snow",
        height: "300px",
      },

      feedback: {},
      product_active: true,
      color_verient_active: false,
      selectedColor: "",
      selectedColors: [],

      selectedVariation: "",
      selectedStock: "",

      description: "",
      variations: [],
      colors: [],

      color_data: [],

      variations_data: [],

      color: {},

      applications_raw_data: [],
      applications: [],
      application: {},

      ram: "",
      rom: "",

      variation: {},

      productdetails: [],

      newItem: {
        specification: "",
        basePrice: "",
        promotionPrice: "",
      },
      specifications: [],
      errors: {},
      products: [],
      tes_data: [],

      mod_variation: "",

      file_url: process.env.VUE_APP_FILE_URL_DMZ,

      delivery_info: {},

      deliveries: [],

      knoxs: [],

      existingImages: [],
      showProducts: {},
      files: [],
      imagePreviews: [],
      currentImage: "",
      emi: {},
      uuid: "",
    };
  },
  methods: {
    clearError(field) {
      $("#" + field).html(this.description);
      $("#" + field).css("display", "none");
    },

    changeTab(title) {
      if (title == "product") {
        this.product_active = true;
        this.color_verient_active = false;
      }

      if (title == "color_verient") {
        this.product_active = false;
        this.color_verient_active = true;
      }
    },

    delete_single_variation() {
      axios
        .delete("excel/productSpecification/" + this.uuid)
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
        .put("excel/productSpecification/" + uuid, {
          ram: this.variation.ram,
          rom: this.variation.rom,
          // variation: this.variant_name,
          variant_name: this.mod_variation,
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
        .post("excel/productSpecification", {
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
        .get("excel/productSpecification/" + uuid)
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
      this.clearError("selectedColor");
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
      if (this.newItem.specification) {
        this.clearError("specifications");
        this.specifications.push({
          id: this.newItem.specification.id,
          variant_name: this.newItem.specification.variant_name,
          basePrice: this.newItem.basePrice,
          promotionPrice: this.newItem.promotionPrice,
        });

        // Reset form after adding
        this.newItem.specification = ""; // Reset to the initial value (not the object)
        this.newItem.basePrice = "";
        this.newItem.promotionPrice = "";
      }
    },

    deleteSpecification(index) {
      // Remove the specification from the array based on the index
      this.specifications.splice(index, 1);
    },

    handleFileSelect(event) {
      this.clearError("images");
      const newFiles = Array.from(event.target.files);
      this.files.push(...newFiles);

      // Generate previews for new files
      this.imagePreviews.push(
        ...newFiles.map((file) => URL.createObjectURL(file))
      );

      // Update file names display
      const fileNames = this.files.map((file) => file.name).join(", ");
      document.getElementById("fileNames").textContent =
        "Selected files: " + fileNames;
    },

    removeImage(index) {
      // Remove from new files and previews
      this.files.splice(index, 1);
      this.imagePreviews.splice(index, 1);

      // Update file names display
      const fileNames = this.files.map((file) => file.name).join(", ");
      document.getElementById("fileNames").textContent =
        "Selected files: " + fileNames;
    },

    removeExistingImage(index) {
      // Remove from existing images array
      this.existingImages.splice(index, 1);
    },

    getvariation() {
      axios
        .get("excel/productSpecification")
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
              this.variations_data.push([id, ram, rom, variant_name, action]);
            }
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

    addcolor() {
      axios
        .post("excel/productColor", {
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
        .get("excel/productColor")
        .then((response) => {
          if (response) {
            this.color_data = [];
            this.colors = [];
            this.colors = response.data.data;

            var colors = this.colors;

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
                ")' ' data-bs-toggle='modal' data-bs-target='#edit_color_Modal'><i class='icon icon-edit sc '></i></a>   <a href='#' onclick='deletePopUp(" +
                '"' +
                uuid +
                '"' +
                ")' '  data-bs-toggle='modal' data-bs-target='#delete_color_Modal'><i class='icon icon-delete pc'></i></a> ";
              this.color_data.push([id, color_code, color_name, action]);
            }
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
        .delete("excel/productColor/" + this.uuid)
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
        .get("excel/productColor/" + uuid)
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
        .put("excel/productColor/" + uuid, {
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

    

    getApplications() {
      axios
        .get("/excel/application/by_status/10")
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

              var variant_name =
                product_selection_info.specification.variant_name;

              var cv = color_name + " ," + variant_name;

              var loan_account_no = JSON.parse(
                application.loan_creation_details
              ).loanaccno;
              var user_ref_no = application.user_ref_no;

              var customer_name = JSON.parse(
                application.customer.personal_information
              ).name;

              var workflow = JSON.parse(application.workflow);

              var workflow_tcs = workflow.find(
                (x) => x.activity == "TCSA Disbursed"
              );

              var tcsa_time = workflow_tcs.time;

              var mobile = application.customer.phone;

              var splited = tcsa_time.split("T");

              var date = splited[0];

              var format_date = date.split("-");

              var year = format_date[0];
              var month = format_date[1];
              var day = format_date[2];

              var updated_date = day + "-" + month + "-" + year;

              var device_name = JSON.parse(application.product_info).phone_name;


              var status = application.status;


              if( status == 10){
                status = "<span style='color:green;'> Disbursed</span>"
              }

              var action =
                "<a href='#' class='btn  border '  onclick='showApplication(" +
                '"' +
                application_id +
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

    showApplication(application_id) {
      this.application = this.applications_raw_data.find(
        (x) => x.application_id == application_id
      );

      alert;
      if (this.application) {
        this.delivery_info = {
          customer_name: JSON.parse(
            this.application.customer.personal_information
          ).name,
          mobile: this.application.customer.phone,
          application_id: application_id,
          delivery_address: JSON.parse(
            this.application.customer.delivery_information
          ).full_address,
        };
      }
    },

    activeKnox() {
      var validator = new Validator();
      var error = validator.validated([
        {
          field: "phone_serial_number",
          value: this.phone_serial_number,
          type: "required",
        },
        {
          field: "knox_serial_number",
          value: this.knox_serial_number,
          type: "required",
        },
        { field: "phone_imei1", value: this.phone_imei1, type: "required" },
        { field: "phone_imei2", value: this.phone_imei2, type: "required" },
      ]);

      if (error) {
        console.log(error);
      } else {
        axios
          .post("excel/knoxguard", {
            application_uuid: this.application.uuid,
            application_id: this.application.application_id,
            phone_serial_number: this.phone_serial_number,
            knox_serial_number: this.knox_serial_number,
            phone_imei1: this.phone_imei1,
            phone_imei2: this.phone_imei2,
          })
          .then((response) => {
            if (response) {
              $("#knox_Modal .close").click();
            }
          })
          .catch((error) => {
            this.errors = error.response.data.errors;
          });
      }
    },


    addDelivery() {
      var validator = new Validator();
      var error = validator.validated([]);

      if (error) {
        console.log(error);
      } else {
        axios
          .post("excel/delivery", {
            application_uuid: this.application.uuid,
            application_id: this.application.application_id,
            cudtomer_uuid: this.application.customer_uuid,
            delivery_address: this.delivery_info.delivery_address,
            delivery_details: JSON.stringify(this.delivery_info),
            status: 1,
            product_id: this.application.product_id,
          })
          .then((response) => {
            if (response) {
              $("#knox_Modal .close").click();
            }
          })
          .catch((error) => {
            this.errors = error.response.data.errors;
          });
      }
    },

    getDeliveries() {
      axios
        .get("excel/delivery")
        .then((response) => {
          if (response ) {
            var deliveries = response.data.data;
            var sl = 0;

            for (var delivery of deliveries) {

              sl++;

              var  application_id = delivery.application_id;

              var customer_name = JSON.parse(delivery.delivery_details).customer_name;

              var mobile = JSON.parse(delivery.delivery_details).mobile;

              var delivery_address = JSON.parse(delivery.delivery_details).delivery_address;

              

              this.deliveries.push([
                sl,
                application_id,
                customer_name,
                mobile,
                delivery_address,
              ]);
            }
          }
        })
        .catch((error) => {
          console.log(error);
        });
      },


      getKnoxs() {
      axios
        .get("excel/knoxguard")
        .then((response) => {
          if (response ) {
            var knoxs = response.data.data;
            var sl = 0;
            for (var knox of knoxs) {

              sl++;

              var  application_id = knox.application_id;

              var knox_serial_number = knox.knox_serial_number;

              var phone_serial_number = knox.phone_serial_number;

              var phone_imei1 = knox.phone_imei1;

              var phone_imei2 = knox.phone_imei2;

              this.knoxs.push([
                sl,
                application_id,
                knox_serial_number,
                phone_serial_number,
                phone_imei1,
                phone_imei2,
              ]);
            }
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

    getproduct() {
      axios
        .get("excel/product")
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
              var colorDisplay = colorIds
                .map((colorId) => {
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
                ")' data-bs-toggle='modal' data-bs-target='#view_product_Modal'><i class='icon icon-eye text-green sc'></i></a> <a href='#' onclick='handleClick(" +
                '"' +
                uuid +
                '"' +
                ")' data-bs-toggle='modal' data-bs-target='#edit_product_Modal'><i class='icon icon-edit  text-large ms-2 pc'></i></a>";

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
        {
          field: "phone_serial_number",
          value: this.phone_serial_number,
          type: "required",
        },
        {
          field: "knox_serial_number",
          value: this.knox_serial_number,
          type: "required",
        },
        { field: "phone_imei1", value: this.phone_imei1, type: "required" },
        { field: "phone_imei2", value: this.phone_imei2, type: "required" },
      ]);

      if (this.selectedColors.length == 0) {
        $("#selectedColor").css("display", "block");

        $("#selectedColor").html("Add Color");

        error = true;
      }

      if (this.specifications.length == 0) {
        $("#specifications").css("display", "block");

        $("#specifications").html("Add Specification");

        error = true;
      }

      if (this.files.length == 0) {
        $("#images").css("display", "block");

        $("#images").html("Add Images");

        error = true;
      }

      if (error) {
        console.log(error);
      } else {
        let formData = new FormData();

        formData.append("product_id", this.product_id);
        formData.append("phone_name", this.phone_name);
        formData.append("model", this.model);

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
          .post("excel/product", formData, {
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

    handleClick(uuid) {
      axios
        .get("excel/product/" + uuid)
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

    viewDetails(uuid) {
      axios
        .get("excel/product/" + uuid)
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
          .post("excel/product/" + this.showProducts.uuid, formData, {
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
    this.getApplications();
    this.getvariation();
    this.getproduct();
    this.getDeliveries();
    this.getKnoxs();                        

    window.handleClick = this.handleClick;
    window.viewDetails = this.viewDetails;
    window.showfeedback = this.showfeedback;
    window.showColor = this.showColor;
    window.deletePopUp = this.deletePopUp;
    window.showApplication = this.showApplication;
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

  