/* ATCV - Taekwondo Costa Verde
   JavaScript próprio do sítio (o Bootstrap trata do menu recolhível e do acordeão).

   Funcionalidades:
   1. Alternador de alto contraste (botão no menu, em todas as páginas)
   2. Filtro de notícias por ano (noticias.html)
   3. Validação acessível dos formulários (contactos.html e inscreve-te.html)

   Carregado com "defer" no fim de cada página, depois do Bootstrap. */
'use strict';


/* ========== 1. Alto contraste ========== */

const CHAVE_CONTRASTE = 'atcv-contraste';

/* Lê a escolha guardada. Se não houver, respeita a preferência do sistema operativo. */
function lerContrasteGuardado() {
    try {
        const valor = localStorage.getItem(CHAVE_CONTRASTE);
        if (valor === 'alto' || valor === 'normal') {
            return valor;
        }
    } catch (erro) {
        /* Armazenamento indisponível (por exemplo, modo privado): segue sem guardar. */
    }
    if (window.matchMedia && window.matchMedia('(prefers-contrast: more)').matches) {
        return 'alto';
    }
    return 'normal';
}

/* Liga ou desliga o tema. O CSS reage ao atributo data-contraste no <html>;
   data-bs-theme="dark" faz o Bootstrap ajustar os seus próprios componentes. */
function aplicarContraste(modo) {
    const raiz = document.documentElement;
    if (modo === 'alto') {
        raiz.setAttribute('data-contraste', 'alto');
        raiz.setAttribute('data-bs-theme', 'dark');
    } else {
        raiz.removeAttribute('data-contraste');
        raiz.removeAttribute('data-bs-theme');
    }
    document.querySelectorAll('[data-alternar-contraste]').forEach(function (botao) {
        botao.setAttribute('aria-pressed', String(modo === 'alto'));
    });
}

function iniciarContraste() {
    let modo = lerContrasteGuardado();
    aplicarContraste(modo);

    document.querySelectorAll('[data-alternar-contraste]').forEach(function (botao) {
        botao.addEventListener('click', function () {
            modo = (modo === 'alto') ? 'normal' : 'alto';
            aplicarContraste(modo);
            try {
                localStorage.setItem(CHAVE_CONTRASTE, modo);
            } catch (erro) {
                /* Sem armazenamento, a escolha vale apenas nesta página. */
            }
        });
    });
}


/* ========== 2. Filtro de notícias por ano ========== */

function iniciarFiltroNoticias() {
    const lista = document.querySelector('[data-lista-noticias]');
    const botoes = document.querySelectorAll('[data-filtro]');
    const estado = document.getElementById('filtro-estado');

    if (!lista || botoes.length === 0) {
        return; /* Esta página não tem filtro. */
    }

    const itens = Array.from(lista.children);

    function filtrar(ano) {
        let visiveis = 0;

        itens.forEach(function (item) {
            /* O ano vem do atributo datetime da própria notícia (<time datetime="2025-12-01">). */
            const data = item.querySelector('time');
            const anoDoItem = data ? data.getAttribute('datetime').slice(0, 4) : '';
            const mostrar = (ano === 'todas') || (anoDoItem === ano);
            item.hidden = !mostrar;
            if (mostrar) {
                visiveis++;
            }
        });

        botoes.forEach(function (botao) {
            const ativo = (botao.dataset.filtro === ano);
            botao.classList.toggle('active', ativo);
            botao.setAttribute('aria-pressed', String(ativo));
        });

        /* Esta frase está numa região role="status": o leitor de ecrã anuncia-a. */
        if (estado) {
            estado.textContent = 'A mostrar ' + visiveis + ' de ' + itens.length + ' notícias.';
        }
    }

    botoes.forEach(function (botao) {
        botao.addEventListener('click', function () {
            filtrar(botao.dataset.filtro);
        });
    });
}


/* ========== 3. Validação acessível dos formulários ========== */

