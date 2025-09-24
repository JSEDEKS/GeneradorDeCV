
function addSkill() {
  const container = document.getElementById('skillsSection');
  const div = document.createElement('div');
  div.className = 'row mb-2';
  div.innerHTML = `
    <div class="col-md-6"><input type="text" class="form-control" placeholder="Nombre del skill" required name="skillName"/></div>
    <div class="col-md-4">
      <select class="form-select" required name="skillLevel">
        <option value="" disabled selected>Puntuación</option>
        <option value="1">1</option><option value="2">2</option>
        <option value="3">3</option><option value="4">4</option>
        <option value="5">5</option>
      </select>
    </div>`;
  container.appendChild(div);
}

function addSoftware() {
  const container = document.getElementById('softwareSection');
  const div = document.createElement('div');
  div.className = 'row mb-2';
  div.innerHTML = `
    <div class="col-md-6"><input type="text" class="form-control" placeholder="Nombre del software" required name="softwareName"/></div>
    <div class="col-md-4">
      <select class="form-select" required name="softwareLevel">
        <option value="" disabled selected>Puntuación</option>
        <option value="1">1</option><option value="2">2</option>
        <option value="3">3</option><option value="4">4</option>
        <option value="5">5</option>
      </select>
    </div>`;
  container.appendChild(div);
}

function addIdioma() {
  const container = document.getElementById('idiomasSection');
  const div = document.createElement('div');
  div.className = 'row mb-2';
  div.innerHTML = `
    <div class="col-md-6"><input type="text" class="form-control" placeholder="Nombre del idioma" required name="idiomaName"/></div>
    <div class="col-md-4">
      <select class="form-select" required name="idiomaLevel">
        <option value="" disabled selected>Puntuación</option>
        <option value="1">1</option><option value="2">2</option>
        <option value="3">3</option><option value="4">4</option>
        <option value="5">5</option>
      </select>
    </div>`;
  container.appendChild(div);
}

function addExperiencia() {
  const container = document.getElementById('experienciaSection');
  const div = document.createElement('div');
  div.className = 'row mb-2';
  div.innerHTML = `
    <div class="col-md-4"><input type="text" class="form-control" placeholder="Nombre de la empresa" required name="expEmpresa"/></div>
    <div class="col-md-3"><input type="date" class="form-control" required name="expInicio"/></div>
    <div class="col-md-3"><input type="date" class="form-control" required name="expFin"/></div>`;
  container.appendChild(div);
}

function addEducacion() {
  const container = document.getElementById('educacionSection');
  const div = document.createElement('div');
  div.className = 'row mb-2';
  div.innerHTML = `
    <div class="col-md-4"><input type="text" class="form-control" placeholder="Nombre de la institución" required name="eduInstitucion"/></div>
    <div class="col-md-3"><input type="date" class="form-control" required name="eduInicio"/></div>
    <div class="col-md-3"><input type="date" class="form-control" required name="eduFin"/></div>`;
  container.appendChild(div);
}

function addCertificacion() {
  const container = document.getElementById('certificacionesSection');
  const div = document.createElement('div');
  div.className = 'row mb-2';
  div.innerHTML = `
    <div class="col-md-4"><input type="text" class="form-control" placeholder="Nombre de la certificación" required name="certNombre"/></div>
    <div class="col-md-3"><input type="date" class="form-control" required name="certInicio"/></div>
    <div class="col-md-3"><input type="date" class="form-control" required name="certFin"/></div>`;
  container.appendChild(div);
}

