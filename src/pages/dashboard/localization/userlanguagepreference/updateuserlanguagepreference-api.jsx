import * as zod from "zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Divider from "@mui/material/Divider";
import { useTheme } from "@mui/material/styles";
import LoadingButton from "@mui/lab/LoadingButton";
import {
  Box,
  Chip,
  Link,
  Table,
  Paper,
  TableRow,
  TextField,
  TableBody,
  TableCell,
  TableHead,
  Typography,
  ToggleButton,
  TableContainer,
  ToggleButtonGroup,
} from "@mui/material";

import { Form, Field } from "../../../../components/hook-form";
import { JsonResponse } from "../../../../components/json-response";
import { TableResponse } from "../../../../components/table-response";
import localizationAxios, {
  localizationEndpoints,
} from "../../../../lib/localization-axios.js";

const requestParams = [
  { name: "lang", value: "", type: "String" },

  { name: "source", value: "", type: "Enum" },

  { name: "lastChangedAt", value: "", type: "Date" },

  { name: "note", value: "", type: "String" },
];

const UserlanguagepreferenceSchema = zod.object({
  lang: zod.string().nullable(),

  source: zod.string().nullable(),

  lastChangedAt: zod.string().nullable(),

  note: zod.string().nullable(),
});

export default function LocalizationUpdateUserLanguagePreferenceApiPage() {
  const [view, setView] = useState("Table");
  const [updatedUserlanguagepreference, setUpdatedUserlanguagepreference] =
    useState(null);
  const [error, setError] = useState(null);

  const [inputUserLanguagePreferenceId, setInputUserLanguagePreferenceId] =
    useState("");

  const theme = useTheme();

  const defaultValues = {
    lang: "",

    source: "",

    lastChangedAt: "",

    note: "",
  };

  const methods = useForm({
    resolver: zodResolver(UserlanguagepreferenceSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  const onSubmit = handleSubmit(async (data) => {
    try {
      const response = await localizationAxios.patch(
        localizationEndpoints.userLanguagePreference.updateUserLanguagePreference.replace(
          ":userLanguagePreferenceId",
          inputUserLanguagePreferenceId,
        ),
        data,
      );
      setError(null);
      setUpdatedUserlanguagepreference(null);
      reset();
      console.info("RESPONSE", response);
      setUpdatedUserlanguagepreference(response.data.userLanguagePreference);
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Box marginY="2rem">
        <Box marginBottom="2rem">
          <Typography variant="h4" marginBottom="1.5rem">
            UPDATE
          </Typography>

          <Box component="div" gap="1rem" display="flex" key="0">
            <Box minWidth="35%">
              <TextField
                size="small"
                variant="outlined"
                fullWidth
                label="userLanguagePreferenceId"
                value={inputUserLanguagePreferenceId}
                onChange={(e) =>
                  setInputUserLanguagePreferenceId(e.target.value)
                }
              />
            </Box>
          </Box>
        </Box>

        <TableContainer component={Paper} sx={{ mb: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell width="30%">
                  <Typography variant="body1" fontWeight="bold">
                    Property Name
                  </Typography>
                </TableCell>
                <TableCell width="70%">
                  <Typography variant="body1" fontWeight="bold">
                    Property Value
                  </Typography>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {requestParams.map((row) => (
                <TableRow key={row.name}>
                  <TableCell sx={{ backgroundColor: theme.palette.grey[100] }}>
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
        <Box display="flex" justifyContent="flex-end" gap={2}>
          <Link component="button" underline="always" onClick={() => reset()}>
            Cancel
          </Link>
          <LoadingButton
            type="submit"
            variant="contained"
            size="large"
            loading={isSubmitting}
          >
            Save
          </LoadingButton>
        </Box>
      </Box>
      <Divider />
      {(updatedUserlanguagepreference || error) && (
        <Box paddingTop="2rem">
          <Box
            display="flex"
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="subtitle1">
              STATUS:{" "}
              <Typography
                component="span"
                variant="subtitle1"
                color={error ? "error" : "success"}
                display="inline"
              >
                {error ? (error.status ?? "500") : "200"}
              </Typography>
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
              <ToggleButtonGroup
                color="standard"
                value={view}
                exclusive
                onChange={(_, val) => val && setView(val)}
              >
                <ToggleButton value="Table" sx={{ paddingX: "2rem" }}>
                  Table
                </ToggleButton>
                <ToggleButton value="JSON" sx={{ paddingX: "2rem" }}>
                  JSON
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Box>
          <Box>
            {view === "Table" ? (
              <TableResponse
                content={updatedUserlanguagepreference}
                error={error}
              />
            ) : (
              <JsonResponse content={updatedUserlanguagepreference || error} />
            )}
          </Box>
        </Box>
      )}
    </Form>
  );
}
