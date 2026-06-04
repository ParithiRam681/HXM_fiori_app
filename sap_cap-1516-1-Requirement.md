# Functional Requirements Specification (FRS)
## SAP Fiori Employee Management Dashboard
### Document Information
| Attribute | Details |
|-----------|---------|
| Document Type | Functional Requirements Specification |
| SAP Technology | SAP Fiori / SAPUI5 / BTP |
| WRICEF Type | User Interface (UI) - Fiori Application |
| Module | Human Capital Management (HCM) |
| OData Version | OData V4 |
| Service Name | ZPR_EMP1_SB / ZPR_EMP1_SD |
| Status | Draft |

---

## Table of Contents
1. Executive Summary
2. Business Requirements
3. Functional Scope
4. OData Service & Entity Model
5. UI/UX Design Specifications
6. Search & Filter Capabilities
7. Data Display Requirements
8. Technical Architecture
9. Security & Authorization
10. Error Handling & Edge Cases
11. Performance Requirements
12. Testing Requirements

---

## 1. Executive Summary

This document defines the Functional Requirements Specification for an **SAP Fiori Employee Management Dashboard** - a responsive, role-based web application that enables HR professionals and managers to view, search, and manage end-to-end employee details. The application consumes an OData V4 service (`ZPR_EMP1_SB/ZPR_EMP1_SD`) exposed from the SAP backend system and presents a rich, interactive dashboard experience aligned with SAP Fiori design guidelines (SAP Fiori 3 / Horizon theme).

### Business Objective
- Provide a unified, single-pane-of-glass view of employee master data
- Enable efficient employee search and filtering across multiple dimensions
- Support end-to-end employee lifecycle management visibility
- Deliver a responsive UI accessible on desktop, tablet, and mobile devices

### Key Stakeholders
| Role | Responsibility |
|------|---------------|
| HR Administrator | Full read/search access to all employee records |
| Line Manager | Read access to direct reports |
| Employee | Read access to own record only |
| IT/Basis Team | Deployment, authorization management |

---

## 2. Business Requirements

### 2.1 Functional Business Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| BR-001 | The system shall display a dashboard view of all employees with key attributes | High |
| BR-002 | Users shall be able to search employees by Name, Employee ID, Company Code, Personnel Area | High |
| BR-003 | The application shall support filtering by Organizational Unit, Employee Group, Employee Sub-Group, Cost Center | High |
| BR-004 | Users shall be able to view detailed employee profile by selecting a record | High |
| BR-005 | The dashboard shall show active employees by default (ValidTo = 9999-12-31) | High |
| BR-006 | The application shall support pagination for large employee datasets | Medium |
| BR-007 | Export functionality shall be available for search results (Excel/PDF) | Medium |
| BR-008 | The application shall be accessible via SAP Fiori Launchpad | High |
| BR-009 | Role-based access control shall restrict data visibility per user role | High |
| BR-010 | The application shall support multilingual display (i18n) | Medium |

### 2.2 Non-Functional Business Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| NBR-001 | Application response time for list load shall not exceed 3 seconds for up to 500 records | High |
| NBR-002 | The UI shall be fully responsive across desktop (1920px), tablet (768px), and mobile (375px) | High |
| NBR-003 | The application shall comply with WCAG 2.1 AA accessibility standards | Medium |
| NBR-004 | The application shall support SAP Fiori Horizon visual theme | Medium |

---

## 3. Functional Scope

### 3.1 In-Scope Features

| Feature | Description |
|---------|-------------|
| Employee List Dashboard | Master list view with key employee attributes in a table/card layout |
| Employee Detail View | Full detail page for individual employee record |
| Search Functionality | Global search bar with real-time OData $filter queries |
| Advanced Filters | Side-panel filters for multi-dimensional filtering |
| Sorting | Column-level ascending/descending sort on all fields |
| Pagination / Lazy Load | Server-side pagination via OData $top/$skip parameters |
| Active Employee Toggle | Toggle to show active vs. historical (expired) employees |
| Responsive Layout | Adaptive layout for all device form factors |
| Fiori Launchpad Integration | Tile-based entry point in SAP Fiori Launchpad |

### 3.2 Out-of-Scope (Phase 1)
- Employee creation / update / delete (write-back to backend)
- Payroll data display
- Time management integration
- Workflow / approval processes
- Org chart visualization (deferred to Phase 2)

