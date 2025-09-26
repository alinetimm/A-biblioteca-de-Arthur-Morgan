import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import FundoVideo from '../assets/fundo.mp4';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await login(username, password);
        if (success) {
            navigate('/');
        } else {
            alert('Falha no login. Verifique suas credenciais, forasteiro.');
        }
    };

    return (
        <div className="relative flex items-center justify-center min-h-screen overflow-hidden">
            
            <video 
                className="absolute top-0 left-0 w-full h-full object-cover z-0 pointer-events-none" 
                autoPlay 
                loop 
                muted 
                playsInline
            >
                <source src={FundoVideo} type="video/mp4" />
                Seu navegador não suporta vídeos em HTML5.
            </video>

            <div className="relative z-10 bg-rdr-cream bg-opacity-40 p-10 rounded-lg shadow-xl border-4 border-rdr-gold max-w-md w-full text-rdr-brown-dark">
                <h1 className="font-sans text-4xl font-bold mb-6 text-center text-rdr-brown-dark mt-4">
                    A Biblioteca de Arthur Morgan
                </h1>
                <p className="text-center mb-6 text-lg font-body italic">"Tenha um pouco de fé."</p>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block mb-2 text-sm font-bold text-rdr-brown-dark font-body">Diário (Usuário)</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-4 py-2 border border-rdr-brown-light rounded-md bg-rdr-cream focus:ring-rdr-gold focus:border-rdr-gold font-body"
                            placeholder="Arthur, John ou Hosea..."
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block mb-2 text-sm font-bold text-rdr-brown-dark font-body">Códice (Senha)</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 border border-rdr-brown-light rounded-md bg-rdr-cream focus:ring-rdr-gold focus:border-rdr-gold font-body"
                            placeholder="A senha do bando..."
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-rdr-gold hover:bg-yellow-600 text-rdr-brown-dark font-bold py-3 px-4 rounded-md text-lg transition-colors duration-200 font-sans tracking-wide border-2 border-rdr-brown-dark"
                    >
                        Entrar no Acampamento
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;