document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('formulario-contato');

    if (formulario) {
        formulario.addEventListener('submit', (event) => {
            // Impede o comportamento padrão de recarregar a página
            event.preventDefault(); 

            // Captura os valores dos campos
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();

            //Validação de campos vazios
            if (nome === '' || email === '' || mensagem === '') {
                alert('Por favor, preencha todos os campos obrigatórios (Nome, E-mail e Mensagem).');
                return; // Para a execução da função aqui, impedindo o envio
            }

            //Validação do formato de e-mail
            const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!regexEmail.test(email)) {
                alert('Por favor, insira um e-mail válido (exemplo: usuario@dominio.com).');
                return;
            }

            // 3. Simulação do envio 
            alert('Mensagem enviada com sucesso!');
            formulario.reset(); // Limpa os campos do formulário
        });
    }
});