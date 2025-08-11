import { useState } from "react";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import {
  Button,
  TextField,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

import { useLocalizationGetActiveLanguage } from "src/actions/localization";

import { JsonResponse } from "../../../../components/json-response";
import { TableResponse } from "../../../../components/table-response";

export default function LocalizationGetActiveLanguageApiPage() {
  const [view, setView] = useState("Table");

  const [inputActiveLanguageId, setInputActiveLanguageId] = useState("");
  const [submittedActiveLanguageId, setSubmittedActiveLanguageId] =
    useState(null);

  const { activelanguage, activelanguageLoading, activelanguageError } =
    useLocalizationGetActiveLanguage(submittedActiveLanguageId);

  const handleGetActivelanguage = () => {
    setSubmittedActiveLanguageId(inputActiveLanguageId);
  };

  return (
    <>
      <Box marginY="2rem">
        <Typography variant="h4" marginBottom="1.5rem">
          GET
        </Typography>

        <Box component="div" gap="1rem" display="flex" key="0">
          <Box minWidth="35%">
            <TextField
              size="small"
              variant="outlined"
              fullWidth
              label="activeLanguageId"
              value={inputActiveLanguageId}
              onChange={(e) => setInputActiveLanguageId(e.target.value)}
            />
          </Box>
          <Button
            variant="outlined"
            onClick={handleGetActivelanguage}
            disabled={!inputActiveLanguageId || activelanguageLoading}
          >
            GET
          </Button>
        </Box>
      </Box>

      <Divider />

      {!activelanguageLoading && (activelanguageError || activelanguage) && (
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
                color={activelanguageError ? "error" : "success"}
                display="inline"
              >
                {activelanguageError ? activelanguageError.status : "200"}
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
                content={activelanguage}
                error={activelanguageError}
              />
            ) : (
              <JsonResponse content={activelanguage || activelanguageError} />
            )}
          </Box>
        </Box>
      )}
    </>
  );
}
