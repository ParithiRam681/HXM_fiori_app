sap.ui.define([
    "./BaseController",
    "../model/formatter",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function (BaseController, formatter, JSONModel, MessageBox, MessageToast) {
    "use strict";

    return BaseController.extend("com.kaar.zpr.employee.dashboard.controller.EmployeeDetail", {

        formatter: formatter,

        onInit: function () {
            var oViewModel = new JSONModel({
                busy: false
            });
            this.setModel(oViewModel, "detailView");

            this.getRouter().getRoute("EmployeeDetail").attachPatternMatched(this._onEmployeeMatched, this);
        },

        /**
         * Route matched handler - bind the view to the employee context
         */
        _onEmployeeMatched: function (oEvent) {
            var sEmployeeId = decodeURIComponent(oEvent.getParameter("arguments").EmployeeId);
            this._bindView(sEmployeeId);
        },

        /**
         * Bind the view to the employee entity
         */
        _bindView: function (sEmployeeId) {
            var oViewModel = this.getModel("detailView");
            oViewModel.setProperty("/busy", true);

            var sPath = "/Employee('" + sEmployeeId + "')";

            this.getView().bindObject({
                path: sPath,
                events: {
                    dataReceived: function (oData) {
                        oViewModel.setProperty("/busy", false);
                        if (!oData.getParameter("data")) {
                            MessageBox.error(
                                this.getResourceBundle().getText("errorNotFound"),
                                {
                                    onClose: function () {
                                        this.onNavBack();
                                    }.bind(this)
                                }
                            );
                        }
                    }.bind(this),
                    dataRequested: function () {
                        oViewModel.setProperty("/busy", true);
                    }
                }
            });
        },

        /**
         * Export current employee record as CSV
         */
        onExportRecord: function () {
            var oContext = this.getView().getBindingContext();
            if (!oContext) {
                MessageToast.show(this.getResourceBundle().getText("noDataToExport"));
                return;
            }

            var oData = oContext.getObject();
            var aHeaders = [
                "EmployeeId", "EmployeeName", "CompanyCode", "PersonnelArea",
                "PersonnelSubArea", "EmployeeGroup", "EmployeeSubGroup",
                "OrganizationalUnit", "PositionId", "CostCenter", "JobKey",
                "ValidFrom", "ValidTo"
            ];

            var sCsv = aHeaders.join(",") + "\n";
            var aRow = aHeaders.map(function (sKey) {
                var sVal = oData[sKey] || "";
                return '"' + String(sVal).replace(/"/g, '""') + '"';
            });
            sCsv += aRow.join(",") + "\n";

            var oBlob = new Blob([sCsv], { type: "text/csv;charset=utf-8;" });
            var sUrl = URL.createObjectURL(oBlob);
            var oLink = document.createElement("a");
            oLink.setAttribute("href", sUrl);
            var sFileName = "employee_" + (oData.EmployeeId || "record") + ".csv";
            oLink.setAttribute("download", sFileName);
            document.body.appendChild(oLink);
            oLink.click();
            document.body.removeChild(oLink);

            MessageToast.show(this.getResourceBundle().getText("exportSuccessMessage"));
        }
    });
});