//generar el CV
document.getElementById('cvForm').addEventListener('submit', function(e) {
  e.preventDefault();

  if (!this.checkValidity()) {
    this.reportValidity();
    return;
  }

  const nombre = this.nombre.value.trim();
  const titulo = this.titulo.value.trim();
  const email = this.email.value.trim();
  const telefono = this.telefono.value.trim();
  const fechaNacimiento = this.fechaNacimiento.value;
  const linkedin = this.linkedin.value.trim();
  const resumen = this.resumen.value.trim();

  const getList = (selector) =>
    Array.from(this.querySelectorAll(selector)).map((el) => el.value.trim());

  const getPairedList = (nameInput, nameSelect) => {
    const names = getList(`input[name="${nameInput}"]`);
    const levels = getList(`select[name="${nameSelect}"]`);
    return names.map((n, i) => ({ name: n, level: levels[i] }));
  };

  const skills = getPairedList("skillName", "skillLevel");
  const softwares = getPairedList("softwareName", "softwareLevel");
  const idiomas = getPairedList("idiomaName", "idiomaLevel");

  const experiencias = getList('input[name="expEmpresa"]').map((empresa, i) => ({
    empresa,
    inicio: this.querySelectorAll('input[name="expInicio"]')[i].value,
    fin: this.querySelectorAll('input[name="expFin"]')[i].value,
  }));

  const educaciones = getList('input[name="eduInstitucion"]').map((institucion, i) => ({
    institucion,
    inicio: this.querySelectorAll('input[name="eduInicio"]')[i].value,
    fin: this.querySelectorAll('input[name="eduFin"]')[i].value,
  }));

  const certificaciones = getList('input[name="certNombre"]').map((nombre, i) => ({
    nombre,
    inicio: this.querySelectorAll('input[name="certInicio"]')[i].value,
    fin: this.querySelectorAll('input[name="certFin"]')[i].value,
  }));

  const output = document.getElementById("cvOutput");
  output.innerHTML = `
    <h2>${nombre}</h2>
    <h4>${titulo}</h4>
    <p><strong>Email:</strong> ${email} | <strong>Teléfono:</strong> ${telefono}</p>
    <p><strong>Fecha de nacimiento:</strong> ${fechaNacimiento}</p>
    <p><strong>LinkedIn:</strong> <a href="${linkedin}" target="_blank">${linkedin}</a></p>
    <hr>
    <h5>Resumen Profesional</h5>
    <p>${resumen}</p>
    <hr>
    <h5>Habilidades</h5>
    <ul>${skills.map(s => `<li>${s.name} - Nivel ${s.level}</li>`).join("")}</ul>
    <hr>
    <h5>Software</h5>
    <ul>${softwares.map(s => `<li>${s.name} - Nivel ${s.level}</li>`).join("")}</ul>
    <hr>
    <h5>Idiomas</h5>
    <ul>${idiomas.map(i => `<li>${i.name} - Nivel ${i.level}</li>`).join("")}</ul>
    <hr>
    <h5>Experiencia Laboral</h5>
    <ul>${experiencias.map(e => `<li>${e.empresa} (${e.inicio} - ${e.fin})</li>`).join("")}</ul>
    <hr>
    <h5>Educación</h5>
    <ul>${educaciones.map(e => `<li>${e.institucion} (${e.inicio} - ${e.fin})</li>`).join("")}</ul>
    <hr>
    <h5>Certificaciones</h5>
    <ul>${certificaciones.map(c => `<li>${c.nombre} (${c.inicio} - ${c.fin})</li>`).join("")}</ul>
  `;

  this.reset();
  document.getElementById("skillsSection").innerHTML = '<h5 class="section-title">Habilidades <button type="button" class="btn btn-sm btn-success" onclick="addSkill()">+</button></h5>';
  document.getElementById("softwareSection").innerHTML = '<h5 class="section-title">Software <button type="button" class="btn btn-sm btn-success" onclick="addSoftware()">+</button></h5>';
  document.getElementById("idiomasSection").innerHTML = '<h5 class="section-title">Idiomas <button type="button" class="btn btn-sm btn-success" onclick="addIdioma()">+</button></h5>';
  document.getElementById("experienciaSection").innerHTML = '<h5 class="section-title">Experiencia Laboral <button type="button" class="btn btn-sm btn-success" onclick="addExperiencia()">+</button></h5>';
  document.getElementById("educacionSection").innerHTML = '<h5 class="section-title">Educación <button type="button" class="btn btn-sm btn-success" onclick="addEducacion()">+</button></h5>';
  document.getElementById("certificacionesSection").innerHTML = '<h5 class="section-title">Certificaciones <button type="button" class="btn btn-sm btn-success" onclick="addCertificacion()">+</button></h5>';
});

// Botones
window.addEventListener('scroll', () => {
  const btn = document.getElementById('btnVolverArriba');
  if (window.scrollY > 200) {
    btn.style.display = 'block';
  } else {
    btn.style.display = 'none';
  }
});

// Acción del botón
document.getElementById('btnVolverArriba').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
