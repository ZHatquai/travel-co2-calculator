(function () {
  "use strict";

  var F = window.EMISSION_FACTORS;
  var trips = []; // lives only in this tab; nothing is stored anywhere
  var editingIndex = -1;
  var nextId = 1;

  // ---------- calculation ----------
  function modeById(id) {
    for (var i = 0; i < F.modes.length; i++) {
      if (F.modes[i].id === id) return F.modes[i];
    }
    return null;
  }

  function tripKm(trip) {
    // distance is the one-way km as typed; a return trip counts it twice
    return trip.distance * (trip.isReturn ? 2 : 1);
  }

  function tripKg(trip) {
    return tripKm(trip) * modeById(trip.mode).factor;
  }

  // Flights only: the same trip with the comparison mode (train), and the saving.
  function comparison(trip) {
    if (!modeById(trip.mode).flight) return null;
    var alt = modeById(F.comparisonModeId);
    var altKg = tripKm(trip) * alt.factor;
    return { kg: altKg, saving: tripKg(trip) - altKg };
  }

  function totalKg() {
    var sum = 0;
    for (var i = 0; i < trips.length; i++) sum += tripKg(trips[i]);
    return sum;
  }

  function fmt2(n) {
    return (Math.round((n + Number.EPSILON) * 100) / 100).toFixed(2);
  }

  function sourceLine() {
    return "Emission factors: " + F.source + ", " + F.year;
  }

  // ---------- validation ----------
  function validate(values) {
    var errors = {};
    if (!values.date) errors.date = "Enter the date.";
    if (!values.from.trim()) errors.from = "Enter where the trip starts.";
    if (!values.to.trim()) errors.to = "Enter where the trip ends.";
    if (!modeById(values.mode)) errors.mode = "Choose a mode.";
    var d = Number(values.distance);
    if (values.distance === "" || !isFinite(d)) errors.distance = "Enter the distance in km.";
    else if (d <= 0) errors.distance = "The distance must be more than 0 km.";
    return errors;
  }

  function toTrip(values, id) {
    return {
      id: id,
      date: values.date,
      from: values.from.trim(),
      to: values.to.trim(),
      mode: values.mode,
      distance: Number(values.distance),
      isReturn: !!values.isReturn,
    };
  }

  // ---------- helpers ----------
  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (k === "className") node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      }
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function modeSelect(selected, id) {
    var select = el("select", id ? { id: id } : null);
    var placeholder = el("option", { value: "" }, "Choose a mode");
    select.appendChild(placeholder);
    F.modes.forEach(function (m) {
      var opt = el("option", { value: m.id }, m.label);
      if (m.id === selected) opt.selected = true;
      select.appendChild(opt);
    });
    return select;
  }

  // ---------- add form ----------
  var form = document.getElementById("trip-form");
  var formMode = document.getElementById("f-mode");
  formMode.replaceWith(modeSelect("", "f-mode"));
  formMode = document.getElementById("f-mode");
  formMode.name = "mode";

  function formValues() {
    return {
      date: document.getElementById("f-date").value,
      from: document.getElementById("f-from").value,
      to: document.getElementById("f-to").value,
      mode: document.getElementById("f-mode").value,
      distance: document.getElementById("f-distance").value,
      isReturn: document.getElementById("f-return").checked,
    };
  }

  function showFormErrors(errors) {
    ["date", "from", "to", "mode", "distance"].forEach(function (f) {
      var msg = errors[f] || "";
      document.getElementById("e-" + f).textContent = msg;
      var input = document.getElementById("f-" + f);
      if (msg) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var values = formValues();
    var errors = validate(values);
    showFormErrors(errors);
    if (Object.keys(errors).length) return;
    trips.push(toTrip(values, nextId++));
    // keep the date for the next trip, clear the rest
    document.getElementById("f-from").value = "";
    document.getElementById("f-to").value = "";
    document.getElementById("f-mode").value = "";
    document.getElementById("f-distance").value = "";
    document.getElementById("f-return").checked = false;
    document.getElementById("f-from").focus();
    render();
  });

  // ---------- list ----------
  var rows = document.getElementById("trip-rows");

  function viewRow(trip, index) {
    var tr = el("tr");
    tr.appendChild(el("td", { "data-label": "Date" }, trip.date));
    tr.appendChild(el("td", { "data-label": "From → To" }, trip.from + " → " + trip.to));
    var modeCell = el("td", { "data-label": "Mode" }, modeById(trip.mode).label);
    var cmp = comparison(trip);
    if (cmp) {
      var line = el("div", { className: "compare" });
      line.appendChild(document.createTextNode("By train: "));
      line.appendChild(el("strong", null, fmt2(cmp.kg) + " kg CO2e"));
      line.appendChild(document.createTextNode(", saves " + fmt2(cmp.saving) + " kg"));
      modeCell.appendChild(line);
    }
    tr.appendChild(modeCell);
    var kmCell = el("td", { "data-label": "km", className: "num" }, String(trip.distance));
    if (trip.isReturn) {
      kmCell.appendChild(el("br"));
      kmCell.appendChild(el("span", { className: "tag" }, "Return"));
    }
    tr.appendChild(kmCell);
    tr.appendChild(el("td", { "data-label": "kg CO2e", className: "num kg" }, fmt2(tripKg(trip))));
    var actions = el("td", { className: "actions" });
    var edit = el("button", { type: "button", className: "btn btn-small" }, "Edit");
    edit.addEventListener("click", function () {
      editingIndex = index;
      render();
    });
    var remove = el("button", { type: "button", className: "btn btn-small btn-ghost" }, "Remove");
    remove.addEventListener("click", function () {
      trips.splice(index, 1);
      if (editingIndex === index) editingIndex = -1;
      else if (editingIndex > index) editingIndex--;
      render();
    });
    actions.appendChild(edit);
    actions.appendChild(remove);
    tr.appendChild(actions);
    return tr;
  }

  function editRow(trip, index) {
    var tr = el("tr", { className: "editing" });
    var inputs = {
      date: el("input", { type: "date", "aria-label": "Date" }),
      from: el("input", { type: "text", "aria-label": "From" }),
      to: el("input", { type: "text", "aria-label": "To" }),
      mode: modeSelect(trip.mode),
      distance: el("input", { type: "number", min: "0", step: "any", "aria-label": "Distance in km" }),
      isReturn: el("input", { type: "checkbox" }),
    };
    inputs.isReturn.checked = !!trip.isReturn;
    var returnLabel = el("label", { className: "check" });
    returnLabel.appendChild(inputs.isReturn);
    returnLabel.appendChild(el("span", null, "Return trip"));
    inputs.mode.setAttribute("aria-label", "Mode");
    inputs.date.value = trip.date;
    inputs.from.value = trip.from;
    inputs.to.value = trip.to;
    inputs.distance.value = String(trip.distance);

    var errs = {};
    function cell(label, nodes, cls) {
      var td = el("td", { "data-label": label });
      if (cls) td.className = cls;
      nodes.forEach(function (n) { td.appendChild(n); });
      return td;
    }
    ["date", "from", "to", "mode", "distance"].forEach(function (f) {
      errs[f] = el("span", { className: "error" });
    });

    tr.appendChild(cell("Date", [inputs.date, errs.date]));
    tr.appendChild(cell("From → To", [inputs.from, errs.from, inputs.to, errs.to], "fromto"));
    tr.appendChild(cell("Mode", [inputs.mode, errs.mode]));
    tr.appendChild(cell("km", [inputs.distance, errs.distance, returnLabel], "num"));
    tr.appendChild(el("td", { "data-label": "kg CO2e", className: "num kg" }, fmt2(tripKg(trip))));

    var actions = el("td", { className: "actions" });
    var save = el("button", { type: "button", className: "btn btn-small btn-primary" }, "Save");
    save.addEventListener("click", function () {
      var values = {
        date: inputs.date.value,
        from: inputs.from.value,
        to: inputs.to.value,
        mode: inputs.mode.value,
        distance: inputs.distance.value,
        isReturn: inputs.isReturn.checked,
      };
      var errors = validate(values);
      Object.keys(errs).forEach(function (f) {
        errs[f].textContent = errors[f] || "";
        if (errors[f]) inputs[f].setAttribute("aria-invalid", "true");
        else inputs[f].removeAttribute("aria-invalid");
      });
      if (Object.keys(errors).length) return;
      trips[index] = toTrip(values, trip.id);
      editingIndex = -1;
      render();
    });
    var cancel = el("button", { type: "button", className: "btn btn-small btn-ghost" }, "Cancel");
    cancel.addEventListener("click", function () {
      editingIndex = -1;
      render();
    });
    actions.appendChild(save);
    actions.appendChild(cancel);
    tr.appendChild(actions);
    return tr;
  }

  function render() {
    rows.textContent = "";
    trips.forEach(function (trip, i) {
      rows.appendChild(i === editingIndex ? editRow(trip, i) : viewRow(trip, i));
    });
    var hasTrips = trips.length > 0;
    document.getElementById("trips").hidden = !hasTrips;
    document.getElementById("empty").hidden = hasTrips;
    document.getElementById("total").textContent = fmt2(totalKg());
    document.getElementById("download").disabled = !hasTrips;
  }

  // ---------- CSV ----------
  function q(text) {
    return '"' + String(text).replace(/"/g, '""') + '"';
  }

  function buildCsv() {
    var lines = ["date,from,to,mode,distance_km,return,factor_kg_co2e_per_km,kg_co2e"];
    trips.forEach(function (t) {
      var m = modeById(t.mode);
      lines.push([
        t.date,
        q(t.from),
        q(t.to),
        q(m.label),
        String(t.distance),
        t.isReturn ? "yes" : "no",
        m.factor.toFixed(5),
        fmt2(tripKg(t)),
      ].join(","));
    });
    lines.push(["Total", "", "", "", "", "", "", fmt2(totalKg())].join(","));
    lines.push(q(sourceLine()));
    return "﻿" + lines.join("\r\n") + "\r\n";
  }

  function todayIso() {
    var d = new Date();
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    var dd = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + mm + "-" + dd;
  }

  document.getElementById("download").addEventListener("click", function () {
    if (!trips.length) return;
    var blob = new Blob([buildCsv()], { type: "text/csv;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = el("a", { href: url, download: "business-travel-co2-" + todayIso() + ".csv" });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });

  // ---------- static text from the factors file ----------
  document.getElementById("source-line").textContent = sourceLine();
  document.getElementById("factor-note").textContent = F.note;
  document.getElementById("comparison-note").textContent = F.comparisonNote;

  render();
})();
