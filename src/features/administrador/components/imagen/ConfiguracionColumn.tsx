import React, { useEffect, useState } from "react";
import {
  Upload,
  Mail,
  Clock,
  MessageSquare,
  Save,
  X,
  ChevronLeft,
  ChevronRight,
  Building2,
  Calendar,
  
  MapPin,
  Plus,
  Edit2,
  Trash2,
  Building,
  MonitorPlay,
  Palette,
  GraduationCap,
  ArrowRight,
  Check,
  Settings,
} from "lucide-react";

// ==================== TYPES ====================
type InstitutionResponse = {
  id: number;
  code: string;
  name: string;
  abbreviation: string;
  country: string;
  active: boolean;
  timeZone: string;
  colorPrimary: string;
  colorSecondary: string;
  logoUrl?: string;
  communicationSettings: {
    emailNotifications: boolean;
    schedulesAndRooms: boolean;
    internalMessages: boolean;
  };
};

type InstitutionRequest = Omit<InstitutionResponse, "id" | "code" | "logoUrl">;

type StructureType = {
  code: string;
  name: string;
  levels: string[];
};

type Campus = {
  id: number;
  name: string;
  address: string;
  city: string;
  isMain: boolean;
};

type Module = {
  id: string;
  label: string;
  enabled: boolean;
  isCore?: boolean;
};

