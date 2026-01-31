<template>
  <div class="wrapper">
    <!-- Page Content -->
    <div class="content-wrapper p-4">
      <!-- Page Header -->
      <div class="row">
        <div class="col-md-12">
          <div class="page-head-box">
            <h3>Welcome To Partner Dashboard</h3>
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb">
                <router-link :to="{ name: 'dashboard' }">
                  <li class="breadcrumb-item">
                    <a href="dashboard">Dashboard</a>
                  </li>
                </router-link>
              </ol>
            </nav>
          </div>
        </div>
      </div>
      <!-- /Page Header -->

      <div class="row">
        <div class="col-md-6 col-sm-6 col-lg-6 col-xl-3">
          <div class="card flex-fill tickets-card">
            <div class="card-header">
              <div class="text-center w-100 p-3">
                <h3 class="bl-text mb-1">
                  {{ dashboard_count.employee_count }}
                </h3>
                <h2>Applications</h2>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-sm-6 col-lg-6 col-xl-3">
          <div class="card flex-fill tickets-card">
            <div class="card-header">
              <div class="text-center w-100 p-3">
                <h3 class="bl-text mb-1">
                  {{ dashboard_count.department_count }}
                </h3>
                <h2>Products</h2>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-sm-6 col-lg-6 col-xl-3">
          <div class="card flex-fill tickets-card">
            <div class="card-header">
              <div class="text-center w-100 p-3">
                <h3 class="bl-text mb-1">
                  {{ dashboard_count.position_count }}
                </h3>
                <h2>Deliveries</h2>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-sm-6 col-lg-6 col-xl-3">
          <div class="card flex-fill tickets-card">
            <div class="card-header">
              <div class="text-center w-100 p-3">
                <h3 class="bl-text mb-1">
                  {{ dashboard_count.jobdemand_count }}
                </h3>
                <h2>DMS</h2>
              </div>
            </div>
          </div>
        </div>
      </div>

      

      <div class="row">
        <div class="col-md-12">
          <div class="row jb-dashboard">
            <div class="col-md-5 w-100 text-center">
              <div class="card height-100 mb-5 flex-fill">
                <div class="card-header d-flex justify-content-between">
                  <h3 class="card-title">Applications Demographics</h3>

                  <div class="dropdown text-right">
                    <button
                      class="btn btn-secondary dropdown-toggle"
                      type="button"
                      id="dropdownMenuButton1"
                      data-bs-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      Select Department
                    </button>
                    <div
                      class="dropdown-menu"
                      aria-labelledby="dropdownMenuButton1"
                    >
                      <a class="dropdown-item" href="#">Last 6 months</a>
                      <a class="dropdown-item" href="#">Last 3 months</a>
                      <a class="dropdown-item" href="#">Last 1 months</a>
                    </div>
                  </div>
                </div>
                <div class="card-body">
                  <div class="row">
                    <div class="col-lg-6">
                      <p class="text-left">Top 3 Department</p>

                      <div id="softwareChart"></div>
                    </div>

                    <div class="col-lg-6">
                      <p class="text-left">Top 10 Positions</p>

                      <div
                        v-for="topten in top_ten_positions"
                        :key="topten"
                        class="dash-position-container"
                      >
                        <p>{{ topten.id }}. {{ topten.position_name }}</p>

                        <div>
                          <div class="dash-position-vacancy">
                            {{ topten.total_employee }}
                          </div>
                          <div class="dash-position-requied">
                            {{ topten.required }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- <div id="line-charts"></div> -->
                </div>
              </div>
            </div>

            <div class="col-md-7 text-center">
              <div class="card height-100 flex-fill">
                <div class="card-header">
                  <h3 class="card-title">Product Demographics</h3>
                </div>
                <div class="card-body">
                  <div class="row">
                    <div class="col-lg-4 border-right">
                      <p class="text-left">Mobile</p>
                      <div id="maleChart"></div>

                      <div id="femaleChart"></div>
                    </div>

                    <div class="col-lg-4 border-right ps-3">
                      <p class="text-left">TV</p>

                      <div id="age-chart"></div>
                    </div>

                    <div class="col-lg-4 ps-3">
                      <p class="text-left">Bike</p>

                      <div id="edu-chart"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row mt-4">
        <div class="col-md-12">
          <div class="row jb-dashboard">
         
            <div class="col-md-12 text-center">
              <div class="card flex-fill">
                <div class="card-header">
                  <h3 class="card-title">Delivery Overview</h3>
                  <div class="dropdown">
                    <button
                      class="btn btn-secondary dropdown-toggle"
                      type="button"
                      id="dropdownMenuButton1"
                      data-bs-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      Last 6 months
                    </button>
                    <div
                      class="dropdown-menu"
                      aria-labelledby="dropdownMenuButton1"
                    >
                      <a class="dropdown-item" href="#">Last 6 months</a>
                      <a class="dropdown-item" href="#">Last 3 months</a>
                      <a class="dropdown-item" href="#">Last 1 months</a>
                    </div>
                  </div>
                </div>
                <div class="card-body">
                  <div id="line-charts"></div>
                </div>
              </div>
            </div>

            



          </div>
        </div>
      </div>

    

      <!-- Statistics Widget -->

    
    </div>
    <!-- /Page Content -->
  </div>
</template>

<script>
import $ from "jquery";
import axios from "axios";
import moment from "moment";
import ApexCharts from "apexcharts";

export default {
  data() {
    return {
      dashboard_count: {},
      startOfMonth: "",
      endOfMonth: "",
      currentDate: "",
      currentMonth: "",
      currentMonthName: "",
      currentYear: "",
      selectedYear: "",
      selectedMonth: "",
      currentTime: "",
      employees: [],
      shortedEmployees: [],
      leaves: [],
      top3Departments: [],
      top_ten_positions: [],
      employee_demo: {},

    };
  },

  methods: {
    reload_js(src) {
      $("#bar-charts").empty();
      $("#line-charts").empty();
      $("#newTicketChart").empty();
      $("#solvedTicketChart").empty();
      $("#openTicketChart").empty();
      $("#pendingTicketChart").empty();
      $("#femaleChart").empty();
      $("#age-chart").empty();
      $("#femaleChart").empty();
      $("#edu-chart").empty();
      $("#maleChart").empty();
      $("#femaleChart").empty();
      $("#softwareChart").empty();

      $('script[src="' + src + '"]').remove();
      $("<script>").attr("src", src).appendTo("body");
    },
    get_dashboard_count() {
      axios
        .get("/admin/dashboard/count")
        .then((response) => {
          this.dashboard_count = response.data.data;
        })
        .catch((error) => {
          console.log(error);
        });
    },
    gettopthree() {
      axios
        .get("/admin/dashboard/department/top3")
        .then((response) => {
          this.top3Departments = response.data.data;
          for (var department of this.top3Departments) {
            this.depart_radial_chart(
              department.filled_rate,
              department.department_name,
              1,
              "softwareChart"
            );
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

    getAttendance() {
      axios
        .get(
          "admin/attendance/activity/byadmin/" +
            this.user_id +
            "/" +
            this.currentMonthName +
            "/" +
            this.selectedYear
        )
        .then((response) => {
          if (response) {
            this.employees = response.data.data;

            this.employees.sort(function (a, b) {
              var milia = "";
              var milib = "";

              if (a.employee_attendance_activity.length > 0) {
                for (
                  var i = 0;
                  i < a.employee_attendance_activity.length;
                  i++
                ) {
                  var activities = JSON.parse(
                    a.employee_attendance_activity[i].activities
                  );

                  for (var j = 0; j < activities.length; j++) {
                    if (activities[j].Date == moment().format("D/MM/YYYY")) {
                      var lastpunchina = activities[j].punchin.pop();

                      var lastpunchouta = activities[j].punchout.pop();

                      if (lastpunchouta != "undefined") {
                        var starta = moment(lastpunchina, "hh:mm:ss A");
                        var enda = moment(lastpunchouta, "hh:mm:ss A");

                        if (starta <= enda) {
                          milia = moment.duration(enda).asMilliseconds();
                        } else {
                          milia = moment.duration(starta).asMilliseconds();
                        }
                      } else {
                        milia = moment
                          .duration(moment(lastpunchina, "hh:mm:ss A"))
                          .asMilliseconds();
                      }
                    }
                  }
                }
              }

              if (b.employee_attendance_activity.length > 0) {
                for (
                  var k = 0;
                  k < b.employee_attendance_activity.length;
                  k++
                ) {
                  var activitiesb = JSON.parse(
                    b.employee_attendance_activity[k].activities
                  );

                  for (var l = 0; l < activitiesb.length; l++) {
                    // var date =  activities[j].Date

                    if (activitiesb[l].Date == moment().format("D/MM/YYYY")) {
                      console.log("ckeck");

                      var lastpunchinb = activitiesb[l].punchin.pop();

                      var lastpunchoutb = activitiesb[l].punchout.pop();

                      if (lastpunchinb != "undefined") {
                        var startb = moment(lastpunchinb, "hh:mm:ss A");
                        var endb = moment(lastpunchoutb, "hh:mm:ss A");

                        if (startb <= endb) {
                          milib = moment.duration(endb).asMilliseconds();
                        } else {
                          milib = moment.duration(startb).asMilliseconds();
                        }
                      } else {
                        milib = moment
                          .duration(moment(lastpunchinb, "hh:mm:ss A"))
                          .asMilliseconds();
                      }
                    }
                  }
                }
              }

              if (milia < milib) {
                return 1;
              } else {
                return -1;
              }
            });
          }

          console.log(this.employees);
        })
        .catch((error) => {
          console.log(error);
        });
    },

    getemployeeleave() {
      axios
        .get("admin/leaves")
        .then((response) => {
          if (response) {
            this.leaves = response.data.data;
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

    depart_radial_chart(value, name, length, id) {
      var options = {
        series: [value],
        chart: {
          height: 180,
          type: "radialBar",
          dropShadow: {
            enabled: true,
            blur: 2,
            color: "#000",
            opacity: 0.25,
          },
        },
        plotOptions: {
          radialBar: {
            hollow: {
              size: "60%",
            },

            dataLabels: {
              showOn: "always",
              name: {
                show: true,
                color: "#2E2A77",
                fontSize: "14px",
              },
              value: {
                color: "#FF7849",
                fontSize: "10px",
                show: true,
                offsetY: 10,
              },
            },
          },
        },
        fill: {
          opacity: 1.5,
          colors: ["#FF7849", "#FF7849"],
          type: "gradient",
          gradient: {
            gradientToColors: ["#FF7849", "#FF7849"],
            shadeIntensity: 1,
            opacityFrom: 1,
            opacityTo: 2,
            stops: [0, 50, 100],
            inverseColors: false,
          },
        },
        labels: [name],
      };
      for (var i = 0; i < length; i++) {
        var chart = new ApexCharts(document.querySelector("#" + id), options);
        chart.render();
      }
    },

    gender_radial_chart(value, name, length, id) {
      var options = {
        series: [value],
        chart: {
          height: 250,
          type: "radialBar",
          dropShadow: {
            enabled: true,
            blur: 2,
            color: "#000",
            opacity: 0.25,
          },
        },
        plotOptions: {
          radialBar: {
            hollow: {
              size: "60%",
            },
            dataLabels: {
              showOn: "always",
              name: {
                show: true,
                color: "#2E2A77",
                fontSize: "16px",
              },
              value: {
                color: "#FF7849",
                fontSize: "12px",
                show: true,
                offsetY: 10,
              },
            },
          },
        },
        fill: {
          opacity: 1.5,
          colors: ["#FF7849", "#FF7849"],
          type: "gradient",
          gradient: {
            gradientToColors: ["#FF7849", "#FF7849"],
            shadeIntensity: 1,
            opacityFrom: 1,
            opacityTo: 2,
            stops: [0, 50, 100],
            inverseColors: false,
          },
        },
        labels: [name],
      };
      for (var i = 0; i < length; i++) {
        var chart = new ApexCharts(document.querySelector("#" + id), options);
        chart.render();
      }
    },

    gettoptenposition() {
      axios
        .get("/admin/dashboard/position/top10")
        .then((response) => {
          if (response) {
            this.top_ten_positions = response.data.data;
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

    get_employee_demo() {
      axios
        .get("admin/dashboard/employee_demo")
        .then((response) => {
          if (response) {
            this.employee_demo = response.data.data;

            this.gender_radial_chart(
              this.employee_demo.gender.male_rate,
              "Male",
              1,
              "maleChart"
            );
            this.gender_radial_chart(
              this.employee_demo.gender.female_rate,
              "Female",
              1,
              "femaleChart"
            );
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },

    current() {
      this.startOfMonth = moment().startOf("month").format("YYYY-MM-DD hh:mm");
      this.endOfMonth = parseInt(moment().endOf("month").format("DD"));
      this.currentDate = moment().format("D/MM/YYYY");
      this.currentMonth = moment().format("MM");
      this.currentMonthName = moment().format("MMMM");
      this.currentYear = moment().format("YYYY");
      this.selectedYear = this.currentYear;
      this.selectedMonth = this.currentMonthName;
      this.currentTime = moment().format("hh:mm:ss A");
    },
  },

  mounted() {
    this.reload_js("/assets/js/chart.js");
    this.reload_js("/assets/js/app.js");
    this.get_dashboard_count();
    this.current();
    this.getAttendance();
    this.getemployeeleave();
    this.gettopthree();
    this.gettoptenposition();
    this.get_employee_demo();
  },
};
</script>

<style></style>
