sap.ui.define([], function () {
    "use strict";

    return {
        /**
         * Derives employee status from ValidTo date field
         * @param {string} sValidTo - ISO date string (YYYY-MM-DD)
         * @returns {string} "Active" or "Inactive"
         */
        formatStatus: function (sValidTo) {
            if (sValidTo === "9999-12-31") {
                return "Active";
            }
            return "Inactive";
        },

        /**
         * Returns ValueState for status badge coloring
         * @param {string} sValidTo - ISO date string (YYYY-MM-DD)
         * @returns {string} ValueState string
         */
        formatStatusState: function (sValidTo) {
            return sValidTo === "9999-12-31" ? "Success" : "Error";
        },

        /**
         * Formats special field values to display-friendly strings
         * @param {string} sValue - The field value
         * @param {string} sField - The field name for context-specific formatting
         * @returns {string} Formatted display value
         */
        formatSpecialValue: function (sValue, sField) {
            if (!sValue || sValue === "") {
                return "N/A";
            }
            if (sField === "PositionId" && sValue === "99999999") {
                return "Unassigned";
            }
            if ((sField === "OrganizationalUnit" || sField === "JobKey") && sValue === "0") {
                return "N/A";
            }
            return sValue;
        },

        /**
         * Formats employee initials from full name for Avatar display
         * @param {string} sName - Full employee name
         * @returns {string} Initials (up to 2 characters)
         */
        formatInitials: function (sName) {
            if (!sName) {
                return "?";
            }
            var aParts = sName.trim().split(/\s+/);
            if (aParts.length >= 2) {
                return (aParts[0].charAt(0) + aParts[aParts.length - 1].charAt(0)).toUpperCase();
            }
            return aParts[0].charAt(0).toUpperCase();
        },

        /**
         * Pads Employee ID with leading zeros if length < 8
         * @param {string} sEmployeeId - Employee ID string
         * @returns {string} Zero-padded Employee ID
         */
        formatEmployeeId: function (sEmployeeId) {
            if (!sEmployeeId) {
                return "";
            }
            return sEmployeeId.padStart(8, "0");
        }
    };
});
