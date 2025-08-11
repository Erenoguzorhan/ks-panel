import { useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { ToggleButton, ToggleButtonGroup } from "@mui/material";

import { JsonResponse } from "../../../../components/json-response/index.js";
import { TableResponse } from "../../../../components/table-response/index.js";
import localizationAxios, {
  localizationEndpoints,
} from "../../../../lib/localization-axios.js";

export default function LocalizationDeleteUserLanguagePreferenceApiPage() {
  const [view, setView] = useState("Table");
  const [deletedUserlanguagepreference, setDeletedUserlanguagepreference] =
    useState(null);
  const [userlanguagepreferenceLoading, setUserlanguagepreferenceLoading] =
    useState(false);

  const [error, setError] = useState(null);

  const [inputUserLanguagePreferenceId, setInputUserLanguagePreferenceId] =
    useState("");

  const handleDeleteUserlanguagepreference = async () => {
    try {
      setUserlanguagepreferenceLoading(true);
      const response = await localizationAxios.delete(
        localizationEndpoints.userlanguagepreference.deleteUserLanguagePreference.replace(
          ":userLanguagePreferenceId",
          inputUserLanguagePreferenceId,
        ),
      );
      setError(null);
      setDeletedUserlanguagepreference(null);
      console.info("RESPONSE", response);
      setDeletedUserlanguagepreference(response.data.userlanguagepreference);
      setUserlanguagepreferenceLoading(false);

      setInputUserLanguagePreferenceId("");
    } catch (ex) {
      console.error(ex);
      setError(ex);
      setUserlanguagepreferenceLoading(false);
    }
  };

  return (
    <Box>
      <Box marginY="2rem">
        <Box marginBottom="2rem">
          <Typography variant="h4" marginBottom="1.5rem">
            DELETE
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
            <Button
              variant="outlined"
              color="error"
              onClick={handleDeleteUserlanguagepreference}
              disabled={
                !inputUserLanguagePreferenceId || userlanguagepreferenceLoading
              }
            >
              DELETE
            </Button>
          </Box>
        </Box>
      </Box>
      <Divider />

      {!userlanguagepreferenceLoading &&
        (error || deletedUserlanguagepreference) && (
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
                  {error ? error.status : "200"}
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
                  content={deletedUserlanguagepreference}
                  error={error}
                />
              ) : (
                <JsonResponse
                  content={deletedUserlanguagepreference || error}
                />
              )}
            </Box>
          </Box>
        )}
    </Box>
  );
}
