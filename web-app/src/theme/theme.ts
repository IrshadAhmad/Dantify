import { createTheme } from '@mui/material/styles';
import { grey } from '@mui/material/colors';
import { LAYOUT } from '../constants';

declare module "@mui/material/styles" {
    interface Theme {
        custom: {
            headerHeight: string;
            sidebarWidth: string;
        };
    }
    interface ThemeOptions {
        custom?: {
            headerHeight?: string;
            sidebarWidth?: string;
        };
    }
}

const theme = createTheme({
    custom: {
        headerHeight: LAYOUT.HEADER_HEIGHT,
        sidebarWidth: LAYOUT.SIDEBAR_WIDTH,
    },
    palette: {
        primary: {
            main: '#f44336',
            lighter: '#ff7961',
            light: '#ff7961',
            darker: '#c62828',
            dark: '#ba000d',
            contrastText: '#000',
            lighterChannel: '255 150 97',
            darkerChannel: '202 0 13',
        },
        secondary: {
            main: '#3f50b5',
            lighter: '#7986cb',
            light: '#757ce8',
            darker: '#303f9f',
            dark: '#002884',
            contrastText: '#fff',
            lighterChannel: '135 142 203',
            darkerChannel: '48 63 159',
        },
        error: {
            main: '#d32f2f',
            lighter: '#ef5350',
            light: '#e57373',
            darker: '#c62828',
            dark: '#b71c1c',
            contrastText: '#ffffff',
            lighterChannel: '255 205 210',
            darkerChannel: '183 28 28',
        },
        warning: {
            main: '#ffa000',
            lighter: '#ffb74d',
            darker: '#f57c00',
            contrastText: 'rgba(0, 0, 0, 0.87)',
            lighterChannel: '255 183 77',
            darkerChannel: '245 124 0',
        },
        info: {
            main: '#2196f3',
            lighter: '#64b5f6',
            darker: '#1e88e5',
            contrastText: '#ffffff',
            lighterChannel: '100 181 246',
            darkerChannel: '30 136 229',
        },
        success: {
            main: '#2e7d32',
            lighter: '#66bb6a',
            darker: '#1b5e20',
            contrastText: 'rgba(0, 0, 0, 0.87)',
            lighterChannel: '102 187 106',
            darkerChannel: '27 94 32',
        },
        text: {
            primary: grey[900],
            secondary: grey[600],
            disabled: grey[400],
        },
        background: {
            default: '#fcfcfc',
            paper: '#ffffff',
        },
    },

    components: {
        // ✅ AppBar (Header)
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: '#3BC4B2',
                    color: '#ffffff',
                },
            },
        },

        // ✅ Buttons (Zero-Round Corners)
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    borderRadius: "0px", // ✅ Zero border-radius
                },
            },
        },

        // ✅ TextFields (Zero-Round Corners)
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: "0px", // ✅ Zero border-radius
                        '& fieldset': { borderColor: '#3BC4B2' },
                        '&:hover fieldset': { borderColor: '#2FA494' },
                        '&.Mui-focused fieldset': { borderColor: '#3BC4B2' },
                    },
                },
            },
        },

        // ✅ Tables (Mobile Optimization)
        MuiTable: {
            styleOverrides: {
                root: {
                    minWidth: "100%",
                    "@media (max-width: 600px)": {
                        fontSize: "12px", // ✅ Reduce font size in mobile
                    },
                },
            },
        },
        MuiTableHead: {
            styleOverrides: {
                root: {
                    backgroundColor: grey[200], // Light background for header
                    fontWeight: "bold",
                    "@media (max-width: 600px)": {
                        fontSize: "12px", // ✅ Reduce font size in mobile
                    },
                },
            },
        },
        MuiTableRow: {
            styleOverrides: {
                root: {
                    height: "40px", // ✅ Reduce row height
                    "@media (max-width: 600px)": {
                        height: "30px", // ✅ Smaller row height in mobile
                    },
                },
            },
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    padding: "10px", // ✅ Reduce padding
                    "@media (max-width: 600px)": {
                        padding: "5px", // ✅ Smaller padding in mobile
                        fontSize: "12px", // ✅ Reduce font size in mobile
                    },
                },
            },
        },

        // ✅ Container (Reduce Margin/Padding on Mobile)
        MuiContainer: {
            styleOverrides: {
                root: {
                    paddingLeft: "16px",
                    paddingRight: "16px",
                    "@media (max-width: 600px)": {
                        paddingLeft: "0px",
                        paddingRight: "0px",
                    },
                },
            },
        },

        // ✅ Other Controls (Zero-Round Corners)
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: "0px",
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    borderRadius: "0px",
                },
            },
        },
        MuiSelect: {
            styleOverrides: {
                root: {
                    borderRadius: "0px",
                },
            },
        },
        MuiMenu: {
            styleOverrides: {
                paper: {
                    borderRadius: "0px",
                },
            },
        },
        MuiAutocomplete: {
            styleOverrides: {
                root: {
                    borderRadius: "0px",
                },
            },
        },
    },
});

export default theme;
