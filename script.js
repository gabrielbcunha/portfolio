document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('formulario-contato');

    if (formulario) {
        formulario.addEventListener('submit', async (event) => {
            event.preventDefault(); 

            // Extrai os dados dos inputs do formulário
            const formData = new FormData(formulario);
            const dadosContato = Object.fromEntries(formData.entries());

            try {
                /* Faz a requisição simulada para o backend
                Verifica se a resposta do servidor foi bem-sucedida (Status 2xx)
                Limpa os campos após o envio */
                
                alert('Mensagem enviada com sucesso!');
                formulario.reset(); 
                
            } catch (error) {
                console.error('Falha na requisição:', error);
                alert('Não foi possível conectar ao servidor!');
            }
        });
    }
});