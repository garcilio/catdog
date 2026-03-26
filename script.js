const animaisList = document.getElementById('animais');

async function carregarAnimais() {
    try {
        const response = await fetch('file.json');
        const animais = await response.json();

        let htmlContent = '';

        animais.forEach(animal => {
            const isCao = animal.especie.toLowerCase() === 'cão';
            const badgeClass = isCao ? 'bg-info text-dark' : 'bg-warning text-dark';
            htmlContent += `
            <li class="col-12 mb-3">
                <div class="d-flex border border-light-subtle align-items-center justify-content-between p-3 bg-white border rounded shadow-sm">
                    
                    <div class="d-flex align-items-center gap-3">
                        <img src="${animal.imagem}" alt="${animal.nome}" 
                             class="rounded-circle border" 
                             style="width: 65px; height: 65px; object-fit: cover;">
                      
                        <div>
                            <h5 class="mb-2 fw-bold text-dark">${animal.nome}</h5>
                            <div class="mb-2">
                                <span class="badge rounded-pill ${badgeClass}">
                                    ${animal.especie}
                                </span>
                            </div>
                            <p class="mb-0 small text-muted">
                                <strong class="text-secondary">Gostos:</strong> ${animal.gostos}
                            </p>
                        </div>
                    </div>

                    <div class="text-end d-flex flex-column align-items-end">
                        <i class="fa-solid fa-calendar-day mb-1" style="color: #6c757d;"></i>
                        <span class="d-block text-uppercase text-muted fw-normal" style="font-size: 0.6rem; letter-spacing: 0.5px;">
                            Nascido em
                        </span>
                        <p class="mb-0 fw-bold text-dark" style="font-size: 0.9rem;">
                            ${animal.dataNascimento}
                        </p>
                    </div>

                </div>
            </li>
            `;
        });

        animaisList.innerHTML = htmlContent;

    } catch (error) {
        console.error("Erro ao carregar o ficheiro JSON:", error);
        animaisList.innerHTML = `<div class="alert alert-danger">Erro ao carregar os dados dos animais.</div>`;
    }
}

carregarAnimais();