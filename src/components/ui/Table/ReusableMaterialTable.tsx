import { useState } from 'react';
import {
    MaterialReactTable,
    useMaterialReactTable,
    type MRT_ColumnDef,
} from 'material-react-table';
import { Box, Typography, Select, MenuItem, Pagination, Button, Menu } from '@mui/material';
import { Upload, FileText, FileSpreadsheet, ChevronDown } from 'lucide-react';

export interface ReusableMaterialTableProps<T extends Record<string, any>> {
    columns: MRT_ColumnDef<T>[];
    data: T[];
    loading?: boolean;
    isLoading?: boolean;
    enableRowActions?: boolean;
    enableRowSelection?: boolean;
    enableColumnActions?: boolean;
    enableSorting?: boolean;
    enablePagination?: boolean;
    renderRowActionMenuItems?: (props: any) => React.ReactNode[];
    renderRowActions?: (props: any) => React.ReactNode;
    renderTopToolbarCustomActions?: (props: any) => React.ReactNode;
    enableExport?: boolean;
    onExportPDF?: (rows: any[]) => void;
    onExportExcel?: (rows: any[]) => void;
    serverSidePagination?: {
        totalRows: number;
        pageIndex: number;
        pageSize: number;
        onPageChange: (newPageIndex: number) => void;
        onPageSizeChange: (newPageSize: number) => void;
    };
}

const ExportMenu = ({ table, onExportPDF, onExportExcel }: { table: any; onExportPDF?: (rows: any[]) => void; onExportExcel?: (rows: any[]) => void }) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const rows = table.getFilteredRowModel().rows;

    return (
        <Box>
            <Button
                variant="outlined"
                onClick={(e) => setAnchorEl(e.currentTarget)}
                startIcon={<Upload size={18} />}
                endIcon={<ChevronDown size={18} />}
                sx={{
                    textTransform: 'none', color: '#fff', border: 'none',
                    background: 'var(--btn-primary-bg)',
                    boxShadow: '0 4px 12px -4px rgba(200, 16, 46, 0.45)',
                    '&:hover': { background: 'var(--btn-primary-bg)', filter: 'brightness(1.05)', border: 'none', color: '#fff' },
                    fontWeight: 600, borderRadius: '10px', px: 2, height: '38px',
                }}
            >
                Export
            </Button>
            <Menu
                anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}
                PaperProps={{ sx: { mt: 1, boxShadow: '0 12px 32px -8px rgb(0 0 0 / 0.18)', borderRadius: '12px', minWidth: '170px', border: '1px solid var(--table-border)', backgroundColor: 'var(--card-bg)', '& .MuiMenuItem-root:hover': { backgroundColor: 'var(--surface-hover)' } } }}
            >
                <MenuItem onClick={() => { onExportPDF?.(rows); setAnchorEl(null); }} sx={{ gap: 2 }}>
                    <FileText size={18} color="var(--primary)" />
                    <Typography variant="body2" sx={{ fontWeight: 500, color: 'var(--foreground)' }}>PDF</Typography>
                </MenuItem>
                <MenuItem onClick={() => { onExportExcel?.(rows); setAnchorEl(null); }} sx={{ gap: 2 }}>
                    <FileSpreadsheet size={18} color="var(--success)" />
                    <Typography variant="body2" sx={{ fontWeight: 500, color: 'var(--foreground)' }}>Excel</Typography>
                </MenuItem>
            </Menu>
        </Box>
    );
};

