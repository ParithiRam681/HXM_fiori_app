sap.ui.define([
    "./BaseController",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function (BaseController, Filter, FilterOperator, MessageBox, MessageToast) {
    "use strict";

    return BaseController.extend("com.kaar.zpr.employee.dashboard.controller.Dashboard", {

        onInit: function () {
            this._bActiveOnly = true;
            this._sSearchQuery = "";
            this._oFilterDialogFilters = {};
            this._iDebounceTimer = null;

            this.getRouter().getRoute("Dashboard").attachPatternMatched(this._onDashboardMatched, this);
        },

        _onDashboardMatched: function () {
            this._applyFilters();
        },

        /**
         * Builds and applies all active filters to the table binding
         */
        _applyFilters: function () {
            var oTable = this.byId("employeeTable");
            if (!oTable) {
                return;
            }
            var oBinding = oTable.getBinding("items");
            if (!oBinding) {
                return;
            }

            var aFilters = [];

            // Active/All toggle filter
            if (this._bActiveOnly) {
                aFilters.push(new Filter("ValidTo", FilterOperator.EQ, "9999-12-31"));
            }

            // Search filter (name or ID)
            if (this._sSearchQuery && this._sSearchQuery.length >= 2) {
                var oSearchFilter = new Filter({
                    filters: [
                        new Filter("EmployeeName", FilterOperator.Contains, this._sSearchQuery),
                        new Filter("EmployeeId", FilterOperator.Contains, this._sSearchQuery)
                    ],
                    and: false
                });
                aFilters.push(oSearchFilter);
            }

            // Company Code filter
            if (this._oFilterDialogFilters.companyCodes && this._oFilterDialogFilters.companyCodes.length > 0) {
                var aCompanyFilters = this._oFilterDialogFilters.companyCodes.map(function (sCode) {
                    return new Filter("CompanyCode", FilterOperator.EQ, sCode);
                });
                aFilters.push(new Filter({ filters: aCompanyFilters, and: false }));
            }

            // Personnel Area filter
            if (this._oFilterDialogFilters.personnelAreas && this._oFilterDialogFilters.personnelAreas.length > 0) {
                var aAreaFilters = this._oFilterDialogFilters.personnelAreas.map(function (sArea) {
                    return new Filter("PersonnelArea", FilterOperator.EQ, sArea);
                });
                aFilters.push(new Filter({ filters: aAreaFilters, and: false }));
            }

            // Employee Group filter
            if (this._oFilterDialogFilters.employeeGroup) {
                aFilters.push(new Filter("EmployeeGroup", FilterOperator.EQ, this._oFilterDialogFilters.employeeGroup));
            }

            // Cost Center filter
            if (this._oFilterDialogFilters.costCenter) {
                aFilters.push(new Filter("CostCenter", FilterOperator.Contains, this._oFilterDialogFilters.costCenter));
            }

            // Org Unit filter
            if (this._oFilterDialogFilters.orgUnit) {
                aFilters.push(new Filter("OrganizationalUnit", FilterOperator.Contains, this._oFilterDialogFilters.orgUnit));
            }

            if (aFilters.length > 0) {
                oBinding.filter(new Filter({ filters: aFilters, and: true }));
            } else {
                oBinding.filter([]);
            }
        },

        /**
         * Search handler - triggered on search button press or Enter
         */
        onSearch: function (oEvent) {
            var sQuery = oEvent.getParameter("query") || "";
            if (sQuery.length > 0 && sQuery.length < 2) {
                MessageToast.show(this.getResourceBundle().getText("searchMinCharsMessage"));
                return;
            }
            this._sSearchQuery = sQuery;
            this._applyFilters();
        },

        /**
         * Live change handler with 300ms debounce
         */
        onSearchLiveChange: function (oEvent) {
            var sQuery = oEvent.getParameter("newValue") || "";

            if (this._iDebounceTimer) {
                clearTimeout(this._iDebounceTimer);
            }

            if (sQuery.length === 0) {
                this._sSearchQuery = "";
                this._applyFilters();
                return;
            }

            if (sQuery.length >= 2) {
                this._iDebounceTimer = setTimeout(function () {
                    this._sSearchQuery = sQuery;
                    this._applyFilters();
                }.bind(this), 300);
            }
        },

        /**
         * Active/All toggle change handler
         */
        onActiveToggleChange: function (oEvent) {
            var sKey = oEvent.getParameter("item").getKey();
            this._bActiveOnly = (sKey === "active");
            this._applyFilters();
        },

        /**
         * Open filter dialog
         */
        onOpenFilterDialog: function () {
            var oDialog = this.byId("filterDialog");
            if (oDialog) {
                oDialog.open();
            }
        },

        /**
         * Filter dialog confirm handler
         */
        onFilterConfirm: function () {
            this._oFilterDialogFilters = {};

            var oCompanyCombo = this.byId("companyCodeMultiCombo");
            if (oCompanyCombo) {
                var aSelectedKeys = oCompanyCombo.getSelectedKeys();
                if (aSelectedKeys.length > 0) {
                    this._oFilterDialogFilters.companyCodes = aSelectedKeys;
                }
            }

            var oAreaCombo = this.byId("personnelAreaMultiCombo");
            if (oAreaCombo) {
                var aAreaKeys = oAreaCombo.getSelectedKeys();
                if (aAreaKeys.length > 0) {
                    this._oFilterDialogFilters.personnelAreas = aAreaKeys;
                }
            }

            var oGroupSelect = this.byId("employeeGroupSelect");
            if (oGroupSelect) {
                var sGroupKey = oGroupSelect.getSelectedKey();
                if (sGroupKey) {
                    this._oFilterDialogFilters.employeeGroup = sGroupKey;
                }
            }

            var oCostCenterInput = this.byId("costCenterInput");
            if (oCostCenterInput && oCostCenterInput.getValue()) {
                this._oFilterDialogFilters.costCenter = oCostCenterInput.getValue();
            }

            var oOrgUnitInput = this.byId("orgUnitInput");
            if (oOrgUnitInput && oOrgUnitInput.getValue()) {
                this._oFilterDialogFilters.orgUnit = oOrgUnitInput.getValue();
            }

            this._applyFilters();
        },

        /**
         * Filter dialog reset handler
         */
        onFilterReset: function () {
            this._oFilterDialogFilters = {};

            var oCompanyCombo = this.byId("companyCodeMultiCombo");
            if (oCompanyCombo) { oCompanyCombo.setSelectedKeys([]); }

            var oAreaCombo = this.byId("personnelAreaMultiCombo");
            if (oAreaCombo) { oAreaCombo.setSelectedKeys([]); }

            var oGroupSelect = this.byId("employeeGroupSelect");
            if (oGroupSelect) { oGroupSelect.setSelectedKey(""); }

            var oCostCenterInput = this.byId("costCenterInput");
            if (oCostCenterInput) { oCostCenterInput.setValue(""); }

            var oOrgUnitInput = this.byId("orgUnitInput");
            if (oOrgUnitInput) { oOrgUnitInput.setValue(""); }

            this._applyFilters();
        },

        /**
         * Table update finished - update count display
         */
        onTableUpdateFinished: function (oEvent) {
            var oTable = this.byId("employeeTable");
            var oBinding = oTable.getBinding("items");
            var iTotal = oBinding.getLength();
            var iLoaded = oEvent.getParameter("actual");
            var oCountText = this.byId("countDisplay");

            if (oCountText) {
                if (iTotal > 0) {
                    oCountText.setText(
                        this.getResourceBundle().getText("recordCountText", [iLoaded, iTotal])
                    );
                } else {
                    oCountText.setText("");
                }
            }
        },

        /**
         * Navigate to employee detail on row press
         */
        onEmployeePress: function (oEvent) {
            var oItem = oEvent.getSource();
            var oContext = oItem.getBindingContext();
            if (oContext) {
                var sEmployeeId = oContext.getProperty("EmployeeId");
                this.getRouter().navTo("EmployeeDetail", {
                    EmployeeId: encodeURIComponent(sEmployeeId)
                });
            }
        },

        /**
         * Navigate to employee detail on selection change
         */
        onEmployeeSelect: function (oEvent) {
            var oItem = oEvent.getParameter("listItem");
            if (oItem) {
                var oContext = oItem.getBindingContext();
                if (oContext) {
                    var sEmployeeId = oContext.getProperty("EmployeeId");
                    this.getRouter().navTo("EmployeeDetail", {
                        EmployeeId: encodeURIComponent(sEmployeeId)
                    });
                }
            }
        },

        /**
         * Refresh table binding
         */
        onRefresh: function () {
            var oTable = this.byId("employeeTable");
            if (oTable) {
                var oBinding = oTable.getBinding("items");
                if (oBinding) {
                    oBinding.refresh();
                }
            }
        },

        /**
         * Export to CSV (client-side)
         */
        onExport: function () {
            var oTable = this.byId("employeeTable");
            var oBinding = oTable.getBinding("items");
            var aContexts = oBinding.getCurrentContexts();

            if (!aContexts || aContexts.length === 0) {
                MessageToast.show(this.getResourceBundle().getText("noDataToExport"));
                return;
            }

            var aData = aContexts.map(function (oCtx) {
                return oCtx.getObject();
            });

            var aHeaders = [
                "EmployeeId", "EmployeeName", "CompanyCode", "PersonnelArea",
                "EmployeeGroup", "EmployeeSubGroup", "OrganizationalUnit",
                "PositionId", "CostCenter", "JobKey", "ValidFrom", "ValidTo"
            ];

            var sCsv = aHeaders.join(",") + "\n";
            aData.forEach(function (oRow) {
                var aRow = aHeaders.map(function (sKey) {
                    var sVal = oRow[sKey] || "";
                    return '"' + String(sVal).replace(/"/g, '""') + '"';
                });
                sCsv += aRow.join(",") + "\n";
            });

            var oBlob = new Blob([sCsv], { type: "text/csv;charset=utf-8;" });
            var sUrl = URL.createObjectURL(oBlob);
            var oLink = document.createElement("a");
            oLink.setAttribute("href", sUrl);
            oLink.setAttribute("download", "employees.csv");
            document.body.appendChild(oLink);
            oLink.click();
            document.body.removeChild(oLink);

            MessageToast.show(this.getResourceBundle().getText("exportSuccessMessage"));
        }
    });
});
