import { lazy, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { GridActionsCellItem } from "@mui/x-data-grid";

import { CONFIG } from "src/global-config";
import { useLocalizationListActiveLanguages } from "src/actions/localization";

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
  title: `ActiveLanguage data - Localization module - ${CONFIG.appName}`,
};

const LocalizationUpdateActiveLanguageModal = lazy(
  () =>
    import(
      "src/components/modals/localization/activelanguage/updateactivelanguage-modal"
    ),
);

const LocalizationDeleteActiveLanguageModal = lazy(
  () =>
    import(
      "src/components/modals/localization/activelanguage/deleteactivelanguage-modal"
    ),
);

export default function LocalizationActiveLanguageAppPage() {
  const [selectedActiveLanguage, setSelectedActiveLanguage] = useState(null);

  const openEditDialog = useBoolean();

  const openDeleteDialog = useBoolean();

  const { setField, state } = useDataObjectContext();

  const { searchResults: options, searchLoading: loading } =
    useLocalizationListActiveLanguages();

  const OnEditClickHandler = (row) => {
    setSelectedActiveLanguage(row);
    openEditDialog.onTrue();
  };

  const OnDeleteClickHandler = (row) => {
    setSelectedActiveLanguage(row);
    openDeleteDialog.onTrue();
  };

  useEffect(() => {
    setField("name", "ActiveLanguage");
    setField("selectedApi", null);
    setField("defaultListRouteName", "listactiveLanguages");

    setField("createModal", "LocalizationCreateActiveLanguageModal");

    setField("cruds", [
      {
        name: "GetActiveLanguage",
        method: "GET",
        color: "primary",
        componentName: "LocalizationGetActiveLanguageApiPage",
      },

      {
        name: "CreateActiveLanguage",
        method: "CREATE",
        color: "success",
        componentName: "LocalizationCreateActiveLanguageApiPage",
      },

      {
        name: "UpdateActiveLanguage",
        method: "UPDATE",
        color: "info",
        componentName: "LocalizationUpdateActiveLanguageApiPage",
      },

      {
        name: "DeleteActiveLanguage",
        method: "DELETE",
        color: "error",
        componentName: "LocalizationDeleteActiveLanguageApiPage",
      },

      {
        name: "ListActiveLanguages",
        method: "LIST",
        color: "primary",
        componentName: "LocalizationListActiveLanguagesApiPage",
      },
    ]);
  }, [setField]);

  const columns = [
    { field: "lang", headerName: "lang", flex: 1 },

    { field: "displayLabel", headerName: "displayLabel", flex: 1 },

    {
      type: "boolean",
      field: "isDefault",
      headerName: "isDefault",
      width: 80,
      renderCell: (params) =>
        params.row.isDefault ? (
          <Iconify
            icon="eva:checkmark-circle-2-fill"
            sx={{ color: "primary.main" }}
          />
        ) : (
          "-"
        ),
    },

    {
      type: "boolean",
      field: "enabled",
      headerName: "enabled",
      width: 80,
      renderCell: (params) =>
        params.row.enabled ? (
          <Iconify
            icon="eva:checkmark-circle-2-fill"
            sx={{ color: "primary.main" }}
          />
        ) : (
          "-"
        ),
    },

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

      <LocalizationUpdateActiveLanguageModal
        openDialog={openEditDialog}
        selectedActiveLanguage={selectedActiveLanguage}
      />

      <LocalizationDeleteActiveLanguageModal
        openDialog={openDeleteDialog}
        selectedId={selectedActiveLanguage?.id}
      />
    </>
  );
}
