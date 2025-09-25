import React, { useState, useEffect } from "react";

// Site de consulta - Medicina Veterinária
// Single-file React component styled with TailwindCSS
// Export padrão: componente que pode ser usado em um projeto Create React App / Vite

export default function VetClinicSite() {
  const [appointments, setAppointments] = useState(() => {
    try {
      const saved = localStorage.getItem("vet_appointments_v1");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    petName: "",
    species: "Cão",
    service: "Consulta Geral",
    date: "",
    notes: "",
  });

  useEffect(() => {
    localStorage.setItem("vet_appointments_v1", JSON.stringify(appointments));
  }, [appointments]);

  const vets = [
    { id: 1, name: "Dra. Mariana Souza", specialty: "Clínica Geral", years: 8, bio: "Atendimento humanizado. Interesse em comportamento e geriatria pet." },
    { id: 2, name: "Dr. Paulo Lima", specialty: "Cirurgia", years: 12, bio: "Cirurgias de rotina e urgências. Experiência em ortopedia." },
    { id: 3, name: "Dra. Ana Ribeiro", specialty: "Dermatologia", years: 6, bio: "Avaliação e tratamento de doenças de pele e alergias." },
  ];

  const services = [
    "Consulta Geral",
    "Vacinação",
    "Exames Laboratoriais",
    "Cirurgia",
    "Emergência",
    "Acompanhamento Geriátrico",
  ];

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // validação simples
    if (!form.name.trim() || !form.petName.trim() || !form.date) {
      alert("Preencha nome do tutor, nome do pet e data/hora da consulta.");
      return;
    }

    const appt = {
      id: Date.now(),
      ...form,
      createdAt: new Date().toISOString(),
      status: "Agendada",
    };
    setAppointments((a) => [appt, ...a]);
    setForm({ name: "", phone: "", email: "", petName: "", species: "Cão", service: "Consulta Geral", date: "", notes: "" });
  }

  function cancelAppointment(id) {
    if (!confirm("Cancelar esta consulta?")) return;
    setAppointments((a) => a.map(ap => ap.id === id ? { ...ap, status: "Cancelada" } : ap));
  }

  function markAttended(id) {
    setAppointments((a) => a.map(ap => ap.id === id ? { ...ap, status: "Atendida" } : ap));
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold">MV</div>
            <div>
              <h1 className="text-xl font-semibold">Clínica VetConsulta</h1>
              <p className="text-sm text-slate-500">Cuidado integral para seu pet — agende online</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#servicos" className="hover:underline">Serviços</a>
            <a href="#veterinarios" className="hover:underline">Equipe</a>
            <a href="#agendamento" className="hover:underline">Agendar</a>
            <a href="#contato" className="hover:underline">Contato</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Cuidados veterinários confiáveis, perto de você</h2>
            <p className="mt-4 text-slate-600">Atendimento humano, exames completos, cirurgias e plantão de emergências. Agende uma consulta online em poucos passos.</p>

            <div className="mt-6 flex gap-3">
              <a href="#agendamento" className="inline-block rounded-xl px-5 py-3 bg-emerald-600 text-white font-medium shadow">Agendar consulta</a>
              <a href="#veterinarios" className="inline-block rounded-xl px-5 py-3 border border-slate-200 text-slate-700">Conheça nossa equipe</a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 text-sm text-slate-600">
              <div className="p-4 bg-white rounded-lg shadow-sm">Atendimento presencial</div>
              <div className="p-4 bg-white rounded-lg shadow-sm">Emergências 24h</div>
              <div className="p-4 bg-white rounded-lg shadow-sm">Exames no local</div>
              <div className="p-4 bg-white rounded-lg shadow-sm">Plano de saúde pet</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-semibold">Agendamento rápido</h3>
            <p className="text-sm text-slate-500 mt-1">Preencha os dados e confirme. Não é necessário criar conta.</p>

            <form id="agendamento" onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-xs text-slate-600">Nome do tutor *</span>
                  <input name="name" value={form.name} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2" />
                </label>
                <label className="block">
                  <span className="text-xs text-slate-600">Telefone</span>
                  <input name="phone" value={form.phone} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2" />
                </label>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-xs text-slate-600">Email</span>
                  <input name="email" type="email" value={form.email} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2" />
                </label>
                <label className="block">
                  <span className="text-xs text-slate-600">Nome do pet *</span>
                  <input name="petName" value={form.petName} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2" />
                </label>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <label className="block">
                  <span className="text-xs text-slate-600">Espécie</span>
                  <select name="species" value={form.species} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2">
                    <option>Cão</option>
                    <option>Gato</option>
                    <option>Roedor</option>
                    <option>Exótico</option>
                    <option>Outros</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs text-slate-600">Serviço</span>
                  <select name="service" value={form.service} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2">
                    {services.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs text-slate-600">Data e hora *</span>
                  <input name="date" type="datetime-local" value={form.date} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2" />
                </label>
              </div>

              <label className="block">
                <span className="text-xs text-slate-600">Observações</span>
                <textarea name="notes" value={form.notes} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2" rows={3} />
              </label>

              <div className="flex justify-end">
                <button type="submit" className="rounded-xl px-4 py-2 bg-emerald-600 text-white font-medium">Confirmar agendamento</button>
              </div>
            </form>
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="mt-14">
          <h3 className="text-2xl font-semibold">Nossos serviços</h3>
          <p className="text-slate-600 mt-2">Serviços oferecidos por equipe especializada.</p>

          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            {services.map((s) => (
              <article key={s} className="p-4 bg-white rounded-lg shadow-sm">
                <h4 className="font-semibold">{s}</h4>
                <p className="text-sm text-slate-600 mt-2">Descrição resumida do serviço. Consulte nossa equipe para orientações e valores.</p>
              </article>
            ))}
          </div>
        </section>

        {/* Veterinários */}
        <section id="veterinarios" className="mt-14">
          <h3 className="text-2xl font-semibold">Equipe</h3>
          <p className="text-slate-600 mt-2">Profissionais qualificados e certificados.</p>

          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            {vets.map((v) => (
              <div key={v.id} className="p-4 bg-white rounded-lg shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center font-semibold text-emerald-700">{v.name.split(" ").map(n => n[0]).slice(0,2).join("")}</div>
                  <div>
                    <h4 className="font-semibold">{v.name}</h4>
                    <p className="text-sm text-slate-600">{v.specialty} • {v.years} anos</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-600">{v.bio}</p>
                <div className="mt-3 flex gap-2">
                  <button className="text-sm px-3 py-1 rounded-md border">Ver perfil</button>
                  <a className="text-sm px-3 py-1 rounded-md bg-emerald-600 text-white" href="#agendamento">Agendar com {v.name.split(" ")[0]}</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Lista de agendamentos */}
        <section className="mt-14">
          <h3 className="text-2xl font-semibold">Meus agendamentos</h3>
          <p className="text-slate-600 mt-2">Agendamentos salvos no seu navegador. Ideal para testar o fluxo.</p>

          <div className="mt-4 space-y-3">
            {appointments.length === 0 && (
              <div className="p-4 bg-white rounded-lg shadow-sm text-slate-600">Nenhum agendamento encontrado.</div>
            )}

            {appointments.map((ap) => (
              <div key={ap.id} className="p-4 bg-white rounded-lg shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex gap-3 items-center">
                    <div className={`px-3 py-1 rounded-md text-sm ${ap.status === 'Cancelada' ? 'bg-red-100 text-red-700' : ap.status === 'Atendida' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'}`}>{ap.status}</div>
                    <div>
                      <div className="font-semibold">{ap.petName} • {ap.species}</div>
                      <div className="text-sm text-slate-600">{new Date(ap.date).toLocaleString()}</div>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">Tutor: {ap.name} • {ap.service}</p>
                </div>
                <div className="mt-3 sm:mt-0 flex gap-2">
                  {ap.status === 'Agendada' && <button onClick={() => markAttended(ap.id)} className="px-3 py-1 rounded-md border">Marcar atendida</button>}
                  {ap.status === 'Agendada' && <button onClick={() => cancelAppointment(ap.id)} className="px-3 py-1 rounded-md border">Cancelar</button>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ e Contato */}
        <section id="contato" className="mt-14 grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h4 className="text-xl font-semibold">Perguntas frequentes</h4>
            <details className="mt-3">
              <summary className="cursor-pointer">Preciso de um cartão de vacinação?</summary>
              <p className="mt-2 text-sm text-slate-600">Sim, sempre traga o cartão quando possível para registrar vacinas e atualizações.</p>
            </details>
            <details className="mt-3">
              <summary className="cursor-pointer">Aceitam emergências?</summary>
              <p className="mt-2 text-sm text-slate-600">Sim — veja nosso horário de plantão na recepção. Se for emergência grave, ligue antes de vir.</p>
            </details>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h4 className="text-xl font-semibold">Contato</h4>
            <p className="text-sm text-slate-600 mt-2">Telefone: (00) 0000-0000 • Endereço: Rua Exemplo, 123 • Email: contato@vetconsulta.com</p>

            <form className="mt-4 space-y-3" onSubmit={(e)=>{e.preventDefault(); alert('Mensagem enviada (simulada)')}}>
              <label className="block">
                <span className="text-xs text-slate-600">Seu nome</span>
                <input className="mt-1 w-full rounded-md border px-3 py-2" />
              </label>
              <label className="block">
                <span className="text-xs text-slate-600">Mensagem</span>
                <textarea className="mt-1 w-full rounded-md border px-3 py-2" rows={3} />
              </label>
              <div className="flex justify-end">
                <button className="rounded-xl px-4 py-2 bg-emerald-600 text-white">Enviar</button>
              </div>
            </form>
          </div>
        </section>

        {/* Rodapé */}
        <footer className="mt-16 py-8 text-sm text-slate-600">
          <div className="border-t pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>© {new Date().getFullYear()} Clínica VetConsulta. Todos os direitos reservados.</div>
            <div>Política de privacidade • Termos • Atendimento: contato@vetconsulta.com</div>
          </div>
        </footer>
      </main>
    </div>
  );
}
