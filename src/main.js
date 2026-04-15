import "./style.css";

document.querySelector("#app").innerHTML = /* html */ `
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
  <div class="container">
    <a class="navbar-brand" href="#">Heitor Cunha</a>

    <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="menu">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="#home">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="#projetos">Projetos</a></li>
        <li class="nav-item"><a class="nav-link" href="#sobre">Sobre</a></li>
        <li class="nav-item"><a class="nav-link" href="#contato">Contato</a></li>
      </ul>
    </div>
  </div>
</nav>

<section id="home" class="d-flex align-items-center justify-content-center text-center text-white"
style="height: 400px; background: url('https://images.unsplash.com/photo-1498050108023-c5249f4df085') center/cover;">
  <div>
    <h1 class="display-4 fw-bold">Bem-vindo ao meu portfólio</h1>
    <p>Projetos reais</p>    
  </div>
</section>

<section id="projetos" class="container my-5">
  <h2 class="text-center mb-4">Meus Projetos</h2>

  <div class="row g-4">

    <div class="col-md-4">
      <div class="card h-100 shadow">
        <img src="https://via.placeholder.com/300x200" class="card-img-top">
        <div class="card-body">
          <h5 class="card-title">Projeto 1</h5>
          <p class="card-text">Texto sobre o projeto 1</p>
        </div>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card h-100 shadow">
        <img src="https://via.placeholder.com/300x200" class="card-img-top">
        <div class="card-body">
          <h5 class="card-title">Projeto 2</h5>
          <p class="card-text">Texto sobre o projeto 2</p>
        </div>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card h-100 shadow">
        <img src="https://via.placeholder.com/300x200" class="card-img-top">
        <div class="card-body">
          <h5 class="card-title">Projeto 3</h5>
          <p class="card-text">Texto sobre o projeto 3</p>
        </div>
      </div>
    </div>

  </div>
</section>

<section id="sobre" class="bg-light py-5">
  <div class="container text-center">
    <h2>Sobre mim</h2>
    <p>Sou estudante de Ciência da Computação e estou evoluindo minhas habilidades em desenvolvimento web e programação.</p>
  </div>
</section>

<footer id="contato" class="bg-dark text-white text-center py-4">
  <div class="container">
    <p>&copy; 2026 Heitor Cunha</p>
    <p>Email: heitor@email.com</p>
    <div>
      <a href="#" class="text-white mx-2">LinkedIn</a> |
      <a href="#" class="text-white mx-2">GitHub</a>
    </div>
  </div>
</footer>
`;
