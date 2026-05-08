const listaFrases = [
    "Tirando foto no campinho",
    "Sessão de fotos na casa do amigo da mamãe",
    "Indo dar uma voltinha com a mamãe",
    "Curtindo uma piscininha",
    "Selfie juntas",
    "Indo dar mais uma voltinha com a mamis",
    "Mais sessão de fotos",
    "Indo curtir uma festinha em família",
    "Mamis e o vô fofinho",
    "Eu e mamis gêmeas"
]

const listaImagens = [
    "fotos/f1.jpeg",
    "fotos/f2.jpeg",
    "fotos/f3.jpeg",
    "fotos/f4.jpeg",
    "fotos/f5.jpeg",
    "fotos/f6.jpeg",
    "fotos/f7.jpeg",
    "fotos/f8.jpeg",
    "fotos/f9.jpeg",
    "fotos/f10.jpeg",
]

const frase = document.getElementById('frase')
const imagem = document.getElementById('imagem')
let indiceAtual = 0
let ultimoIndice = listaFrases.length - 1

frase.textContent = listaFrases[0]
imagem.src = listaImagens[0]

function proximaFoto() {
    if (indiceAtual < ultimoIndice) {
        indiceAtual++
    } else if (indiceAtual == ultimoIndice) {
        indiceAtual = 0
    }
    atualizarConteudo()
}

function voltarFoto() {
    if (indiceAtual > 0) {
        indiceAtual--
    } else if (indiceAtual == 0) {
        indiceAtual = ultimoIndice
    }
    atualizarConteudo()
}

function irParaFoto(index) {
    indiceAtual = index
    atualizarConteudo()
}

function atualizarConteudo() {
    frase.textContent = listaFrases[indiceAtual]
    imagem.src = listaImagens[indiceAtual]
    atualizarIndicador()
}

function criarIndicador() {
    const indicador = document.getElementById('progressIndicator')
    if (indicador) {
        indicador.innerHTML = ''
        listaFrases.forEach((_, i) => {
            const dot = document.createElement('div')
            dot.classList.add('dot')
            if (i === indiceAtual) dot.classList.add('active')
            dot.onclick = () => irParaFoto(i)
            indicador.appendChild(dot)
        })
    }
}

function atualizarIndicador() {
    const dots = document.querySelectorAll('.dot')
    dots.forEach((dot, i) => {
        if (i === indiceAtual) {
            dot.classList.add('active')
        } else {
            dot.classList.remove('active')
        }
    })
}

function abrirCarta() {
    const modal = document.getElementById('modalCarta')
    modal.style.display = 'block'
    document.body.style.overflow = 'hidden'
}

function fecharCarta() {
    const modal = document.getElementById('modalCarta')
    modal.style.display = 'none'
    document.body.style.overflow = 'auto'
}

window.onclick = function(event) {
    const modal = document.getElementById('modalCarta')
    if (event.target == modal) {
        fecharCarta()
    }
}

criarIndicador()