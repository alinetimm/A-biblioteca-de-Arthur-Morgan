import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

import BookIcon from "../assets/book-icon.png";
import AdminIcon from "../assets/sheriff-icon.png";
import SubscriberIcon from "../assets/outlaw-icon.png";
import CommonIcon from "../assets/wagon-icon.png";
import MapaFundo from '../assets/mapa.jpg';

const LibraryPage = () => {
    const [books, setBooks] = useState([]);
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [file, setFile] = useState(null);
    const { user, logout } = useContext(AuthContext);

    const fetchBooks = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/books');
            setBooks(data);
        } catch (error) {
            console.error("Erro ao buscar livros, parceiro:", error);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    const handleUpload = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('title', title);
        formData.append('author', author);
        formData.append('pdf', file);

        try {
            await axios.post('http://localhost:5000/api/books', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            fetchBooks();
            setTitle('');
            setAuthor('');
            setFile(null);
            alert('Novo livro adicionado à Biblioteca de Arthur!');
        } catch (error) {
            console.error("Erro no upload do livro:", error);
            alert('Falha ao adicionar o livro, será que os federais estão por perto?');
        }
    };
    
    const handleDelete = async (bookId) => {
        if (window.confirm("Certeza que deseja se livrar deste livro, parceiro? Não há volta depois.")) {
            try {
                await axios.delete(`http://localhost:5000/api/books/${bookId}`);
                fetchBooks();
                alert('Livro enviado para o esquecimento.');
            } catch (error) {
                console.error("Erro ao deletar livro:", error);
                alert('Os livros são mais teimosos que os cavalos do Dutch...');
            }
        }
    };

    const handleDownload = async (filename) => {
        try {
            const response = await axios.get(`http://localhost:5000/api/books/download/${filename}`, {
                responseType: 'blob',
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', filename);
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
            alert('Livro baixado! Agora pode ler à luz da fogueira.');
        } catch (error) {
            console.error("Erro no download, forasteiro:", error);
            alert("Parece que você não tem permissão para levar este livro para casa. Apenas membros do bando podem. " +
                (user?.role === 'common' ? 'Torne-se um assinante para ter acesso total!' : ''));
        }
    };

    const getUserIcon = (role) => {
        switch (role) {
            case 'admin': return AdminIcon;
            case 'subscriber': return SubscriberIcon;
            case 'common': return CommonIcon;
            default: return BookIcon;
        }
    };

    const getRoleName = (role) => {
        switch (role) {
            case 'admin': return 'Xerife';
            case 'subscriber': return 'Membro do Bando';
            case 'common': return 'Viajante Curioso';
            default: return 'Desconhecido';
        }
    }

    return (
        <div className="min-h-screen font-body text-rdr-brown-dark p-6" style={{ backgroundImage: `url(${MapaFundo})`, backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
            <header className="flex justify-between items-center bg-rdr-brown-dark text-rdr-cream p-4 rounded-lg shadow-lg mb-8 border-b-4 border-rdr-gold">
                <h1 className="font-sans text-4xl font-bold tracking-wide">A Biblioteca de Arthur Morgan</h1>
                <div className="flex items-center space-x-4">
                    {user && (
                        <>
                            <img src={getUserIcon(user.role)} alt={user.role} className="h-10 w-10 rounded-full border-2 border-rdr-gold" />
                            <span className="text-xl font-bold italic">
                                Olá, <span className="font-sans font-bold">{user?.username}</span> ({getRoleName(user?.role)})
                            </span>
                        </>
                    )}
                    <button onClick={logout} className="bg-rdr-red hover:bg-red-700 text-rdr-cream font-bold py-2 px-4 rounded transition-colors duration-200 border-2 border-rdr-brown-dark">
                        Cair Fora
                    </button>
                </div>
            </header>

            {user?.role === 'admin' && (
                <div className="bg-rdr-cream p-8 rounded-lg shadow-xl mb-8 border-4 border-rdr-gold bg-opacity-90">
                    <h2 className="font-sans text-2xl font-bold mb-4 text-rdr-brown-dark">Registrar Novo livro (Livro)</h2>
                    <form onSubmit={handleUpload} className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <input type="text" placeholder="Título do livro" value={title} onChange={(e) => setTitle(e.target.value)} 
                               className="p-3 border border-rdr-brown-light rounded-md bg-white focus:ring-rdr-gold focus:border-rdr-gold font-body col-span-1 md:col-span-2" required />
                        <input type="text" placeholder="Autor (Quem escreveu?)" value={author} onChange={(e) => setAuthor(e.target.value)} 
                               className="p-3 border border-rdr-brown-light rounded-md bg-white focus:ring-rdr-gold focus:border-rdr-gold font-body col-span-1" required />
                        <input type="file" onChange={(e) => setFile(e.target.files[0])} 
                               className="p-2 border border-rdr-brown-light rounded-md bg-white focus:ring-rdr-gold focus:border-rdr-gold font-body col-span-1" accept=".pdf" required />
                        <button type="submit" 
                                className="bg-rdr-green hover:bg-green-700 text-rdr-cream font-bold py-3 px-6 rounded-md text-lg transition-colors duration-200 font-sans tracking-wide border-2 border-rdr-brown-dark col-span-full md:col-span-1">
                            Adicionar à Coleção
                        </button>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {books.map(book => (
                    <div key={book._id} className="bg-rdr-brown-light p-6 rounded-lg shadow-lg flex flex-col justify-between border-2 border-rdr-gold text-rdr-cream bg-opacity-90">
                        <div>
                            <h3 className="font-sans text-xl font-bold mb-2">{book.title}</h3>
                            <p className="font-body text-gray-200">Por <span className="italic">{book.author}</span></p>
                        </div>
                        <div className="mt-5 flex items-center space-x-3">
                            <a href={`http://localhost:5000${book.filePath}`} target="_blank" rel="noopener noreferrer" 
                               className="bg-rdr-gold text-rdr-brown-dark py-2 px-4 rounded-md text-sm font-bold hover:bg-yellow-600 transition-colors duration-200 flex-grow text-center">
                                Abrir livro
                            </a>
                            
                            {(user?.role === 'admin' || user?.role === 'subscriber') && (
                                <button onClick={() => handleDownload(book.filename)} 
                                        className="bg-rdr-green text-rdr-cream py-2 px-4 rounded-md text-sm font-bold hover:bg-green-700 transition-colors duration-200 flex-grow text-center">
                                    Levar para o Acampamento
                                </button>
                            )}

                            {user?.role === 'common' && (
                                <button onClick={() => alert('Apenas membros do bando podem levar os livros para casa, parceiro.')} 
                                        className="bg-rdr-gray text-rdr-cream py-2 px-4 rounded-md text-sm font-bold cursor-not-allowed flex-grow text-center">
                                    Levar (Indisponível)
                                </button>
                            )}
                            
                            {user?.role === 'admin' && (
                                <button onClick={() => handleDelete(book._id)} 
                                        className="bg-rdr-red text-rdr-cream py-2 px-4 rounded-md text-sm font-bold hover:bg-red-700 transition-colors duration-200">
                                    Queimar livro
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            {books.length === 0 && (
                <p className="text-center text-xl mt-10 font-sans italic text-rdr-brown-dark">
                    Nenhum livro encontrado ainda, parceiro. Que tal adicionar alguns?
                </p>
            )}
        </div>
    );
};

export default LibraryPage;