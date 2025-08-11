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
import adminAxios, { adminEndpoints } from "../../../../lib/admin-axios.js";

const requestParams = [
  { name: "mode", value: "", type: "Enum" },

  { name: "setByUserId", value: "", type: "ID" },

  { name: "updatedAtPolicy", value: "", type: "Date" },

  { name: "note", value: "", type: "String" },
];

const RegistrationpolicySchema = zod.object({
  mode: zod.string().min(1, { message: "mode is required" }),

  setByUserId: zod.string().min(1, { message: "setByUserId is required" }),

  updatedAtPolicy: zod.string().nullable(),

  note: zod.string().nullable(),
});

export default function AdminUpdateRegistrationPolicyApiPage() {
  const [view, setView] = useState("Table");
  const [updatedRegistrationpolicy, setUpdatedRegistrationpolicy] =
    useState(null);
  const [error, setError] = useState(null);

  const [inputRegistrationPolicyId, setInputRegistrationPolicyId] =
    useState("");

  const theme = useTheme();

  const defaultValues = {
    mode: "",

    setByUserId: "",

    updatedAtPolicy: "",

    note: "",
  };

  const methods = useForm({
    resolver: zodResolver(RegistrationpolicySchema),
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
      const response = await adminAxios.patch(
        adminEndpoints.registrationPolicy.updateRegistrationPolicy.replace(
          ":registrationPolicyId",
          inputRegistrationPolicyId,
        ),
        data,
      );
      setError(null);
      setUpdatedRegistrationpolicy(null);
      reset();
      console.info("RESPONSE", response);
      setUpdatedRegistrationpolicy(response.data.registrationPolicy);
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
                label="registrationPolicyId"
                value={inputRegistrationPolicyId}
                onChange={(e) => setInputRegistrationPolicyId(e.target.value)}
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
      {(updatedRegistrationpolicy || error) && (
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
                content={updatedRegistrationpolicy}
                error={error}
              />
            ) : (
              <JsonResponse content={updatedRegistrationpolicy || error} />
            )}
          </Box>
        </Box>
      )}
    </Form>
  );
}
