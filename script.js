window.addEventListener('DOMContentLoaded', () => {
    const marqueeContent = document.getElementById('marqueeContent');
    const span = marqueeContent.querySelector('span');

    // 1. Medir o tamanho da tela e do texto
    const screenWidth = window.innerWidth;
    // getBoundingClientRect() nos dá as dimensões precisas do elemento
    const textWidth = span.getBoundingClientRect().width;

    // 2. Calcular quantas cópias são necessárias para preencher a tela + 1 de margem
    const copiesNeeded = Math.ceil(screenWidth / textWidth) + 1;

    // 3. Criar um fragmento para adicionar as cópias de uma só vez (melhor performance)
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < copiesNeeded; i++) {
        fragment.appendChild(span.cloneNode(true));
    }
      
    // 4. Limpar o conteúdo original e adicionar o bloco de frases que preenche a tela
    marqueeContent.innerHTML = '';
    marqueeContent.appendChild(fragment);

    // 5. Duplicar todo o conteúdo para garantir o loop contínuo
    marqueeContent.innerHTML += marqueeContent.innerHTML;
});