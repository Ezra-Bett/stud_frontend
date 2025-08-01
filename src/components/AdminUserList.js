// import React, { useEffect, useState } from "react";
// import API from "../api";
// import { Box, Button, TextField, Typography, Table, TableBody, TableCell, TableHead, TableRow, Select, MenuItem } from "@mui/material";
//
// function AdminUserList() {
//     const [users, setUsers] = useState([]);
//
//     const fetchUsers = async () => {
//         const res = await API.get("users/");
//         setUsers(res.data);
//     };
//
//     useEffect(() => {
//         fetchUsers();
//     }, []);
//
//     const handleRoleChange = async (id, newRole) => {
//         await API.patch(`users/${id}/`, { role: newRole });
//         fetchUsers();
//     };
//
//     const handleDelete = async (id) => {
//         await API.delete(`users/${id}/`);
//         fetchUsers();
//     };
//
//     return (
//         <Box>
//             <Typography variant="h5" mb={2}>User Management</Typography>
//             <Table>
//                 <TableHead>
//                     <TableRow>
//                         <TableCell>Username</TableCell>
//                         <TableCell>Email</TableCell>
//                         <TableCell>Role</TableCell>
//                         <TableCell>Actions</TableCell>
//                     </TableRow>
//                 </TableHead>
//                 <TableBody>
//                     {users.map(user => (
//                         <TableRow key={user.id}>
//                             <TableCell>{user.username}</TableCell>
//                             <TableCell>{user.email}</TableCell>
//                             <TableCell>
//                                 <Select
//                                     value={user.role}
//                                     onChange={(e) => handleRoleChange(user.id, e.target.value)}
//                                 >
//                                     <MenuItem value="admin">Admin</MenuItem>
//                                     <MenuItem value="teacher">Teacher</MenuItem>
//                                     <MenuItem value="student">Student</MenuItem>
//                                 </Select>
//                             </TableCell>
//                             <TableCell>
//                                 <Button color="error" onClick={() => handleDelete(user.id)}>Delete</Button>
//                             </TableCell>
//                         </TableRow>
//                     ))}
//                 </TableBody>
//             </Table>
//         </Box>
//     );
// }
//
// export default AdminUserList;
