import api from "./axios";


export const getDocuments = async (token) => {
    const response = await api.get('/Document', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const deleteDocument = async (token, documentId) => {
    const response = await api.delete(`/Document/${documentId}`,{
headers:{
    Authorization:`Bearer ${token}`
    }
    });
    return response.data;
}

export const createDocument = async (token, documentData) => {
    const response = await api.post("/Document",
        documentData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
}