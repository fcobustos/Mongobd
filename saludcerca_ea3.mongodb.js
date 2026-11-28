use("saludcerca");

db.evento_navegacion_paciente.drop();
db.resumen_diario_clinica.drop();

/////////////////////////////////////////////////////////////////////////////
use("saludcerca");
db.evento_navegacion_paciente.insertMany([
  {
    evento_id: "EVT-1001",
    id_paciente: 101,
    rut_paciente: "15.432.890-1",
    fecha_hora: new Date("2026-11-25T09:15:00Z"),
    tipo_evento: "BUSQUEDA_ESPECIALIDAD",
    dispositivo: {
      tipo: "Mobile",
      sistema_operativo: "Android 15",
      version_app: "3.4.1"
    },
    detalle_evento: {
      especialidad_buscada: "Cardiología",
      comuna: "Puente Alto",
      filtros_aplicados: ["Fonasa", "Atención Domiciliaria"],
      resultados_encontrados: 4
    },
    duracion_segundos: 42
  },
  {
    evento_id: "EVT-1002",
    id_paciente: 101,
    rut_paciente: "15.432.890-1",
    fecha_hora: new Date("2026-11-25T09:18:30Z"),
    tipo_evento: "RESERVA_CITA_INICIADA",
    dispositivo: {
      tipo: "Mobile",
      sistema_operativo: "Android 15",
      version_app: "3.4.1"
    },
    detalle_evento: {
      id_medico: 205,
      modalidad: "DOMICILIO",
      paso_abandonado: null,
      cita_confirmada: true
    },
    duracion_segundos: 95
  },
  {
    evento_id: "EVT-1003",
    id_paciente: 104,
    rut_paciente: "18.921.334-K",
    fecha_hora: new Date("2026-11-26T14:22:10Z"),
    tipo_evento: "ERROR_PAGO_COPAGO",
    dispositivo: {
      tipo: "Web",
      navegador: "Chrome 131",
      resolucion: "1920x1080"
    },
    detalle_evento: {
      codigo_error: "PAY-402",
      mensaje: "Tiempo de espera agotado con pasarela de pago",
      monto_intentado: 18500,
      reintentos: 2
    },
    duracion_segundos: 63
  },
  {
    evento_id: "EVT-1004",
    id_paciente: 109,
    rut_paciente: "12.765.432-8",
    fecha_hora: new Date("2026-11-26T18:05:00Z"),
    tipo_evento: "CONSULTA_RECETA_DIGITAL",
    dispositivo: {
      tipo: "Mobile",
      sistema_operativo: "iOS 18.1",
      version_app: "3.4.1"
    },
    detalle_evento: {
      id_atencion: 5012,
      descarga_pdf: true,
      farmacia_cercana_consultada: true
    },
    duracion_segundos: 28
  },
  {
    evento_id: "EVT-1005",
    id_paciente: 112,
    rut_paciente: "20.111.222-3",
    fecha_hora: new Date("2026-11-27T11:40:00Z"),
    tipo_evento: "BUSQUEDA_ESPECIALIDAD",
    dispositivo: {
      tipo: "Web",
      navegador: "Edge 130"
    },
    detalle_evento: {
      especialidad_buscada: "Kinesiología",
      comuna: "La Florida",
      resultados_encontrados: 0
    },
    duracion_segundos: 19
  }
]);

//////////////////////////////////////////////////////////////////////////////////
use("saludcerca");
db.resumen_diario_clinica.insertMany([
  {
    fecha: "2026-11-25",
    sede_comuna: "Puente Alto",
    metricas_generales: {
      total_citas_agendadas: 48,
      citas_completadas: 43,
      citas_canceladas: 5,
      tasa_ocupacion_pct: 89.6
    },
    desglose_modalidad: [
      { modalidad: "PRESENCIAL", cantidad: 28, ingresos_copago: 420000 },
      { modalidad: "DOMICILIO", cantidad: 12, ingresos_copago: 310000 },
      { modalidad: "TELEMEDICINA", cantidad: 8, ingresos_copago: 96000 }
    ],
    top_especialidades: ["Medicina General", "Cardiología", "Pediatría"],
    alertas_operativas: [
      { tipo: "STOCK_BAJO", insumo: "Kit toma de muestra venosa", cantidad_restante: 8 }
    ]
  },
  {
    fecha: "2026-11-26",
    sede_comuna: "Puente Alto",
    metricas_generales: {
      total_citas_agendadas: 52,
      citas_completadas: 49,
      citas_canceladas: 3,
      tasa_ocupacion_pct: 94.2
    },
    desglose_modalidad: [
      { modalidad: "PRESENCIAL", cantidad: 30, ingresos_copago: 455000 },
      { modalidad: "DOMICILIO", cantidad: 14, ingresos_copago: 364000 },
      { modalidad: "TELEMEDICINA", cantidad: 8, ingresos_copago: 96000 }
    ],
    top_especialidades: ["Medicina General", "Dermatología", "Kinesiología"],
    alertas_operativas: []
  },
  {
    fecha: "2026-11-27",
    sede_comuna: "La Florida",
    metricas_generales: {
      total_citas_agendadas: 35,
      citas_completadas: 31,
      citas_canceladas: 4,
      tasa_ocupacion_pct: 82.0
    },
    desglose_modalidad: [
      { modalidad: "PRESENCIAL", cantidad: 22, ingresos_copago: 330000 },
      { modalidad: "DOMICILIO", cantidad: 7, ingresos_copago: 182000 },
      { modalidad: "TELEMEDICINA", cantidad: 6, ingresos_copago: 72000 }
    ],
    top_especialidades: ["Pediatría", "Oftalmología"],
    alertas_operativas: [
      { tipo: "RETRASO_MOVIL", ruta: "Ruta Sur-Oriente", minutos_demora: 18 }
    ]
  }
]);

//////////////////////////////////////////////////////////////////////7
use("saludcerca");
console.log("=== 1. EVENTOS DESDE DISPOSITIVOS MOBILE ===");
const eventosMobile = db.evento_navegacion_paciente.find(
  { "dispositivo.tipo": "Mobile" },
  { _id: 0, evento_id: 1, id_paciente: 1, tipo_evento: 1, "dispositivo.sistema_operativo": 1 }
).toArray();
console.log(eventosMobile);

console.log("=== 2. RESÚMENES DE PUENTE ALTO CON OCUPACIÓN MAYOR AL 90% ===");
const resumenAltaOcupacion = db.resumen_diario_clinica.find(
  {
    sede_comuna: "Puente Alto",
    "metricas_generales.tasa_ocupacion_pct": { $gt: 90 }
  },
  { _id: 0, fecha: 1, sede_comuna: 1, metricas_generales: 1 }
).toArray();
console.log(resumenAltaOcupacion);

///////////////////////////////////////////////////////////////////////////
use("saludcerca");
db.evento_navegacion_paciente.updateOne(
  { evento_id: "EVT-1003" },
  {
    $set: {
      "detalle_evento.estado_resolucion": "RESUELTO_EN_REINTENTO",
      "detalle_evento.reintentos": 3
    }
  }
);
/////////////////////////////////////////////////////////////////////////////////
use("saludcerca");
db.resumen_diario_clinica.updateOne(
  { fecha: "2026-11-26", sede_comuna: "Puente Alto" },
  {
    $push: {
      alertas_operativas: {
        tipo: "CIERRE_CAJA_OK",
        observacion: "Cuadratura validada sin diferencias"
      }
    }
  }
);

