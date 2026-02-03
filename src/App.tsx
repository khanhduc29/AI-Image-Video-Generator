import { MantineProvider, createTheme } from "@mantine/core";
import "@mantine/core/styles.css";
import Home from "./pages/Home";

const theme = createTheme({
  fontFamily: "Inter, system-ui, sans-serif",
  defaultRadius: "md",
  primaryColor: "violet",

  components: {
    Paper: {
      styles: {
        root: {
          backgroundColor: "#11131c",
          border: "1px solid #1f2233",
        },
      },
    },

    Input: {
      styles: {
        input: {
          backgroundColor: "#0f111a",
          border: "1px solid #1f2233",
          "&:focus": {
            borderColor: "#8b5cf6",
          },
        },
      },
    },

    Button: {
      styles: {
        root: {
          backgroundColor: "#8b5cf6",
          fontWeight: 600,
          "&:hover": {
            backgroundColor: "#7c3aed",
          },
        },
      },
    },
  },
});

export default function App() {
  return (
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <Home />
    </MantineProvider>
  );
}
