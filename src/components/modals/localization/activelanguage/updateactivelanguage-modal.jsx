import {
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Link,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from "@mui/material";
import { TableHeadCustom } from "../../../table/index.js";
import { Iconify } from "../../../iconify/index.js";
import { useTheme } from "@mui/material/styles";

import { Form, Field } from "../../../hook-form";
import * as zod from "zod";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import LoadingButton from "@mui/lab/LoadingButton";
import { mutate } from "swr";

import localizationAxios, {
  localizationEndpoints,
} from "../../../../lib/localization-axios.js";

const UPDATE_TABLE_HEAD = [
  { id: "propertyName", label: "Property Name", width: "30%" },
  { id: "propertyValue", label: "Property Value", width: "70%" },
];

const ActivelanguageSchema = zod.object({
  displayLabel: zod.string().nullable(),

  isDefault: zod.boolean().nullable(),

  enabled: zod.boolean().nullable(),

  note: zod.string().nullable(),
});

export default function LocalizationUpdateActiveLanguageModal({
  openDialog,
  selectedActiveLanguage,
}) {
  const [error, setError] = useState(null);

  const theme = useTheme();

  const requestParams = [
    {
      name: "displayLabel",
      value: selectedActiveLanguage?.displayLabel ?? "",
      type: "String",
    },

    {
      name: "isDefault",
      value: selectedActiveLanguage?.isDefault ?? false,
      type: "Boolean",
    },

    {
      name: "enabled",
      value: selectedActiveLanguage?.enabled ?? false,
      type: "Boolean",
    },

    { name: "note", value: selectedActiveLanguage?.note ?? "", type: "String" },
  ];

  const defaultValues = {
    displayLabel: selectedActiveLanguage?.displayLabel ?? "",

    isDefault: selectedActiveLanguage?.isDefault ?? false,

    enabled: selectedActiveLanguage?.enabled ?? false,

    note: selectedActiveLanguage?.note ?? "",
  };

  const methods = useForm({
    resolver: zodResolver(ActivelanguageSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      if (selectedActiveLanguage?.id) {
        const response = await localizationAxios.patch(
          localizationEndpoints.activeLanguage.updateActiveLanguage.replace(
            ":activeLanguageId",
            selectedActiveLanguage?.id,
          ),
          data,
        );
        setError(null);
        reset();
        console.info("RESPONSE", response);
        await mutate([
          localizationEndpoints.activeLanguage.listActiveLanguages,
        ]);
        openDialog.onFalse();
      }
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  useEffect(() => {
    methods.reset({
      displayLabel: selectedActiveLanguage?.displayLabel ?? "",

      isDefault: selectedActiveLanguage?.isDefault ?? false,

      enabled: selectedActiveLanguage?.enabled ?? false,

      note: selectedActiveLanguage?.note ?? "",
    });
  }, [selectedActiveLanguage]);

  if (!selectedActiveLanguage) return null;

  return (
    <Dialog open={openDialog.value} maxWidth="md">
      <DialogTitle>Update ActiveLanguage</DialogTitle>

      <Form methods={methods} onSubmit={onSubmit}>
        <DialogContent>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 600 }}>
              <TableHeadCustom headCells={UPDATE_TABLE_HEAD} />

              <TableBody>
                {requestParams.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell
                      sx={{ backgroundColor: theme.palette.grey[100] }}
                    >
                      <Chip variant="soft" label={row.name} />
                    </TableCell>
                    <TableCell>
                      {row.type === "Boolean" ? (
                        <Field.Checkbox name={row.name} />
                      ) : (
                        <Field.Text name={row.name} />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {error && (
            <DialogContentText color="error">
              {error.message
                ? error.message
                : "An error occurred while creating the activeLanguage."}
            </DialogContentText>
          )}
        </DialogContent>

        <DialogActions className="gap-2">
          <Link
            component="button"
            type="button"
            underline="always"
            onClick={openDialog.onFalse}
          >
            Cancel
          </Link>
          <LoadingButton
            type="submit"
            variant="contained"
            size="large"
            loading={isSubmitting}
            startIcon={<Iconify icon="material-symbols:save-outline" />}
          >
            Save
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
