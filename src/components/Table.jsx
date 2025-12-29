import React from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";

const Table = ({ users, onEdit, onDelete }) => {
    const actionTemplate = (row) => (
        <>
            <Button
                icon="pi pi-pencil"
                className="p-button-text"
                onClick={() => onEdit(row)}
            />
            <Button
                icon="pi pi-trash"
                className="p-button-text p-button-danger"
                onClick={() => onDelete(row.id)}
            />
        </>
    );

    return (
        <>
            <h3>User List</h3>
            <DataTable value={users} paginator rows={5}>
                <Column field="name" header="Name" />
                <Column field="email" header="Email" />
                <Column field="mobile" header="Mobile" />
                <Column header="Actions" body={actionTemplate} />
            </DataTable>
        </>
    );
};

export default Table;
