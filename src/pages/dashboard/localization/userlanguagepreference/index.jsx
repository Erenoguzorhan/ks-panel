import { lazy, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { GridActionsCellItem } from "@mui/x-data-grid";

import { CONFIG } from "src/global-config";
import { useLocalizationListUserLanguagePreferences } from "src/actions/localization";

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
  title: `UserLanguagePreference data - Localization module - ${CONFIG.appName}`,
};

const LocalizationUpdateUserLanguagePreferenceModal = lazy(
  () =>
    import(
      "src/components/modals/localization/userlanguagepreference/updateuserlanguagepreference-modal"
    ),
);

const LocalizationDeleteUserLanguagePreferenceModal = lazy(
  () =>
    import(
      "src/components/modals/localization/userlanguagepreference/deleteuserlanguagepreference-modal"
    ),
);

export default function LocalizationUserLanguagePreferenceAppPage() {
  const [selectedUserLanguagePreference, setSelectedUserLanguagePreference] =
    useState(null);

  const openEditDialog = useBoolean();

  const openDeleteDialog = useBoolean();

  const { setField, state } = useDataObjectContext();

  const { searchResults: options, searchLoading: loading } =
    useLocalizationListUserLanguagePreferences();

  const OnEditClickHandler = (row) => {
    setSelectedUserLanguagePreference(row);
    openEditDialog.onTrue();
  };

  const OnDeleteClickHandler = (row) => {
    setSelectedUserLanguagePreference(row);
    openDeleteDialog.onTrue();
  };

  useEffect(() => {
    setField("name", "UserLanguagePreference");
    setField("selectedApi", null);
    setField("defaultListRouteName", "listuserLanguagePreferences");

    setField("createModal", "LocalizationCreateUserLanguagePreferenceModal");

    setField("cruds", [
      {
        name: "GetUserLanguagePreference",
        method: "GET",
        color: "primary",
        componentName: "LocalizationGetUserLanguagePreferenceApiPage",
      },

      {
        name: "CreateUserLanguagePreference",
        method: "CREATE",
        color: "success",
        componentName: "LocalizationCreateUserLanguagePreferenceApiPage",
      },

      {
        name: "UpdateUserLanguagePreference",
        method: "UPDATE",
        color: "info",
        componentName: "LocalizationUpdateUserLanguagePreferenceApiPage",
      },

      {
        name: "DeleteUserLanguagePreference",
        method: "DELETE",
        color: "error",
        componentName: "LocalizationDeleteUserLanguagePreferenceApiPage",
      },

      {
        name: "ListUserLanguagePreferences",
        method: "LIST",
        color: "primary",
        componentName: "LocalizationListUserLanguagePreferencesApiPage",
      },
    ]);
  }, [setField]);

  const columns = [
    { field: "userId", headerName: "userId", flex: 1 },

    { field: "lang", headerName: "lang", flex: 1 },

    { field: "source", headerName: "source", flex: 1 },

    { field: "lastChangedAt", headerName: "lastChangedAt", flex: 1 },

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

      <LocalizationUpdateUserLanguagePreferenceModal
        openDialog={openEditDialog}
        selectedUserLanguagePreference={selectedUserLanguagePreference}
      />

      <LocalizationDeleteUserLanguagePreferenceModal
        openDialog={openDeleteDialog}
        selectedId={selectedUserLanguagePreference?.id}
      />
    </>
  );
}
