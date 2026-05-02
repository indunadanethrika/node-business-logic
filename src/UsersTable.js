import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";

const UsersTable = ({rows, selectedUser}) => {
    return (
    <TableContainer component={Paper}>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Actions</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {
                    rows.length > 0 ?
                    rows.map(row => (
                        <TableRow key={row.id}>
                            <TableCell component= 'th' scope="row">{row.id}</TableCell>
                            <TableCell component= 'th' scope="row">{row.name}</TableCell>
                            <TableCell>
                                <button
                                    sx = {{ margin : '0px 10px' }}
                                    onClick={ () => selectedUser({id : row.id, name : row.name})}
                                    >
                                    Update
                                </button>
                            </TableCell>
                            <TableCell>
                                <button
                                    sx = {{ margin : '0px 10px' }}
                                    onClick={ () => {}}
                                    >
                                    Delete
                                </button>
                            </TableCell>
                        </TableRow>
                    ))
                    :
                    (
                        <TableRow>
                            <TableCell>No users found.</TableCell>
                        </TableRow>
                    )
                }
            </TableBody>
        </Table>
    </TableContainer>
    );
}

export default UsersTable;