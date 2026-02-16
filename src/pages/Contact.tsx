import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import PublicHeader from '../components/layout/PublicHeader';
import PublicFooter from '../components/layout/PublicFooter';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message envoyé ! Nous vous répondrons dans les plus brefs délais.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-center mb-12">Nous Contacter</h1>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-semibold mb-6">Informations</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-pharma-light p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-pharma-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Adresse</h3>
                    <p className="text-gray-600">
                      40 Rue Marat<br />
                      94200 Ivry-sur-Seine
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-pharma-light p-3 rounded-full">
                    <Phone className="w-6 h-6 text-pharma-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Téléphone</h3>
                    <a
                      href="tel:+33146723176"
                      className="text-pharma-primary hover:underline"
                    >
                      01 46 72 31 76
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-pharma-light p-3 rounded-full">
                    <Mail className="w-6 h-6 text-pharma-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a
                      href="mailto:komarafanta@yahoo.fr"
                      className="text-pharma-primary hover:underline"
                    >
                      komarafanta@yahoo.fr
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-pharma-light p-3 rounded-full">
                    <Clock className="w-6 h-6 text-pharma-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Horaires d'ouverture</h3>
                    <ul className="text-gray-600 space-y-1 text-sm">
                      <li>Lundi – Vendredi : 09h00 – 20h00</li>
                      <li>Samedi : 09h00 – 19h00</li>
                      <li>Dimanche : Fermé</li>
                      <li className="text-xs italic mt-2">Pause déjeuner : 12h30 – 14h00</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-pharma-light p-6 rounded-xl">
                <h3 className="font-semibold mb-3">Service client</h3>
                <p className="text-sm text-gray-600 mb-2">
                  Du lundi au vendredi : 9h30 – 17h30<br />
                  Le samedi : 9h – 17h
                </p>
                <p className="text-xs text-gray-500">(prix appel local)</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-6">Formulaire de Contact</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Votre nom *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-pharma-primary focus:ring-2 focus:ring-pharma-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Votre email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-pharma-primary focus:ring-2 focus:ring-pharma-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Votre téléphone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-pharma-primary focus:ring-2 focus:ring-pharma-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Votre message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-pharma-primary focus:ring-2 focus:ring-pharma-primary/20"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-pharma-primary text-white py-3 px-8 rounded-full font-medium hover:bg-pharma-primaryDark transition"
                >
                  Envoyer le message
                </button>
              </form>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-6 text-center">Notre Localisation</h2>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2627.182724518864!2d2.386612315673!3d48.815174979283!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e673b64360086b%3A0x3de44c0cd253e304!2s40%20Rue%20Marat%2C%2094200%20Ivry-sur-Seine!5e0!3m2!1sfr!2sfr!4v1708020000000!5m2!1sfr!2sfr"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
