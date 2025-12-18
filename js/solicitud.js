function onlyNumbers(input) {
  input.addEventListener("input", function () {
    input.value = input.value.replace(/[^0-9]/g, "");
  });
}

function onlyLetters(input) {
  input.addEventListener("input", function () {
    input.value = input.value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ ]/g, "");
  });
}

function toUpper(input) {
  input.addEventListener("input", function () {
    input.value = input.value.toUpperCase();
  });
}

function cleanSpaces(input) {
  input.addEventListener("input", function () {
    input.value = input.value.replace(/\s+/g, " ");
  });
}

function validateCURP(curp) {
  var re = /^[A-Z]{4}\d{6}[HM][A-Z]{5}\d{2}$/;
  return re.test(curp);
}

document.addEventListener("DOMContentLoaded", function () {
  var textIds = [
    "nombre",
    "domicilio",
    "ciudad",
    "estado",
    "empleo_nombre",
    "empleo_calle",
    "empleo_estado",
    "empleo_municipio",
    "ref_nombre_1",
    "ref_par_1",
    "ref_nombre_2",
    "ref_par_2",
    "aval_nombre",
    "aval_dir",
    "aval_par",
    "pagare_nombre",
    "pagare_lugar",
    "deudor_nombre",
    "deudor_direccion",
    "deudor_poblacion",
    "autoriza_nombre",
    "autoriza_municipio"
  ];

  textIds.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
      onlyLetters(el);
      cleanSpaces(el);
    }
  });

  var numberIds = [
    "tel",
    "cp",
    "clabe",
    "empleo_cp",
    "ref_num_1",
    "ref_num_2",
    "aval_num",
    "deudor_tel",
    "autoriza_importe",
    "autoriza_plazo",
    "monto_aprobado",
    "plazo_credito"
  ];

  numberIds.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
      onlyNumbers(el);
    }
  });

  var tel = document.getElementById("tel");
  if (tel) tel.maxLength = 10;

  var cp = document.getElementById("cp");
  if (cp) cp.maxLength = 5;

  var clabe = document.getElementById("clabe");
  if (clabe) clabe.maxLength = 18;

  var curp = document.getElementById("curp");
  if (curp) {
    toUpper(curp);
    curp.addEventListener("blur", function () {
      var value = curp.value.trim();
      if (value && !validateCURP(value)) {
        alert("La CURP no es válida. Verifica el formato.");
        curp.focus();
      }
    });
  }

  var form = document.getElementById("formSolicitud");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var inputs = document.querySelectorAll("input, select, textarea");
    var data = {};
    inputs.forEach(function (field) {
      if (field.id) data[field.id] = field.value.trim();
    });

    var requiredIds = [
      "nombre",
      "curp",
      "domicilio",
      "cp",
      "ciudad",
      "estado",
      "tel",
      "monto_aprobado",
      "cliente_recibe",
      "cliente_paga",
      "plazo_credito",
      "total_monto"
    ];

    var names = {
      nombre: "Nombre",
      curp: "CURP",
      domicilio: "Domicilio",
      cp: "C.P.",
      ciudad: "Ciudad",
      estado: "Estado",
      tel: "Teléfono",
      monto_aprobado: "Monto aprobado",
      cliente_recibe: "Cliente recibe",
      cliente_paga: "Cliente paga",
      plazo_credito: "Plazo del crédito",
      total_monto: "Total monto a pagar"
    };

    for (var i = 0; i < requiredIds.length; i++) {
      var id = requiredIds[i];
      if (!data[id] || data[id] === "") {
        alert("El campo \"" + names[id] + "\" es obligatorio.");
        var el = document.getElementById(id);
        if (el) el.focus();
        return;
      }
    }

    if (data.tel && data.tel.length !== 10) {
      alert("El teléfono debe tener 10 dígitos.");
      var telEl = document.getElementById("tel");
      if (telEl) telEl.focus();
      return;
    }

    if (data.cp && data.cp.length !== 5) {
      alert("El C.P. debe tener 5 dígitos.");
      var cpEl = document.getElementById("cp");
      if (cpEl) cpEl.focus();
      return;
    }

    if (data.clabe && data.clabe.length !== 18) {
      alert("La CLABE debe tener 18 dígitos.");
      var clabeEl = document.getElementById("clabe");
      if (clabeEl) clabeEl.focus();
      return;
    }

    if (!validateCURP(data.curp)) {
      alert("La CURP ingresada no es válida.");
      if (curp) curp.focus();
      return;
    }

    localStorage.setItem("solicitud_nomicredit", JSON.stringify(data));
    alert("Solicitud capturada correctamente. Lista para guardar en la base de datos.");
    console.log("Datos de la solicitud:", data);
  });
});
