import { Bell, Shield, Database } from 'lucide-react';

export function Settings() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2" style={{ color: '#2B2B2B' }}>
          Paramètres
        </h1>
        <p style={{ color: '#6A6A6A' }}>
          Configurez votre application
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#2E9E4F] to-[#6BCB77] flex items-center justify-center">
              <Bell className="text-white" size={20} />
            </div>
            <h2 className="text-2xl font-bold" style={{ color: '#2B2B2B' }}>
              Notifications
            </h2>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between p-4 bg-[#FAFBF7] rounded-lg cursor-pointer hover:bg-[#E8EFEA] transition-colors">
              <span style={{ color: '#2B2B2B' }}>Notifications par email</span>
              <input type="checkbox" className="w-5 h-5 accent-[#2E9E4F]" defaultChecked />
            </label>
            <label className="flex items-center justify-between p-4 bg-[#FAFBF7] rounded-lg cursor-pointer hover:bg-[#E8EFEA] transition-colors">
              <span style={{ color: '#2B2B2B' }}>Alertes de stock faible</span>
              <input type="checkbox" className="w-5 h-5 accent-[#2E9E4F]" defaultChecked />
            </label>
            <label className="flex items-center justify-between p-4 bg-[#FAFBF7] rounded-lg cursor-pointer hover:bg-[#E8EFEA] transition-colors">
              <span style={{ color: '#2B2B2B' }}>Nouveaux messages</span>
              <input type="checkbox" className="w-5 h-5 accent-[#2E9E4F]" defaultChecked />
            </label>
          </div>
        </div>

        <div className="bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#F4D35E] to-[#F28C28] flex items-center justify-center">
              <Shield className="text-white" size={20} />
            </div>
            <h2 className="text-2xl font-bold" style={{ color: '#2B2B2B' }}>
              Sécurité
            </h2>
          </div>
          <div className="space-y-4">
            <button className="w-full text-left p-4 bg-[#FAFBF7] rounded-lg hover:bg-[#E8EFEA] transition-colors">
              <span className="font-medium" style={{ color: '#2B2B2B' }}>
                Changer le mot de passe
              </span>
            </button>
            <button className="w-full text-left p-4 bg-[#FAFBF7] rounded-lg hover:bg-[#E8EFEA] transition-colors">
              <span className="font-medium" style={{ color: '#2B2B2B' }}>
                Authentification à deux facteurs
              </span>
            </button>
            <button className="w-full text-left p-4 bg-[#FAFBF7] rounded-lg hover:bg-[#E8EFEA] transition-colors">
              <span className="font-medium" style={{ color: '#2B2B2B' }}>
                Sessions actives
              </span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#1E6F3D] to-[#2E9E4F] flex items-center justify-center">
              <Database className="text-white" size={20} />
            </div>
            <h2 className="text-2xl font-bold" style={{ color: '#2B2B2B' }}>
              Données
            </h2>
          </div>
          <div className="space-y-4">
            <button className="w-full text-left p-4 bg-[#FAFBF7] rounded-lg hover:bg-[#E8EFEA] transition-colors">
              <span className="font-medium" style={{ color: '#2B2B2B' }}>
                Exporter mes données
              </span>
            </button>
            <button className="w-full text-left p-4 bg-[#FAFBF7] rounded-lg hover:bg-[#E8EFEA] transition-colors">
              <span className="font-medium" style={{ color: '#2B2B2B' }}>
                Sauvegarde automatique
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
