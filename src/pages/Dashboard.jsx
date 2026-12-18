import { useEffect, useState } from 'react';
import { getDocuments, createDocument, deleteDocument } from "../api/documentApi";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
    const { user, token, logout } = useAuth();

    const [documents, setDocuments] = useState([]);
    const [title, setTitle] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [content, setContent] = useState("");

    const loadDocuments = async () => {
        try {
            const data = await getDocuments(token);
            setDocuments(data);
        }
        catch (err) {
            setError("Unable to load documents");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        if (token) {
            loadDocuments();
        }
    }, [token]);
    const handleCreate = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        try {
            const newDocument = await createDocument(token, {
                title, content
            });
            setDocuments(prev => [newDocument, ...prev]);
            setTitle("");
            setContent("");
        } catch (err) {
            setError("Unable to create document");
        }
    }
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this document?")) return;
        try {
            await deleteDocument(token,id);
            setDocuments(prev => prev.filter(doc => doc.id != id));
        } catch (err) {
            setError("Unable to delete document.");
        }
    };
    if (loading) return <h2>Loading documents...</h2>
    return (
        <div>
            <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 20px", fontSize: "16px" }}>
                <button onClick={() => { logout(); window.location.href = "/login"; }}>Logout</button>
            </div>
            <h1>CollabDocs Dashboard</h1>
            <p>Welcome,{user?.displayName || user?.email}</p>

            
            <hr />
            <h2>Create Document</h2>
            <form onSubmit={handleCreate}>
                <input type="text" placeholder="Document Title" value={title} onChange={(e) => setTitle(e.target.value)} required ></input>
                <br />
                 <br/>
                <textarea type="text" placeholder="Description" value={content} onChange={(e) => setContent(e.target.value)} required row={5} ></textarea>
                <br />
                <br/>
                <button type="submit">Create</button>
            </form>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <hr />
            <h2>Your Documents: </h2>
            {documents.length === 0 ? (<p>No Documents yet. Create your first document!</p>) : (
                documents.map(doc => (
                    <div key={doc.id}>
                        <h3>{doc.title}</h3>
                        <p>{doc.content}</p>
                        <br/>
                        <p>Last Updated: {new Date(doc.updatedAt).toLocaleString()}</p>
                        <button onClick={() => handleDelete(doc.id)}>Delete</button>
                        <hr />

                    </div>
                ))
            )}
        </div>
    );
}
export default Dashboard;