// ==================== HELPER COMPONENTS ====================
const FormField = ({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) => (
  <div className={className}>
    <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
    {children}
  </div>
);

const ColorField = ({ label, color, onChange }: { label: string; color: string; onChange: (value: string) => void }) => (
  <div className="flex items-center gap-3 flex-1">
    <input type="color" value={color} onChange={(e) => onChange(e.target.value)} className="w-10 h-10 rounded-md border border-gray-300 cursor-pointer" />
    <div>
      <span className="block text-sm font-medium text-gray-700">{label}</span>
      <span className="text-xs text-gray-500 uppercase">{color}</span>
    </div>
  </div>
);

const Checkbox = ({ label, description, icon: Icon, checked, onChange }: { label: string; description?: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; checked: boolean; onChange: (checked: boolean) => void; }) => (
  <label className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
    <Icon className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
    <div className="flex-1">
      <span className="text-sm font-medium text-gray-700 block">{label}</span>
      {description && <span className="text-xs text-gray-500 block mt-0.5">{description}</span>}
    </div>
  </label>
);

// ==================== INSTITUCION COLUMN ====================
function InstitucionColumn() {
  const [institution, setInstitution] = useState<InstitutionResponse | null>(null);
  const [originalInstitution, setOriginalInstitution] = useState<InstitutionResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [isNew, setIsNew] = useState(false);
  const [dirty, setDirty] = useState(false);

const institutionCode = "sdasiudhahe12312basxahbd";

function createDefaultInstitution(): InstitutionResponse {
  return {
    id: 0,
    code: institutionCode,
    name: "",
    abbreviation: "",
    country: "Perú",
    active: true,
    timeZone: "America/Lima",
    colorPrimary: "#1e40af",
    colorSecondary: "#f59e0b",
    communicationSettings: {
      emailNotifications: false,
      schedulesAndRooms: false,
      internalMessages: false,
    },
  };
}

  useEffect(() => {
    setTimeout(() => {
      const d = createDefaultInstitution();
      setInstitution(d);
      setOriginalInstitution(d);
      setIsNew(true);
      setLoading(false);
    }, 500);
  }, []);

  const handleChange = (key: keyof InstitutionRequest, value: unknown) => {
    if (!institution) return;
    const updated = { ...institution, [key]: value } as InstitutionResponse;
    setInstitution(updated);
    setDirty(true);
  };

  const handleSave = async () => {
    if (!institution) return;
    setOriginalInstitution(institution);
    setIsNew(false);
    setDirty(false);
    alert(isNew ? "✅ Institución registrada correctamente" : "✅ Cambios guardados");
  };

  const handleDiscard = () => {
    setInstitution(originalInstitution || createDefaultInstitution());
    setDirty(false);
  };

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/3"></div>
          <div className="h-20 bg-gray-200 rounded-full w-20"></div>
          <div className="space-y-3">
            <div className="h-10 bg-gray-200 rounded"></div>
            <div className="h-10 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!institution) return <p>Error al cargar la institución.</p>;

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Información Institucional</h2>
          {dirty && (
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                {isNew ? "Registrar" : "Guardar"}
              </button>
              {!isNew && (
                <button
                  onClick={handleDiscard}
                  className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Descartar
                </button>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
          <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-gray-100 to-gray-50 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
            {institution.logoUrl ? (
              <img src={institution.logoUrl} alt="logo" className="object-cover w-full h-full" />
            ) : (
              <Upload className="w-8 h-8 text-gray-400" />
            )}
          </div>
          <div>
            <label className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-100 cursor-pointer transition-colors">
              <Upload className="w-4 h-4" />
              Subir logo
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      setInstitution({ ...institution, logoUrl: ev.target?.result as string });
                      setDirty(true);
                    };
                    reader.readAsDataURL(e.target.files[0]);
                  }
                }}
              />
            </label>
            <p className="text-xs text-gray-500 mt-1">PNG, JPG hasta 2MB</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Nombre Completo" className="col-span-2">
              <input
                type="text"
                value={institution.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Ej. Universidad Prueba Demo"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </FormField>

            <FormField label="Abreviación">
              <input
                type="text"
                value={institution.abbreviation}
                onChange={(e) => handleChange("abbreviation", e.target.value)}
                placeholder="Ej. UPD"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </FormField>

            <FormField label="País">
              <select
                value={institution.country}
                onChange={(e) => handleChange("country", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              >
                <option>Perú</option>
                <option>Colombia</option>
                <option>Argentina</option>
                <option>Chile</option>
                <option>México</option>
              </select>
            </FormField>
          </div>

          <FormField label="Zona Horaria">
            <select
              value={institution.timeZone}
              onChange={(e) => handleChange("timeZone", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            >
              <option value="America/Lima">Lima (UTC-5)</option>
              <option value="America/Bogota">Bogotá (UTC-5)</option>
              <option value="America/Mexico_City">Ciudad de México (UTC-6)</option>
              <option value="America/Santiago">Santiago (UTC-4)</option>
            </select>
          </FormField>

          <FormField label="Paleta de Colores">
            <div className="flex gap-4">
              <ColorField label="Principal" color={institution.colorPrimary} onChange={(color) => handleChange("colorPrimary", color)} />
              <ColorField label="Secundario" color={institution.colorSecondary} onChange={(color) => handleChange("colorSecondary", color)} />
            </div>
          </FormField>

          <FormField label="Código Único">
            <input type="text" readOnly value={institution.code} className="w-full px-3 py-2 border border-gray-200 bg-gray-50 text-gray-500 rounded-md cursor-not-allowed" />
          </FormField>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Comunicaciones</h2>
        <p className="text-sm text-gray-600 mb-4">Activa los canales de comunicación institucional</p>
        <div className="space-y-3">
          <Checkbox
            label="Notificaciones por correo"
            description="Enviar correos electrónicos a estudiantes y docentes"
            icon={Mail}
            checked={institution.communicationSettings?.emailNotifications || false}
            onChange={(val) =>
              handleChange("communicationSettings", {
                ...institution.communicationSettings!,
                emailNotifications: val,
              })
            }
          />
          <Checkbox
            label="Horarios y aulas"
            description="Notificar cambios en horarios y ubicaciones"
            icon={Clock}
            checked={institution.communicationSettings?.schedulesAndRooms || false}
            onChange={(val) =>
              handleChange("communicationSettings", {
                ...institution.communicationSettings!,
                schedulesAndRooms: val,
              })
            }
          />
          <Checkbox
            label="Mensajes internos"
            description="Sistema de mensajería dentro de la plataforma"
            icon={MessageSquare}
            checked={institution.communicationSettings?.internalMessages || false}
            onChange={(val) =>
              handleChange("communicationSettings", {
                ...institution.communicationSettings!,
                internalMessages: val,
              })
            }
          />
        </div>
      </div>
    </div>
  );
}

// ==================== ESTRUCTURA & CAMPUS COLUMN ====================
function EstructuraAndCampusColumn() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [campuses, setCampuses] = useState<Campus[]>([
    { id: 1, name: "Campus Principal", address: "Av. Universidad 123", city: "Lima", isMain: true },
    { id: 2, name: "Campus Norte", address: "Jr. Los Olivos 456", city: "Los Olivos", isMain: false },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [editingCampus, setEditingCampus] = useState<Campus | null>(null);
  const [formData, setFormData] = useState({ name: "", address: "", city: "", isMain: false });

  const structureTypes: StructureType[] = [
    { code: "CT: A001", name: "Facultades y Programas", levels: ["Facultad", "Programa", "Cursos"] },
    { code: "CT: A002", name: "Departamentos", levels: ["Departamento", "Área", "Asignaturas"] },
    { code: "CT: A003", name: "Escuelas", levels: ["Escuela", "Carrera", "Materias"] },
  ];

  const currentStructure = structureTypes[currentIndex];

  const navigate = (direction: "prev" | "next") => {
    if (direction === "prev") {
      setCurrentIndex((prev) => (prev > 0 ? prev - 1 : structureTypes.length - 1));
    } else {
      setCurrentIndex((prev) => (prev < structureTypes.length - 1 ? prev + 1 : 0));
    }
  };

  const handleAdd = () => {
    setFormData({ name: "", address: "", city: "", isMain: false });
    setEditingCampus(null);
    setShowModal(true);
  };

  const handleEdit = (campus: Campus) => {
    setFormData({ name: campus.name, address: campus.address, city: campus.city, isMain: campus.isMain });
    setEditingCampus(campus);
    setShowModal(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("¿Estás seguro de eliminar este campus?")) {
      setCampuses(campuses.filter((c) => c.id !== id));
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.address || !formData.city) {
      alert("Por favor completa todos los campos");
      return;
    }

    if (editingCampus) {
      setCampuses(campuses.map((c) => (c.id === editingCampus.id ? { ...editingCampus, ...formData } : c)));
    } else {
      const newCampus: Campus = { id: Date.now(), ...formData };
      setCampuses([...campuses, newCampus]);
    }
    setShowModal(false);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Estructura Académica */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Estructura Académica</h2>
            <p className="text-sm text-gray-600 mt-1">Configura la organización institucional</p>
          </div>
          <Building2 className="w-6 h-6 text-blue-600" />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Estructura</label>
          <div className="flex justify-between items-center bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg px-4 py-3">
            <button onClick={() => navigate("prev")} className="text-blue-600 hover:text-blue-800 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-center">
              <span className="text-sm font-bold text-blue-700 block">{currentStructure.code}</span>
              <span className="text-xs text-gray-600">{currentStructure.name}</span>
            </div>
            <button onClick={() => navigate("next")} className="text-blue-600 hover:text-blue-800 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-3">Niveles de Jerarquía</p>
          <div className="flex items-center gap-2">
            {currentStructure.levels.map((level, idx) => (
              <React.Fragment key={idx}>
                <div className="bg-white border border-blue-200 rounded px-3 py-1.5">
                  <span className="text-xs font-medium text-gray-700">{level}</span>
                </div>
                {idx < currentStructure.levels.length - 1 && <ChevronRight className="w-4 h-4 text-gray-400" />}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline">Ver estructura completa →</button>
        </div>
      </div>

      {/* Periodo Académico */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-purple-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Periodo Académico</h2>
              <p className="text-sm text-gray-600">Gestiona los periodos lectivos</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-purple-900">Periodo Actual</p>
              <p className="text-lg font-bold text-purple-700">2024-I</p>
              <p className="text-xs text-gray-600 mt-1">15 Feb - 30 Jun 2024</p>
            </div>
            <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Activo</div>
          </div>
        </div>

        <button className="w-full bg-purple-600 text-white px-4 py-3 rounded-md font-semibold hover:bg-purple-700 transition-colors">Gestionar Periodos</button>
      </div>

      {/* Campus */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Building className="w-6 h-6 text-emerald-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Campus</h2>
              <p className="text-sm text-gray-600">Sedes institucionales</p>
            </div>
          </div>
          <button onClick={handleAdd} className="flex items-center gap-2 bg-emerald-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-emerald-700 transition-colors">
            <Plus className="w-4 h-4" />
            Agregar
          </button>
        </div>

        <div className="space-y-3">
          {campuses.map((campus) => (
            <div key={campus.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-gradient-to-r from-white to-gray-50">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-base font-semibold text-gray-800">{campus.name}</h3>
                    {campus.isMain && <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-xs font-semibold">Principal</span>}
                  </div>
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p>{campus.address}</p>
                      <p className="text-xs text-gray-500">{campus.city}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1 ml-2">
                  <button onClick={() => handleEdit(campus)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  {!campus.isMain && (
                    <button onClick={() => handleDelete(campus.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">{editingCampus ? "Editar Campus" : "Nuevo Campus"}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Nombre del Campus</label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Ej. Campus Sur" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Dirección</label>
                <input type="text" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} placeholder="Ej. Av. Principal 123" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Ciudad</label>
                <input type="text" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} placeholder="Ej. Lima" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none" />
              </div>

              <label className="flex items-center gap-2 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input type="checkbox" checked={formData.isMain} onChange={(e) => setFormData({ ...formData, isMain: e.target.checked })} className="h-4 w-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500" />
                <span className="text-sm font-medium text-gray-700">Campus Principal</span>
              </label>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50 transition-colors">Cancelar</button>
              <button onClick={handleSave} className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-md font-medium hover:bg-emerald-700 transition-colors">{editingCampus ? "Actualizar" : "Agregar"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==================== CONFIGURACION COLUMN ====================
function ConfiguracionColumnInner() {
  const [coreModules] = useState<Module[]>([
    { id: "1", label: "Gestión de Matrícula", enabled: true, isCore: true },
    { id: "2", label: "Registro de Calificaciones", enabled: true, isCore: true },
    { id: "3", label: "Planes de Estudio", enabled: true, isCore: true },
  ]);

  const [additionalModules, setAdditionalModules] = useState<Module[]>([
    { id: "4", label: "Estados Financieros", enabled: true },
    { id: "5", label: "Contratos/Solicitudes", enabled: true },
    { id: "6", label: "Mis Cursos", enabled: true },
    { id: "7", label: "Biblioteca Electrónica", enabled: false },
    { id: "8", label: "Portal de Egresados", enabled: false },
    { id: "9", label: "Sistema de Tutoría", enabled: false },
  ]);

  const toggleAdditionalModule = (id: string) => {
    setAdditionalModules((modules) => modules.map((m) => (m.id === id ? { ...m, enabled: !m.enabled } : m)));
  };

  const enabledCount = additionalModules.filter((m) => m.enabled).length;

  const CheckboxItem = ({ label, checked, onChange, disabled = false }: { label: string; checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean; }) => (
    <label className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${disabled ? "opacity-60 cursor-not-allowed" : "hover:bg-gray-50 cursor-pointer"}`}>
      <input type="checkbox" checked={checked} onChange={(e) => !disabled && onChange(e.target.checked)} disabled={disabled} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 disabled:opacity-50" />
      <span className="text-sm text-gray-700 flex-1">{label}</span>
      {checked && <Check className="w-4 h-4 text-green-600" />}
    </label>
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-blue-100 rounded-lg">
            <MonitorPlay className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Módulo de Bienvenida</h2>
            <p className="text-xs text-gray-600">Pantalla inicial del sistema</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 mb-4">
          <p className="text-sm font-medium text-gray-700 mb-3">Personaliza la experiencia inicial:</p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2"><span className="text-blue-600 mt-0.5">•</span><span>Video institucional de presentación</span></li>
            <li className="flex items-start gap-2"><span className="text-blue-600 mt-0.5">•</span><span>Enlaces destacados en encabezado</span></li>
            <li className="flex items-start gap-2"><span className="text-blue-600 mt-0.5">•</span><span>Carta informativa institucional</span></li>
            <li className="flex items-start gap-2"><span className="text-blue-600 mt-0.5">•</span><span>Rankings y estadísticas destacadas</span></li>
          </ul>
        </div>

        <button className="w-full bg-blue-600 text-white px-4 py-2.5 rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">Personalizar Bienvenida<ArrowRight className="w-4 h-4" /></button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Palette className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Apariencia Web</h2>
            <p className="text-xs text-gray-600">Diseño y temas visuales</p>
          </div>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-700">Tema actual</span>
            <span className="text-sm font-semibold text-purple-600">Clásico</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-700">Tipografía</span>
            <span className="text-sm font-semibold text-purple-600">Inter</span>
          </div>
        </div>

        <button className="w-full bg-purple-600 text-white px-4 py-2.5 rounded-md font-medium hover:bg-purple-700 transition-colors flex items-center justify-center gap-2">Configurar Apariencia<ArrowRight className="w-4 h-4" /></button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <GraduationCap className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Módulos Académicos</h2>
              <p className="text-xs text-gray-600">{enabledCount + coreModules.length} módulos activos</p>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-2 flex items-center gap-2"><span className="w-2 h-2 bg-green-500 rounded-full"></span>Módulos Esenciales</p>
          <div className="space-y-1 bg-green-50 border border-green-200 rounded-lg p-2">
            {coreModules.map((module) => (
              <CheckboxItem key={module.id} label={module.label} checked={module.enabled} onChange={() => {}} disabled={true} />
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Módulos Adicionales</p>
          <div className="space-y-1 border border-gray-200 rounded-lg p-2 max-h-64 overflow-y-auto">
            {additionalModules.map((module) => (
              <CheckboxItem key={module.id} label={module.label} checked={module.enabled} onChange={() => toggleAdditionalModule(module.id)} />
            ))}
          </div>
        </div>

        <button className="w-full mt-4 bg-emerald-600 text-white px-4 py-2.5 rounded-md font-medium hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2">Ver Todos los Módulos<ArrowRight className="w-4 h-4" /></button>
      </div>

      <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <Settings className="w-5 h-5 text-gray-600" />
          <h3 className="text-sm font-semibold text-gray-800">Configuración Avanzada</h3>
        </div>
        <p className="text-xs text-gray-600 mb-3">Accede a configuraciones avanzadas del sistema, integraciones, APIs y más.</p>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline">Ir a configuración avanzada →</button>
      </div>
    </div>
  );
}

  // Export a named ConfiguracionColumn for compatibility with other modules
  export { ConfiguracionColumnInner as ConfiguracionColumn };

// ==================== MAIN COMPONENT ====================
export default function ModuloInstitucionSettings() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Configuración Institucional</h1>
        <p className="text-gray-600">Configura y personaliza tu institución educativa</p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <InstitucionColumn />
        <EstructuraAndCampusColumn />
        <ConfiguracionColumnInner />
      </div>
    </div>
  );
}