/* Junta ou retira um id da lista de aria-describedby sem apagar os que já lá estão. */
function adicionarDescricao(campo, id) {
    const atuais = (campo.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    if (atuais.indexOf(id) === -1) {
        atuais.push(id);
    }
    campo.setAttribute('aria-describedby', atuais.join(' '));
}

function removerDescricao(campo, id) {
    const restantes = (campo.getAttribute('aria-describedby') || '')
        .split(' ')
        .filter(function (parte) { return parte && parte !== id; });
    if (restantes.length > 0) {
        campo.setAttribute('aria-describedby', restantes.join(' '));
    } else {
        campo.removeAttribute('aria-describedby');
    }
}

/* Os botões de rádio com o mesmo name formam um grupo e são validados em conjunto. */
function gruposDoCampo(campo) {
    if (campo.type === 'radio') {
        return Array.from(campo.form.querySelectorAll('input[type="radio"]'))
            .filter(function (radio) { return radio.name === campo.name; });
    }
    return [campo];
}

/* Nome legível do campo, para as mensagens: texto da <label> (ou da <legend>, nos rádios). */
function nomeDoCampo(campo) {
    let texto = '';
    if (campo.type === 'radio') {
        const legenda = campo.closest('fieldset') && campo.closest('fieldset').querySelector('legend');
        texto = legenda ? legenda.textContent : campo.name;
    } else {
        const rotulo = campo.id ? document.querySelector('label[for="' + campo.id + '"]') : null;
        texto = rotulo ? rotulo.textContent : campo.name;
    }
    return texto.replace(/\s*\*\s*$/, '').trim();
}

/* Devolve o texto do erro em português, ou '' se o campo estiver correto. */
function mensagemDeErro(campo) {
    const estado = campo.validity;
    const nome = nomeDoCampo(campo);
    const campoDeTexto = campo.tagName === 'TEXTAREA' || ['text', 'email', 'tel'].indexOf(campo.type) !== -1;
    /* O browser aceita um campo só com espaços; aqui conta como vazio. */
    const soEspacos = campo.required && campoDeTexto && campo.value.trim() === '';
    /* O browser só assinala "muito curto" quando é o utilizador a escrever; assim fica sempre. */
    const muitoCurto = campoDeTexto && campo.minLength > 0 && campo.value.length > 0 && campo.value.length < campo.minLength;

    if (estado.valid && !soEspacos && !muitoCurto) {
        return '';
    }
    if (estado.valueMissing || soEspacos) {
        if (campo.type === 'radio' || campo.tagName === 'SELECT') {
            return 'Escolhe uma opção em "' + nome + '".';
        }
        if (campo.type === 'checkbox') {
            return 'Tens de aceitar esta condição para continuar.';
        }
        return 'Preenche o campo "' + nome + '".';
    }
    if (estado.typeMismatch) {
        return campo.type === 'email'
            ? 'Escreve um email válido, por exemplo nome@exemplo.pt.'
            : 'O valor escrito em "' + nome + '" não é válido.';
    }
    if (estado.tooShort || muitoCurto) {
        return '"' + nome + '" precisa de pelo menos ' + campo.minLength +
            ' caracteres (escreveste ' + campo.value.length + ').';
    }
    if (estado.patternMismatch) {
        return campo.title || 'O formato de "' + nome + '" não é válido.';
    }
    if (estado.rangeUnderflow || estado.rangeOverflow) {
        return '"' + nome + '" tem de estar entre ' + campo.min + ' e ' + campo.max + '.';
    }
    if (estado.badInput) {
        return 'Escreve apenas números em "' + nome + '".';
    }
    return campo.validationMessage;
}

/* Mostra a mensagem junto do campo e liga-a com aria-describedby + aria-invalid. */
function mostrarErro(campo, texto) {
    const id = 'erro-' + campo.name;
    let erro = document.getElementById(id);

    if (!erro) {
        erro = document.createElement('p');
        erro.id = id;
        erro.className = 'erro-campo';
        if (campo.type === 'radio') {
            campo.closest('fieldset').appendChild(erro);
        } else {
            (campo.closest('.form-check') || campo).insertAdjacentElement('afterend', erro);
        }
    }
    erro.textContent = texto;

    gruposDoCampo(campo).forEach(function (membro) {
        membro.setAttribute('aria-invalid', 'true');
        membro.classList.add('campo-invalido');
        adicionarDescricao(membro, id);
    });
    if (campo.type === 'radio') {
        campo.closest('fieldset').classList.add('campo-invalido');
    }
}

function limparErro(campo) {
    const id = 'erro-' + campo.name;
    const erro = document.getElementById(id);
    if (erro) {
        erro.remove();
    }
    gruposDoCampo(campo).forEach(function (membro) {
        membro.removeAttribute('aria-invalid');
        membro.classList.remove('campo-invalido');
        removerDescricao(membro, id);
    });
    if (campo.type === 'radio') {
        campo.closest('fieldset').classList.remove('campo-invalido');
    }
}

/* Valida um campo e mostra ou limpa o erro. Devolve o texto do erro ('' se estiver bem). */
function validarCampo(campo) {
    const texto = mensagemDeErro(campo);
    if (texto) {
        mostrarErro(campo, texto);
    } else {
        limparErro(campo);
    }
    return texto;
}

/* Campos que contam para a validação (ignora botões, fieldsets, etc.). */
function camposValidaveis(form) {
    const vistos = [];
    return Array.from(form.elements).filter(function (campo) {
        if (!campo.willValidate || !campo.name) {
            return false;
        }
        if (campo.type === 'radio') {
            if (vistos.indexOf(campo.name) !== -1) {
                return false; /* só o primeiro rádio de cada grupo */
            }
            vistos.push(campo.name);
        }
        return true;
    });
}

/* Reconstrói a lista de erros no topo do formulário, com ligações para cada campo. */
function atualizarResumo(form, focar) {
    const resumo = form.querySelector('.resumo-erros');
    const invalidos = camposValidaveis(form).filter(function (campo) {
        return campo.getAttribute('aria-invalid') === 'true';
    });

    resumo.textContent = '';
    if (invalidos.length === 0) {
        resumo.hidden = true;
        return;
    }

    const titulo = document.createElement('p');
    titulo.className = 'resumo-titulo';
    titulo.textContent = (invalidos.length === 1)
        ? 'Há 1 erro no formulário. Corrige-o para enviar:'
        : 'Há ' + invalidos.length + ' erros no formulário. Corrige-os para enviar:';

    const lista = document.createElement('ul');
    invalidos.forEach(function (campo) {
        const item = document.createElement('li');
        const ligacao = document.createElement('a');
        ligacao.href = '#' + campo.id;
        ligacao.textContent = document.getElementById('erro-' + campo.name).textContent;
        ligacao.addEventListener('click', function (evento) {
            evento.preventDefault();
            campo.focus();
        });
        item.appendChild(ligacao);
        lista.appendChild(item);
    });

    resumo.appendChild(titulo);
    resumo.appendChild(lista);
    resumo.hidden = false;
    if (focar) {
        resumo.focus(); /* O leitor de ecrã lê o resumo e o utilizador vê logo o que corrigir. */
    }
}

function prepararFormulario(form) {
    /* Desliga os balões do browser (a validação passa a ser feita por este código).
       As regras continuam no HTML (required, type, pattern...), por isso, sem JavaScript,
       o formulário continua a validar de forma nativa. */
    form.setAttribute('novalidate', '');

    const sucesso = document.createElement('div');
    sucesso.className = 'mensagem-sucesso';
    sucesso.setAttribute('role', 'status');

    const resumo = document.createElement('div');
    resumo.className = 'resumo-erros';
    resumo.tabIndex = -1;
    resumo.hidden = true;

    form.insertBefore(resumo, form.firstChild);
    form.insertBefore(sucesso, form.firstChild);

    form.addEventListener('submit', function (evento) {
        evento.preventDefault();
        sucesso.textContent = '';

        let temErros = false;
        camposValidaveis(form).forEach(function (campo) {
            if (validarCampo(campo)) {
                temErros = true;
            }
        });

        if (temErros) {
            atualizarResumo(form, true);
            return;
        }

        atualizarResumo(form, false);
        form.reset();
        /* Não há servidor: a mensagem não segue para lado nenhum. Dizemo-lo com clareza. */
        sucesso.textContent = 'Formulário validado com sucesso. Este sítio é uma demonstração, por isso a mensagem não foi enviada.';
        if (sucesso.scrollIntoView) {
            sucesso.scrollIntoView({ block: 'center' });
        }
    });

    /* Ao sair de um campo de texto, valida-o (só se tiver conteúdo ou já estiver com erro,
       para não mostrar erros só por passar com o Tab). */
    form.addEventListener('focusout', function (evento) {
        const campo = evento.target;
        if (!campo.willValidate || !campo.name || campo.type === 'radio' || campo.type === 'checkbox') {
            return;
        }
        if (campo.value.trim() === '' && campo.getAttribute('aria-invalid') !== 'true') {
            return;
        }
        validarCampo(campo);
        atualizarResumo(form, false);
    });

    /* Enquanto escreve ou escolhe, atualiza o erro que já estava a ser mostrado,
       e valida logo as caixas e os rádios. */
    function aoAlterar(evento) {
        const campo = evento.target;
        if (!campo.willValidate || !campo.name) {
            return;
        }
        const imediato = (campo.type === 'radio' || campo.type === 'checkbox' || campo.tagName === 'SELECT');
        if (imediato || campo.getAttribute('aria-invalid') === 'true') {
            validarCampo(campo);
            atualizarResumo(form, false);
        }
    }
    form.addEventListener('input', aoAlterar);
    form.addEventListener('change', aoAlterar);
}

function iniciarValidacao() {
    document.querySelectorAll('form[data-validar]').forEach(prepararFormulario);
}


/* ========== Arranque ========== */

iniciarContraste();
iniciarFiltroNoticias();
iniciarValidacao();