---

## 4. OData Service & Entity Model

### 4.1 Service Details

| Attribute | Value |
|-----------|-------|
| Protocol | OData V4 |
| Service Binding | ZPR_EMP1_SB |
| Service Definition | ZPR_EMP1_SD |
| Version | 0001 |
| Entity Set | Employee |
| Base URL | /sap/opu/odata4/sap/zpr_emp1_sb/srvd/sap/zpr_emp1_sd/0001/ |

### 4.2 Entity: Employee

| Field Name | Data Type | Key | Description | UI Label |
|------------|-----------|-----|-------------|----------|
| EmployeeId | String | Yes | Unique Employee Identifier | Employee ID |
| ValidFrom | Date | No | Record validity start date | Valid From |
| ValidTo | Date | No | Record validity end date (9999-12-31 = Active) | Valid To |
| CompanyCode | String | No | SAP Company Code (e.g., AT01) | Company Code |
| PersonnelArea | String | No | SAP Personnel Area (e.g., CA04) | Personnel Area |
| PersonnelSubArea | String | No | SAP Personnel Sub-Area | Sub-Area |
| EmployeeGroup | String | No | Employee Group classification | Emp. Group |
| EmployeeSubGroup | String | No | Employee Sub-Group classification | Emp. Sub-Group |
| CostCenter | String | No | Cost Center assignment | Cost Center |
| JobKey | String | No | Job classification key | Job Key |
| PositionId | String | No | Position identifier | Position ID |
| OrganizationalUnit | String | No | Organizational Unit code | Org. Unit |
| EmployeeName | String | No | Full name of the employee | Employee Name |

### 4.3 OData Query Capabilities

| Capability | OData Option | Example |
|------------|-------------|---------|
| Filter by Name | $filter | $filter=contains(EmployeeName,'John') |
| Filter by Company Code | $filter | $filter=CompanyCode eq 'AT01' |
| Filter Active Only | $filter | $filter=ValidTo eq '9999-12-31' |
| Pagination | $top / $skip | $top=20&$skip=0 |
| Sorting | $orderby | $orderby=EmployeeName asc |
| Total Count | $count | $count=true |
| Select Fields | $select | $select=EmployeeId,EmployeeName,CompanyCode |
| Search | $search | $search=Kaar |

---

## 5. UI/UX Design Specifications

### 5.1 Application Architecture (MVC Pattern - SAPUI5)

```
ZPR_EMP_DASHBOARD/
 |-- webapp/
     |-- controller/
     |   |-- App.controller.js
     |   |-- Dashboard.controller.js
     |   |-- EmployeeDetail.controller.js
     |-- view/
     |   |-- App.view.xml
     |   |-- Dashboard.view.xml
     |   |-- EmployeeDetail.view.xml
     |-- model/
     |   |-- models.js
     |   |-- formatter.js
     |-- i18n/
     |   |-- i18n.properties
     |   |-- i18n_de.properties
     |-- Component.js
     |-- manifest.json
```

### 5.2 Screen: Dashboard (Main List View)

**Layout:** `sap.f.DynamicPage` with `sap.ui.table.Table` (or `sap.m.Table` for responsive)

