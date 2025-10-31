import React, { useEffect, useState } from "react";
import { Upload, Mail, Clock, MessageSquare, Save, X } from "lucide-react";

// Simulación de tipos y servicios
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

type InstitutionRequest = Omit<InstitutionResponse, 'id' | 'code' | 'logoUrl'>;

export function InstitucionColumn() {
  const [institution, setInstitution] = useState<InstitutionResponse | null>(null);
  const [originalInstitution, setOriginalInstitution] = useState<InstitutionResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [isNew, setIsNew] = useState(false);
  const [dirty, setDirty] = useState(false);

  const institutionCode = "sdasiudhahe12312basxahbd";

  const defaultInstitution: InstitutionResponse = {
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

  useEffect(() => {
    setTimeout(() => {
      setInstitution(defaultInstitution);
      setOriginalInstitution(defaultInstitution);
      setIsNew(true);
      setLoading(false);
    }, 500);
  }, []);

  const handleChange = (key: keyof InstitutionRequest, value: any) => {
    if (!institution) return;
    const updated = { ...institution, [key]: value };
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
    setInstitution(originalInstitution || defaultInstitution);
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
      {/* Información Básica */}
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

        {/* Logo */}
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

        {/* Formulario */}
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
              <ColorField
                label="Principal"
                color={institution.colorPrimary}
                onChange={(color) => handleChange("colorPrimary", color)}
              />
              <ColorField
                label="Secundario"
                color={institution.colorSecondary}
                onChange={(color) => handleChange("colorSecondary", color)}
              />
            </div>
          </FormField>

          <FormField label="Código Único">
            <input
              type="text"
              readOnly
              value={institution.code}
              className="w-full px-3 py-2 border border-gray-200 bg-gray-50 text-gray-500 rounded-md cursor-not-allowed"
            />
          </FormField>
        </div>
      </div>

      {/* Comunicación */}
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

const FormField = ({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) => (
  <div className={className}>
    <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
    {children}
  </div>
);

const ColorField = ({
  label,
  color,
  onChange,
}: {
  label: string;
  color: string;
  onChange: (value: string) => void;
}) => (
  <div className="flex items-center gap-3 flex-1">
    <input
      type="color"
      value={color}
      onChange={(e) => onChange(e.target.value)}
      className="w-10 h-10 rounded-md border border-gray-300 cursor-pointer"
    />
    <div>
      <span className="block text-sm font-medium text-gray-700">{label}</span>
      <span className="text-xs text-gray-500 uppercase">{color}</span>
    </div>
  </div>
);

const Checkbox = ({
  label,
  description,
  icon: Icon,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  icon: any;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) => (
  <label className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="h-4 w-4 mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
    />
    <Icon className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
    <div className="flex-1">
      <span className="text-sm font-medium text-gray-700 block">{label}</span>
      {description && <span className="text-xs text-gray-500 block mt-0.5">{description}</span>}
    </div>
  </label>
);