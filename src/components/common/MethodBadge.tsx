import Typography from "@mui/material/Typography";
import { FONT_FAMILY_MONO } from "../../constants/api";
import type { HttpMethod } from "../../types/api";
import { getMethodTone } from "../../utils/request";

interface MethodBadgeProps {
  method: HttpMethod;
}

const MethodBadge = ({ method }: MethodBadgeProps) => {
  const tone = getMethodTone(method);

  return (
    <Typography
      component="span"
      sx={{
        fontFamily: FONT_FAMILY_MONO,
        fontSize: "0.75rem",
        fontWeight: 600,
        lineHeight: 1.5,
        color: `${tone}.main`,
        letterSpacing: "0.02em",
      }}
    >
      {method}
    </Typography>
  );
};

export default MethodBadge;