function ReusableMaterialTable<T extends Record<string, any>>({
    columns, data, loading, isLoading, enableRowActions, enableRowSelection,
    enableColumnActions, enableSorting, enablePagination, renderRowActionMenuItems,
    renderRowActions, renderTopToolbarCustomActions, enableExport = true,
    onExportPDF, onExportExcel, serverSidePagination,
}: ReusableMaterialTableProps<T>) {

    const table = useMaterialReactTable({
        columns,
        data,
        state: { isLoading: isLoading ?? loading },
        manualPagination: !!serverSidePagination,
        muiTablePaperProps: {
            elevation: 0,
            sx: { border: '1px solid var(--table-border)', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 1px 2px rgba(16,24,40,0.04)', backgroundColor: 'var(--card-bg)' },
        },
        muiTableHeadCellProps: {
            align: 'left',
            sx: {
                backgroundColor: 'var(--table-header-bg)',
                color: 'var(--table-header-text)',
                fontWeight: 700,
                fontSize: '12.5px',
                letterSpacing: '0.01em',
                borderRight: '1px solid var(--table-border)',
                borderBottom: '1px solid var(--table-border)',
                py: 1.25,
                '& .Mui-TableHeadCell-Content': { justifyContent: 'flex-start' },
                '&:last-child': { borderRight: 'none' },
            },
        },
        muiTableBodyRowProps: () => ({
            sx: {
                backgroundColor: 'var(--card-bg)',
                borderBottom: '1px solid var(--table-border)',
                transition: 'background-color 150ms ease',
                '&:nth-of-type(even) td': { backgroundColor: 'var(--table-row-striped)' },
                '&:hover td': { backgroundColor: 'var(--table-row-hover)' },
            },
        }),
        muiTableBodyCellProps: {
            align: 'left',
            sx: {
                borderRight: '1px solid var(--table-border)',
                color: 'var(--foreground)',
                padding: '10px 12px',
                fontSize: '13px',
                '&:last-child': { borderRight: 'none' },
            },
        },
        muiTopToolbarProps: { sx: { backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--table-border)', minHeight: '56px', px: 1, '& .MuiIconButton-root': { color: 'var(--muted)' }, '& .MuiIconButton-root:hover': { color: 'var(--primary)', backgroundColor: 'var(--surface-hover)' } } },
        muiTableContainerProps: { sx: { backgroundColor: 'var(--card-bg)' } },
        muiSearchTextFieldProps: { size: 'small', variant: 'outlined', placeholder: 'Search records…', sx: { '& .MuiOutlinedInput-root': { borderRadius: '10px' } } },
        enableDensityToggle: true,
        enableFullScreenToggle: true,
        enableGlobalFilter: true,
        enableRowSelection,
        enableColumnActions,
        enableSorting,
        enablePagination,
        renderBottomToolbar: ({ table }) => {
            const currentPageSize = serverSidePagination
                ? serverSidePagination.pageSize
                : table.getState().pagination.pageSize;

            const totalRowsCount = serverSidePagination
                ? serverSidePagination.totalRows
                : data.length;

            const selectValue = (currentPageSize >= totalRowsCount || currentPageSize > 150)
                ? 'All'
                : currentPageSize;

            return (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, justifyContent: "space-between", alignItems: "center", px: 2, py: 1.25, backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--table-border)' }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Typography sx={{ fontWeight: 500, fontSize: "13px", color: 'var(--muted)' }}>Rows per page</Typography>
                        <Select
                            size="small"
                            value={selectValue}
                            onChange={(e) => {
                                const val = e.target.value;
                                if (val === 'All') {
                                    const allSize = Math.max(totalRowsCount, 100000);
                                    if (serverSidePagination) {
                                        serverSidePagination.onPageSizeChange(allSize);
                                    } else {
                                        table.setPageSize(allSize);
                                    }
                                } else {
                                    const newSize = Number(val);
                                    if (serverSidePagination) {
                                        serverSidePagination.onPageSizeChange(newSize);
                                    } else {
                                        table.setPageSize(newSize);
                                    }
                                }
                            }}
                            sx={{
                                minWidth: 72, height: 32, borderRadius: '8px',
                                fontSize: '13px',
                                color: 'var(--foreground)',
                                '.MuiOutlinedInput-notchedOutline': { borderColor: 'var(--table-border)' },
                                '.MuiSelect-icon': { color: 'var(--foreground)' },
                                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--input-border)' },
                            }}
                        >
                            {[10, 20, 30, 50, 100, 150, 200, "All"].map((size) => <MenuItem key={size} value={size} sx={{ fontSize: '13px' }}>{size}</MenuItem>)}
                        </Select>
                    </Box>
                    <Pagination
                        count={serverSidePagination ? Math.ceil(serverSidePagination.totalRows / serverSidePagination.pageSize) : table.getPageCount()}
                        page={(serverSidePagination ? serverSidePagination.pageIndex : table.getState().pagination.pageIndex) + 1}
                        onChange={(_, value) => {
                            if (serverSidePagination) {
                                serverSidePagination.onPageChange(value - 1);
                            } else {
                                table.setPageIndex(value - 1);
                            }
                        }}
                        variant="outlined" shape="rounded" size="small" color="primary"
                    />
                </Box>
            );
        },
        initialState: { pagination: { pageSize: 10, pageIndex: 0 }, density: 'compact' },
        renderEmptyRowsFallback: () => (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 2 }}>
                <Typography variant="body2" sx={{ color: 'var(--muted)', py: 3 }}>No records to display</Typography>
            </Box>
        ),
        enableRowActions,
        renderRowActionMenuItems,
        renderRowActions,
        renderTopToolbarCustomActions: (props) => (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                {renderTopToolbarCustomActions?.(props)}
                {enableExport && <ExportMenu table={table} onExportPDF={onExportPDF} onExportExcel={onExportExcel} />}
            </Box>
        ),
        positionActionsColumn: 'last',
        enableColumnOrdering: true,
        displayColumnDefOptions: { 'mrt-row-actions': { header: 'Action' } },
    });

    return (
        <div id='table-scroll' style={{ width: '100%', overflowX: 'auto' }}>
            <MaterialReactTable table={table} />
        </div>
    );
}

export default ReusableMaterialTable;
