import { createTheme } from '@mui/material/styles';

export const getMuiTheme = (mode: 'light' | 'dark') => {
    return createTheme({
        palette: {
            mode,
            primary: {
                main: mode === 'light' ? '#C8102E' : '#EF4444', // Matches --primary
                contrastText: '#ffffff',
            },
            success: { main: '#16A34A' },
            error: { main: '#DC2626' },
            background: {
                default: mode === 'light' ? '#F7F5F5' : '#0f1115',
                paper: mode === 'light' ? '#ffffff' : '#181b21',
            },
            text: {
                primary: mode === 'light' ? '#0f172a' : '#f8fafc',
                secondary: mode === 'light' ? '#64748b' : '#94a3b8',
            },
        },
        shape: { borderRadius: 10 },
        typography: {
            fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif',
            button: { textTransform: 'none', fontWeight: 600 },
        },
        components: {
            MuiTextField: {
                styleOverrides: {
                    root: {
                        '& .MuiOutlinedInput-root': {
                            backgroundColor: 'var(--input-bg)',
                            color: 'var(--input-text)',
                            borderRadius: 10,
                            '& fieldset': {
                                borderColor: 'var(--input-border)',
                            },
                            '&:hover fieldset': {
                                borderColor: 'color-mix(in srgb, var(--primary) 40%, transparent)',
                            },
                            '&.Mui-focused fieldset': {
                                borderColor: 'var(--primary)',
                                borderWidth: 1,
                                boxShadow: '0 0 0 4px color-mix(in srgb, var(--primary) 12%, transparent)',
                            },
                        },
                    },
                },
            },
            MuiSelect: {
                styleOverrides: {
                    root: {
                        backgroundColor: 'var(--input-bg)',
                        color: 'var(--input-text)',
                        '& .MuiOutlinedInput-notchedOutline': {
                            borderColor: 'var(--input-border)',
                        },
                    },
                },
            },
            MuiPagination: {
                styleOverrides: {
                    root: {
                        '& .MuiPaginationItem-root': {
                            color: 'var(--foreground)',
                            borderColor: 'var(--table-border)',
                            borderRadius: 8,
                            fontWeight: 500,
                        },
                        '& .MuiPaginationItem-root.Mui-selected': {
                            backgroundColor: 'var(--primary)',
                            borderColor: 'var(--primary)',
                            color: '#fff',
                        },
                        '& .MuiPaginationItem-root.Mui-selected:hover': {
                            backgroundColor: 'var(--primary)',
                            filter: 'brightness(1.05)',
                        },
                    },
                },
            },
            MuiTableCell: {
                styleOverrides: {
                    root: {
                        color: 'var(--foreground)',
                        borderBottomColor: 'var(--table-border)',
                    },
                    head: {
                        color: 'var(--table-header-text)',
                        backgroundColor: 'var(--table-header-bg)',
                        fontWeight: 'bold',
                    },
                },
            },
        },
    });
};