**Header Area:**
- Application Title: "Employee Management Dashboard"
- Global Search Bar: `sap.m.SearchField` (placeholder: "Search by name or Employee ID...")
- Filter Button: Opens `sap.m.ViewSettingsDialog` or `sap.ui.comp.filterbar.FilterBar`
- Active/All toggle: `sap.m.SegmentedButton` (Active | All)
- Record Count indicator: "Showing X of Y employees"
- Export Button: `sap.m.Button` (icon: sap-icon://excel-attachment)

**Table Columns (Default View):**

| Column | Field | Sortable | Width |
|--------|-------|----------|-------|
| Employee ID | EmployeeId | Yes | 120px |
| Employee Name | EmployeeName | Yes | 200px |
| Company Code | CompanyCode | Yes | 130px |
| Personnel Area | PersonnelArea | Yes | 140px |
| Employee Group | EmployeeGroup | Yes | 130px |
| Emp. Sub-Group | EmployeeSubGroup | Yes | 140px |
| Org. Unit | OrganizationalUnit | Yes | 120px |
| Position ID | PositionId | Yes | 120px |
| Status | Derived from ValidTo | No | 100px |

**Status Badge Logic:**
- ValidTo = "9999-12-31" → Display: `Active` (Green - `sap.ui.core.ValueState.Success`)
- ValidTo < Today → Display: `Inactive` (Red - `sap.ui.core.ValueState.Error`)

### 5.3 Screen: Employee Detail View

**Layout:** `sap.f.FlexibleColumnLayout` (Two-column: List + Detail) OR dedicated `sap.m.Page`

**Sections:**
1. **Header Section** - Employee Name, ID, Status badge, Avatar/Placeholder icon
2. **Personal Information Panel** (`sap.m.Panel`)
   - Employee ID, Valid From, Valid To, Company Code
3. **Organizational Information Panel** (`sap.m.Panel`)
   - Personnel Area, Personnel Sub-Area, Employee Group, Employee Sub-Group
4. **Assignment Details Panel** (`sap.m.Panel`)
   - Cost Center, Job Key, Position ID, Organizational Unit
5. **Footer Action Bar** - Back button, Export Record button

### 5.4 Fiori Launchpad Tile Configuration

| Attribute | Value |
|-----------|-------|
| Tile Title | Employee Management |
| Tile Subtitle | View & Search Employees |
| Icon | sap-icon://employee |
| Semantic Object | ZEmployee |
| Action | display |
| Navigation Target | #ZEmployee-display |

---

## 6. Search & Filter Capabilities

### 6.1 Global Search
- **Control**: `sap.m.SearchField` bound to `$search` or `$filter=contains(EmployeeName,'X') or contains(EmployeeId,'X')`
- **Trigger**: On search button press (Enter or search icon click)
- **Minimum Characters**: 2 characters before search fires
- **Debounce**: 300ms debounce on live-search mode
- **Clear**: X button clears search and reloads full list

### 6.2 Advanced Filter Panel

| Filter Field | Control Type | OData Filter |
|-------------|-------------|-------------|
| Company Code | `sap.m.MultiComboBox` | $filter=CompanyCode eq 'X' |
| Personnel Area | `sap.m.MultiComboBox` | $filter=PersonnelArea eq 'X' |
| Employee Group | `sap.m.Select` | $filter=EmployeeGroup eq 'X' |
| Employee Sub-Group | `sap.m.Select` | $filter=EmployeeSubGroup eq 'X' |
| Organizational Unit | `sap.m.Input` with Value Help | $filter=OrganizationalUnit eq 'X' |
| Cost Center | `sap.m.Input` | $filter=CostCenter eq 'X' |
| Valid From (range) | `sap.m.DateRangeSelection` | $filter=ValidFrom ge 'X' and ValidFrom le 'Y' |
| Active Only | `sap.m.Switch` | $filter=ValidTo eq '9999-12-31' |

### 6.3 Combined Filter Logic
All filters combined using `and` operator:
```
$filter=(contains(EmployeeName,'John')) and (CompanyCode eq 'AT01') and (ValidTo eq '9999-12-31')
```

### 6.4 Sort Behavior
- Default sort: `EmployeeName asc`
- User-selectable sort on all columns via column header click
- Sort indicator shown in column header (up/down arrow)

---

## 7. Data Display Requirements

### 7.1 Pagination
- **Mode**: Server-side pagination via OData `$top` and `$skip`
- **Default Page Size**: 20 records per page
- **Control**: `sap.m.Paginator` or `sap.ui.table.Table` with `threshold` binding
- **Infinite Scroll Option**: Alternatively, `sap.m.Table` with `growingThreshold=20` and `growing=true`

### 7.2 Empty State Handling
| Scenario | Message Displayed |
|----------|-----------------|
| No records found | "No employees found. Try adjusting your filters." |
| Search returns 0 results | "No employees match your search criteria." |
| Backend unavailable | "Unable to load employee data. Please try again later." |
| Loading state | `sap.m.BusyIndicator` with "Loading employee data..." |

### 7.3 Data Formatting Rules

| Field | Formatting Rule |
|-------|----------------|
| ValidFrom / ValidTo | Format as DD/MM/YYYY using `sap.ui.model.type.Date` |
| EmployeeId | Display as-is (string); pad with leading zeros if length < 8 |
| CompanyCode | Display as-is (e.g., "AT01") |
| Status | Derived field - not from backend; computed in formatter.js |
| CostCenter | If empty (""), display as "N/A" |
| JobKey / OrganizationalUnit | If "0", display as "N/A" |
| PositionId | If "99999999", display as "Unassigned" |

---

## 8. Technical Architecture

### 8.1 Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend Framework | SAPUI5 1.120+ (Fiori 3 / Horizon Theme) |
| Programming Model | MVC (Model-View-Controller) |
| Data Binding | OData V4 Model (`sap.ui.model.odata.v4.ODataModel`) |
| Backend Service | SAP RAP (RESTful ABAP Programming Model) - OData V4 |
| Deployment | SAP BTP - HTML5 Application Repository OR SAP NetWeaver ABAP Frontend Server (BSP/ICF) |
| Build Tool | SAP Fiori Tools (VS Code / SAP BAS extension) |
| Package Manager | npm / MTA (Multi-Target Application) |

### 8.2 manifest.json - Key Configuration

```json
{
  "sap.app": {
    "id": "com.kaar.zpr.employee.dashboard",
    "type": "application",
    "title": "Employee Management Dashboard",
    "description": "End-to-end employee management dashboard",
    "applicationVersion": { "version": "1.0.0" }
  },
  "sap.ui5": {
    "models": {
      "": {
        "dataSource": "mainService",
        "type": "sap.ui.model.odata.v4.ODataModel",
        "settings": {
          "synchronizationMode": "None",
          "operationMode": "Server",
          "autoExpandSelect": true
        }
      }
    },
    "routing": {
      "routes": [
        { "name": "Dashboard", "pattern": "", "target": "Dashboard" },
        { "name": "EmployeeDetail", "pattern": "Employee/{EmployeeId}", "target": "EmployeeDetail" }
      ]
    }
  },
  "sap.app": {
    "dataSources": {
      "mainService": {
        "uri": "/sap/opu/odata4/sap/zpr_emp1_sb/srvd/sap/zpr_emp1_sd/0001/",
        "type": "OData",
        "settings": { "odataVersion": "4.0" }
      }
    }
  }
}
```

### 8.3 OData V4 Model Binding Pattern

**List Binding (Dashboard View):**
```javascript
// Dashboard.controller.js
const oTable = this.byId("employeeTable");
const oBinding = oTable.getBinding("items");

// Apply filters
const aFilters = [
  new Filter("ValidTo", FilterOperator.EQ, "9999-12-31")
];
oBinding.filter(aFilters);

// Apply sorting
const aSorters = [new Sorter("EmployeeName", false)];
oBinding.sort(aSorters);
```

**Context Binding (Detail View):**
```javascript
// EmployeeDetail.controller.js
const sPath = "/Employee(" + sEmployeeId + ")";
this.getView().bindObject({
  path: sPath,
  parameters: { $$updateGroupId: "auto" }
});
```

### 8.4 Destination Configuration (BTP Deployment)

| Attribute | Value |
|-----------|-------|
| Destination Name | ZPR_EMP_BACKEND |
| Type | HTTP |
| URL | http://azktlds5cp.kcloud.com:8000 |
| Proxy Type | OnPremise (via Cloud Connector) |
| Authentication | BasicAuthentication or PrincipalPropagation |
| Additional Properties | `WebIDEEnabled=true`, `WebIDEUsage=odata_gen` |

**xs-app.json Route:**
```json
{
  "routes": [
    {
      "source": "^/sap/opu/odata4/(.*)$",
      "destination": "ZPR_EMP_BACKEND",
      "authenticationType": "xsuaa"
    },
    {
      "source": "^(.*)$",
      "target": "$1",
      "service": "html5-apps-repo-rt",
      "authenticationType": "xsuaa"
    }
  ]
}
```

---

## 9. Security & Authorization

### 9.1 Authorization Concept

| Role | Authorization Object | Access Level |
|------|---------------------|-------------|
| HR_ADMIN | HR: Master Data (P_ORGIN) | All employees, all company codes |
| LINE_MANAGER | P_ORGINCON | Own organizational unit only |
| EMPLOYEE | P_PERNR | Own personnel number only |

### 9.2 SAP Authorization Objects

| Object | Field | Value |
|--------|-------|-------|
| P_ORGIN | INFTY | 0001 (Org. Assignment) |
| P_ORGIN | AUTHC | R (Read) |
| P_ORGIN | PERSA | Personnel Area (role-specific) |
| S_SERVICE | SRV_NAME | ZPR_EMP1_SD |
| S_SERVICE | SRV_TYPE | HT |

### 9.3 OData Service Authorization (RAP)
- Define access control via `@AccessControl.authorizationCheck: #CHECK` in CDS view
- Restrict entity set exposure in Service Binding for non-admin roles
- Implement DCL (Data Control Language) conditions in CDS: `WHERE PersonnelArea IN :user_personnel_areas`

### 9.4 Transport Security
- All HTTP communication over HTTPS (SSL/TLS 1.2+) in production
- CSRF token handling enabled via OData V4 model (`useBatch: true`)
- Same-origin policy enforced; CORS configured at gateway level
- Session management via SAP logon cookies or XSUAA JWT tokens (BTP)

---

## 10. Error Handling & Edge Cases

### 10.1 Error Scenarios & Handling

| Scenario | HTTP Code | User Message | Action |
|----------|-----------|-------------|--------|
| Backend unavailable | 500/503 | "Service temporarily unavailable. Please try again." | `sap.m.MessageBox.error` |
| Unauthorized access | 401/403 | "You are not authorized to view this data." | Redirect to Fiori Launchpad |
| Record not found | 404 | "The requested employee record was not found." | Show empty state in detail view |
| Session timeout | 401 | "Your session has expired. Please log in again." | Redirect to login page |
| Network timeout | Timeout | "Request timed out. Check your connection." | Retry button shown |
| Invalid filter input | Client | "Invalid filter value. Please check your input." | Inline field validation |
| Empty search string | Client | Minimum 2 characters required (enforced client-side) | SearchField validation |

### 10.2 Edge Case - Special Field Values

| Field | Edge Value | UI Behavior |
|-------|-----------|------------|
| PositionId | "99999999" | Display "Unassigned" |
| OrganizationalUnit | "0" | Display "N/A" |
| JobKey | "0" | Display "N/A" |
| CostCenter | "" (empty) | Display "N/A" |
| ValidTo | "9999-12-31" | Display "Active" status badge |

### 10.3 Concurrency & Refresh
- **Auto-refresh**: Not required (read-only Phase 1). Manual refresh via `sap.m.Button` (icon: sap-icon://refresh)
- **Stale Data**: On navigation back to list, binding is refreshed: `oBinding.refresh()`
- **Browser Back**: Handled via SAPUI5 Router history management

---

## 11. Performance Requirements

### 11.1 Load Performance Targets

| Metric | Target | Measurement |
|--------|--------|-------------|
| Initial Page Load (List) | < 3 seconds | Time to interactive (TTI) |
| Detail View Load | < 1.5 seconds | Context binding response |
| Search/Filter Response | < 2 seconds | OData filter query response |
| Pagination (next page) | < 1 second | $skip/$top OData call |
| Export (20 records) | < 5 seconds | Client-side generation |

### 11.2 OData Performance Optimization

| Technique | Implementation |
|-----------|---------------|
| Field Selection | Use `$select=EmployeeId,EmployeeName,CompanyCode,PersonnelArea,ValidTo` for list view (exclude unused fields) |
| Server-side Pagination | `$top=20&$skip=0` - never load all records at once |
| Count Optimization | `$count=true` in initial call only; cache count value |
| Debounced Search | 300ms debounce prevents excessive OData calls during typing |
| Batch Requests | Group multiple metadata calls in single `$batch` request |
| Auto-Expand Select | `autoExpandSelect: true` in ODataModel reduces payload |

---

## 12. Testing Requirements

### 12.1 Unit Testing

| Test Case | Component | Expected Result |
|-----------|-----------|----------------|
| UT-001 | Formatter: Status derivation from ValidTo | "9999-12-31" returns "Active"; past date returns "Inactive" |
| UT-002 | Formatter: PositionId "99999999" | Returns "Unassigned" |
| UT-003 | Formatter: Empty CostCenter | Returns "N/A" |
| UT-004 | Filter builder: Single filter | Correct OData $filter string generated |
| UT-005 | Filter builder: Combined filters | Correct AND-combined $filter string |
| UT-006 | Search: Less than 2 characters | Search not triggered; validation message shown |
| UT-007 | Model binding: OData V4 list | Binding initialized with correct path "/Employee" |

### 12.2 Integration Testing

| Test Case | Scenario | Expected Result |
|-----------|----------|----------------|
| IT-001 | Load employee list | 20 records loaded with correct fields from ZPR_EMP1_SD |
| IT-002 | Search by EmployeeName | $filter=contains(EmployeeName,'Kaar') returns matching records |
| IT-003 | Filter by CompanyCode 'AT01' | Only employees with CompanyCode='AT01' returned |
| IT-004 | Active employees toggle | $filter=ValidTo eq '9999-12-31' returns only active employees |
| IT-005 | Navigate to detail | Correct employee context loaded for EmployeeId='1' |
| IT-006 | Pagination - page 2 | $skip=20&$top=20 returns correct second page |
| IT-007 | Unauthorized user | 403 response triggers authorization error message |

### 12.3 UI/UX Testing

| Test Case | Scenario | Expected Result |
|-----------|----------|----------------|
| UX-001 | Responsive: Mobile (375px) | Table converts to responsive list layout |
| UX-002 | Empty state: No records | Empty state illustration and message displayed |
| UX-003 | Loading state | BusyIndicator shown during OData calls |
| UX-004 | Sort by EmployeeName | Table re-sorted; sort indicator visible in column header |
| UX-005 | Accessibility: Screen reader | All controls have `ariaLabel` and `tooltip` properties |
| UX-006 | Fiori Launchpad tile | Application launches correctly from tile |

### 12.4 Performance Testing

| Test Case | Condition | Pass Criteria |
|-----------|-----------|--------------|
| PT-001 | Load 500 employee records (paginated) | Page 1 (20 records) loads in < 3 seconds |
| PT-002 | Search across 500 records | Filter response in < 2 seconds |
| PT-003 | Concurrent users: 50 | No degradation beyond 3-second threshold |

---

## Appendix A: i18n Keys (Internationalization)

```properties
# i18n/i18n.properties
appTitle=Employee Management Dashboard
dashboardTitle=Employee Management Dashboard
searchPlaceholder=Search by name or Employee ID...
filterButtonText=Filters
activeToggle=Active
allToggle=All
noDataMessage=No employees found. Adjust your filters.
loadingMessage=Loading employee data...
columnEmployeeId=Employee ID
columnEmployeeName=Employee Name
columnCompanyCode=Company Code
columnPersonnelArea=Personnel Area
columnEmployeeGroup=Emp. Group
columnOrgUnit=Org. Unit
columnStatus=Status
statusActive=Active
statusInactive=Inactive
detailPageTitle=Employee Details
backButtonText=Back
exportButtonText=Export
unassigned=Unassigned
notAvailable=N/A
errorUnauthorized=You are not authorized to view this data.
errorServiceUnavailable=Service temporarily unavailable. Please try again.
errorNotFound=The requested employee record was not found.
```

---

## Appendix B: Fiori Tools Project Setup Commands

```bash
# Install SAP Fiori Tools
npm install -g @sap/fiori-tools-environment-check

# Create new SAPUI5 project (via Fiori Application Generator)
# Template: List Report Object Page OR Basic (for custom dashboard)
# Data Source: Connect to OData V4 service

# Local preview
npm start

# Build for deployment
npm run build

# Deploy to BTP HTML5 Repository
cf push   # or via mbt build + cf deploy
```

---

## Appendix C: Formatter.js - Reference Implementation

```javascript
// webapp/model/formatter.js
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
     */
    formatStatusState: function (sValidTo) {
      return sValidTo === "9999-12-31" ? "Success" : "Error";
    },

    /**
     * Formats special field values to display-friendly strings
     */
    formatSpecialValue: function (sValue, sField) {
      if (!sValue || sValue === "") return "N/A";
      if (sField === "PositionId" && sValue === "99999999") return "Unassigned";
      if ((sField === "OrganizationalUnit" || sField === "JobKey") 
          && sValue === "0") return "N/A";
      return sValue;
    }
  };
});
```

---

*End of Functional Requirements Specification*
