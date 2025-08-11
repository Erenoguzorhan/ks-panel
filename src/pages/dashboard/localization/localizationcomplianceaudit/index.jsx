import { lazy, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { GridActionsCellItem } from "@mui/x-data-grid";

import { CONFIG } from "src/global-config";
import { useLocalizationListLocalizationComplianceAudits } from "src/actions/localization";

import { Iconify } from "src/components/iconify";

import { DashboardContent } from "../../../../layouts/dashboard/index.js";
import { useDataObjectContext } from "../../../../components/nav-section/data/context";
import {
  DataObjectApi,
  DataObjectList,
} from "../../../../components/data-object/index.js";
import { useBoolean } from "minimal-shared/hooks";

// ----------------------------------------------------------------------
// TODO: Add the feature to tell the user what crud route need to be created to use add,update and delete

const metadata = {
  title: `LocalizationComplianceAudit data - Localization module - ${CONFIG.appName}`,
};

const LocalizationUpdateLocalizationComplianceAuditModal = lazy(
  () =>
    import(
      "src/components/modals/localization/localizationcomplianceaudit/updatelocalizationcomplianceaudit-modal"
    ),
);

const LocalizationDeleteLocalizationComplianceAuditModal = lazy(
  () =>
    import(
      "src/components/modals/localization/localizationcomplianceaudit/deletelocalizationcomplianceaudit-modal"
    ),
);

export default function LocalizationLocalizationComplianceAuditAppPage() {
  const [
    selectedLocalizationComplianceAudit,
    setSelectedLocalizationComplianceAudit,
  ] = useState(null);

  const openEditDialog = useBoolean();

  const openDeleteDialog = useBoolean();

  const { setField, state } = useDataObjectContext();

  const { searchResults: options, searchLoading: loading } =
    useLocalizationListLocalizationComplianceAudits();

  const OnEditClickHandler = (row) => {
    setSelectedLocalizationComplianceAudit(row);
    openEditDialog.onTrue();
  };

  const OnDeleteClickHandler = (row) => {
    setSelectedLocalizationComplianceAudit(row);
    openDeleteDialog.onTrue();
  };

  useEffect(() => {
    setField("name", "LocalizationComplianceAudit");
    setField("selectedApi", null);
    setField("defaultListRouteName", "listlocalizationComplianceAudits");

    setField(
      "createModal",
      "LocalizationCreateLocalizationComplianceAuditModal",
    );

    setField("cruds", [
      {
        name: "GetLocalizationComplianceAudit",
        method: "GET",
        color: "primary",
        componentName: "LocalizationGetLocalizationComplianceAuditApiPage",
      },

      {
        name: "CreateLocalizationComplianceAudit",
        method: "CREATE",
        color: "success",
        componentName: "LocalizationCreateLocalizationComplianceAuditApiPage",
      },

      {
        name: "UpdateLocalizationComplianceAudit",
        method: "UPDATE",
        color: "info",
        componentName: "LocalizationUpdateLocalizationComplianceAuditApiPage",
      },

      {
        name: "DeleteLocalizationComplianceAudit",
        method: "DELETE",
        color: "error",
        componentName: "LocalizationDeleteLocalizationComplianceAuditApiPage",
      },

      {
        name: "ListLocalizationComplianceAudits",
        method: "LIST",
        color: "primary",
        componentName: "LocalizationListLocalizationComplianceAuditsApiPage",
      },
    ]);
  }, [setField]);

  const columns = [
    { field: "checkDate", headerName: "checkDate", flex: 1 },

    { field: "status", headerName: "status", flex: 1 },

    { field: "missingKeys", headerName: "missingKeys", flex: 1 },

    { field: "note", headerName: "note", flex: 1 },
    {
      type: "actions",
      field: "actions",
      headerName: "Actions",
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      getActions: (params) => [
        <GridActionsCellItem
          showInMenu
          icon={<Iconify icon="solar:pen-bold" />}
          label="Update"
          onClick={() => OnEditClickHandler(params.row)}
        />,

        <GridActionsCellItem
          showInMenu
          icon={<Iconify icon="solar:trash-bin-trash-bold" />}
          label="Delete"
          onClick={() => OnDeleteClickHandler(params.row)}
          sx={{ color: "error.main" }}
        />,
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <DashboardContent maxWidth="xl">
        {state.display === "List" ? (
          <DataObjectList columns={columns} rows={options} />
        ) : (
          <DataObjectApi />
        )}
      </DashboardContent>

      <LocalizationUpdateLocalizationComplianceAuditModal
        openDialog={openEditDialog}
        selectedLocalizationComplianceAudit={
          selectedLocalizationComplianceAudit
        }
      />

      <LocalizationDeleteLocalizationComplianceAuditModal
        openDialog={openDeleteDialog}
        selectedId={selectedLocalizationComplianceAudit?.id}
      />
    </>
  );
}
