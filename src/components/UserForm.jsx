import React, { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";

const emptyUser = {
    name: "",
    email: "",
    mobile: null
};

const UserForm = ({ onSubmit, editData }) => {
    const [form, setForm] = useState(emptyUser);

    useEffect(() => {
        if (editData) setForm(editData);
    }, [editData]);

    const submitHandler = (e) => {
        e.preventDefault();
        onSubmit(form);
        setForm(emptyUser);
    };

    return (
        <form className="p-fluid mb-4" onSubmit={submitHandler}>
            <h3>{form.id ? "Edit User" : "Add User"}</h3>

            <div className="field">
                <label>Name</label>
                <InputText
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
            </div>

            <div className="field">
                <label>Email</label>
                <InputText
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
            </div>

            <div className="field">
                <label>Mobile</label>
                <InputNumber
                    value={form.mobile}
                    onValueChange={(e) => setForm({ ...form, mobile: e.value })}
                    useGrouping={false}
                />
            </div>

            <Button
                label={form.id ? "Update" : "Save"}
                icon="pi pi-check"
            />
        </form>
    );
};

export default UserForm;
