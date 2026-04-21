import React, { useState, useEffect } from 'react'
import { api } from './../../config';
import axios from "axios"
import CardCategory from '../MuiComponents/CardCategory';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';


const Logics = () => {

    // Get
    let [users, setUsers] = useState([])

    async function get() {
        try {
            let { data } = await axios.get(api)
            setUsers(data.data)
            console.log(data.data);

        } catch (error) {
            console.error(error);

        }
    }

    useEffect(() => {
        get()
    }, [])

    // Delete
    async function Deleteuser(id) {
        try {
            await axios.delete(`${api}?id=${id}`)
            get()
        } catch (error) {
            console.error(error);

        }
    }

    //Post
    let [open , setOpen] = useState(false)
    let [name , setName] = useState("")

    async function Adduser() {
        try {
            await axios.post(api,{name})
            get()
            setOpen(false)
        } catch (error) {
            console.error(error);
            
        }
    }

    return (
        <>

            <Button onClick={() => setOpen(true)} sx={{marginTop:"40px"}} variant="contained">Add +</Button>

            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                role="alertdialog"
            >
                <DialogTitle id="alert-dialog-title">
                    {"Use Google's location service?"}
                </DialogTitle>
                <DialogContent>
                    <TextField value={name} onChange={(e) => setName(e.target.value)} id="filled-basic" label="Name" variant="filled" />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)} autoFocus>
                        Disagree
                    </Button>
                    <Button onClick={Adduser}>Agree</Button>
                </DialogActions>
            </Dialog>

            <div className="flex items-center justify-between overflow-auto py-4 px-1 lg:flex-wrap gap-5">
                {
                    users.length > 0 ? (users.map((user) => (
                        <CardCategory key={user.id} text={user.name} onDelete={() => Deleteuser(user.id)} />
                    ))) : "No Data"
                }
            </div>
        </>
    )
}

export default Logics

