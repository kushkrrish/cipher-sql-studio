import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api/v1'
});

export const getAllAssignments = () => {
    return API.get('/assignments');
}
export const getAssignmentById = (id) => {
    return API.get(`/assignments/${id}`)
};

export const executeQuery = (sql, assignmentId) => {
    return API.post('/query/execute', { sql, assignmentId });
}

export const getHint = (assignmentId, userSql,errorMessage = null) => {
    return API.post('/hints', { assignmentId, userSql ,errorMessage});
};
