<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MainSolidaire Nantes</title>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
  <script src="https://unpkg.com/react@17/umd/react.development.js" crossorigin></script>
  <script src="https://unpkg.com/react-dom@17/umd/react-dom.development.js" crossorigin></script>
  <script src="https://unpkg.com/babel-standalone@6/babel.min.js"></script>
</head>
<body class="bg-gray-100">
  <div id="root"></div>

  <script type="text/babel">
    const { useState } = React;

    function MainSolidaire() {
      const [formData, setFormData] = useState({ name: '', email: '', message: '', service: '', price: '' });
      const [status, setStatus] = useState('');

      const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

      const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Envoi en cours…');
        try {
          const data = new FormData();
          Object.keys(formData).forEach(key => data.append(key, formData[key]));
          const response = await fetch('https://formspree.io/f/mblajzbd', {
            method: 'POST',
            body: data,
            headers: { 'Accept': 'application/json' }
          });
          if (response.ok) {
            setStatus('Message envoyé avec succès !');
            setFormData({ name: '', email: '', message: '', service: '', price: '' });
          } else {
            setStatus('Erreur lors de l’envoi. Veuillez réessayer.');
          }
        } catch {
          setStatus('Erreur de connexion. Veuillez réessayer.');
        }
      };

      const services = [
        { title: '👶 Baby-sitting', text: 'Un service de garde d’enfants fiable et attentionné, pour vos soirées, sorties ou journées chargées.', price: '10€/h' },
        { title: '📚 Aide aux devoirs', text: 'Soutien scolaire personnalisé pour aider vos enfants à progresser.', price: '10€/h' },
        { title: '🛒 Courses', text: 'Je m’occupe de faire vos courses et de vous les livrer.', price: '10€ par course' },
        { title: '🌿 Entretien du jardin', text: 'Tonte de pelouse et petit entretien extérieur.', price: '18€/h' },
        { title: '🏠 Aide ménagère', text: 'Un coup de main pour le ménage et le rangement.', price: '15€/h' },
        { title: '👴 Aide aux personnes âgées', text: 'Accompagnement et soutien pour vos proches.', price: '14€/h' }
      ];

      const scrollToSection = (id) => {
        const section = document.getElementById(id);
        if (section) section.scrollIntoView({ behavior: 'smooth' });
      };

      return (
        <div className="font-sans text-gray-800">
          <header className="bg-green-900 text-white p-4 shadow-md">
            <nav className="flex justify-between items-center max-w-6xl mx-auto">
              <h1 className="text-2xl font-bold">MainSolidaire Nantes</h1>
              <ul className="flex space-x-6">
                <li><button type="button" onClick={() => scrollToSection('accueil')} className="hover:underline">Accueil</button></li>
                <li><button type="button" onClick={() => scrollToSection('services')} className="hover:underline">Services</button></li>
                <li><button type="button" onClick={() => scrollToSection('contact')} className="hover:underline">Contact</button></li>
              </ul>
            </nav>
          </header>

          <section id="accueil" className="bg-green-100 py-20 text-center">
            <h2 className="text-4xl font-bold mb-4">De l'aide au quotidien, avec le sourire 🤝</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">MainSolidaire Nantes est là pour vous accompagner dans les petites tâches du quotidien, exclusivement sur Nantes.</p>
            <button type="button" onClick={() => scrollToSection('services')} className="bg-green-900 hover:bg-green-800 text-white px-6 py-3 rounded-full">Découvrir mes services</button>
          </section>

          <section id="services" className="py-16 max-w-6xl mx-auto px-4">
            <h3 className="text-3xl font-bold text-center mb-10 text-green-900">Mes Services sur Nantes</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((s, i) => (
                <div key={i} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl flex flex-col justify-between">
                  <div>
                    <h4 className="text-xl font-semibold mb-2">{s.title}</h4>
                    <p className="mb-2">{s.text}</p>
                    <p className="font-bold text-green-900 mb-4">Prix : {s.price}</p>
                  </div>
                  <button type="button" onClick={() => { setFormData({ ...formData, service: s.title, price: s.price }); scrollToSection('contact'); }} className="w-full bg-green-900 hover:bg-green-800 text-white mt-auto py-2 rounded">Demander ce service</button>
                </div>
              ))}
            </div>
          </section>

          <section id="contact" className="bg-gray-100 py-16">
            <div className="max-w-4xl mx-auto px-4">
              <h3 className="text-3xl font-bold text-center mb-8">Contactez-moi</h3>
              <form onSubmit={handleSubmit} className="space-y-4 bg-white shadow-md p-6 rounded-2xl">
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Votre nom" className="w-full border p-3 rounded-md" required />
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Votre email" className="w-full border p-3 rounded-md" required />
                <input type="text" name="service" value={formData.service} onChange={handleChange} placeholder="Service choisi (si applicable)" className="w-full border p-3 rounded-md" />
                <input type="text" name="price" value={formData.price} onChange={handleChange} placeholder="Prix du service" className="w-full border p-3 rounded-md" />
                <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Votre message" rows="5" className="w-full border p-3 rounded-md" required></textarea>
                <button type="submit" className="bg-green-900 hover:bg-green-800 text-white px-6 py-3 rounded-md w-full">Envoyer</button>
                {status && <p className="text-center mt-2">{status}</p>}
              </form>
            </div>
          </section>

          <footer className="bg-green-900 text-white text-center py-6 mt-10">
            <p>© {new Date().getFullYear()} MainSolidaire Nantes – Tous droits réservés</p>
          </footer>
        </div>
      );
    }

    ReactDOM.render(<MainSolidaire />, document.getElementById('root'));
  </script>
</body>
</html>
