/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  User, 
  Mail, 
  Lock, 
  AlertCircle, 
  Sparkles, 
  UserPlus, 
  Phone, 
  MapPin, 
  Calendar, 
  CreditCard, 
  ClipboardList 
} from 'lucide-react';
import { UserProfile, Member } from '../../types';

interface LoginProps {
  users: UserProfile[];
  onLoginSuccess: (user: UserProfile) => void;
  onBackToSite: () => void;
  onRegisterMember: (member: Omit<Member, 'id' | 'status'>) => void;
}

export default function Login({ users, onLoginSuccess, onBackToSite, onRegisterMember }: LoginProps) {
  const [loginName, setLoginName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoverySuccess, setRecoverySuccess] = useState(false);

  const [registerMode, setRegisterMode] = useState(false);
  const [registrationForm, setRegistrationForm] = useState({
    name: '',
    cpf: '',
    rg: '',
    birthDate: '',
    phone: '',
    email: '',
    address: '',
    role: 'Médium de Corrente',
    notes: '',
    photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150&h=150'
  });
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!registrationForm.name) {
      setError('Por favor, informe seu Nome Completo.');
      return;
    }
    if (!registrationForm.cpf) {
      setError('Por favor, informe seu CPF.');
      return;
    }

    onRegisterMember({
      ...registrationForm,
      entryDate: new Date().toISOString().split('T')[0],
      permissions: []
    });

    setRegistrationSuccess(true);
    // Reset registration form
    setRegistrationForm({
      name: '',
      cpf: '',
      rg: '',
      birthDate: '',
      phone: '',
      email: '',
      address: '',
      role: 'Médium de Corrente',
      notes: '',
      photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150&h=150'
    });

    setTimeout(() => {
      setRegistrationSuccess(false);
      setRegisterMode(false);
    }, 5000);
  };

  const handleQuickFill = (userLogin: string, userPass: string) => {
    setLoginName(userLogin);
    setPassword(userPass);
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!loginName || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    // Match login, name, or email against the existing user list (trimmed & case-insensitive).
    const matchedUser = users.find(u => {
      const input = loginName.trim().toLowerCase();
      return (u.login && u.login.toLowerCase() === input) ||
             (u.name && u.name.toLowerCase() === input) ||
             (u.email && u.email.toLowerCase() === input);
    });

    if (matchedUser) {
      const correctPassword = matchedUser.password || '123456';
      if (password === correctPassword) {
        onLoginSuccess(matchedUser);
      } else {
        setError('Senha incorreta para este usuário.');
      }
    } else {
      setError('Nome de usuário (login), e-mail ou nome não cadastrado na base de dados.');
    }
  };

  const handleRecoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryEmail) return;
    setRecoverySuccess(true);
    setTimeout(() => {
      setRecoverySuccess(false);
      setRecoveryMode(false);
      setRecoveryEmail('');
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center p-4 relative font-sans">
      {/* Decorative stars / glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-medium/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-medium/5 rounded-full blur-3xl"></div>

      {/* Floating Header back to site */}
      <div className="absolute top-6 left-6">
        <button 
          onClick={onBackToSite}
          className="text-gray-400 hover:text-white font-semibold text-xs uppercase tracking-widest flex items-center gap-1 bg-white/5 border border-white/10 px-4 py-2 rounded-full cursor-pointer transition-colors"
        >
          ← Voltar para o Site
        </button>
      </div>

      <div className={`relative w-full ${registerMode ? 'max-w-2xl' : 'max-w-md'} bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-2xl transition-all duration-300`}>
        <div className="text-center mb-8">
          <div className="inline-flex h-14 w-14 bg-brand-medium/20 text-brand-medium rounded-full items-center justify-center mb-4">
            {registerMode ? <UserPlus size={32} /> : <ShieldCheck size={32} />}
          </div>
          <h2 className="font-title text-2xl font-bold text-white tracking-wider">
            {registerMode ? 'Solicitar Cadastro' : 'Ogum Naruê'}
          </h2>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">
            {registerMode ? 'Formulário de Ingresso de Médium' : 'Painel Administrativo da Casa'}
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-300 p-4 rounded-xl text-xs flex items-start gap-2.5 mb-6">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {registerMode ? (
          <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-4 text-xs text-white">
            {registrationSuccess ? (
              <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 p-6 rounded-xl flex flex-col items-center justify-center text-center gap-3 animate-fade-in w-full">
                <Sparkles size={36} className="text-emerald-400" />
                <h4 className="font-title text-base font-bold text-white">Solicitação de Cadastro Enviada!</h4>
                <p className="text-xs leading-relaxed text-gray-300">
                  Sua solicitação de cadastro foi recebida com sucesso.
                </p>
                <p className="text-xs leading-relaxed text-gray-300">
                  Ela será analisada e aprovada pelo <strong>Presidente</strong> ou pelo <strong>Secretário</strong> do terreiro.
                </p>
                <p className="text-[10px] text-gray-400 mt-2 font-semibold animate-pulse">
                  Retornando ao login...
                </p>
              </div>
            ) : (
              <>
                <p className="text-gray-300 text-xs leading-relaxed text-center mb-2">
                  Preencha seus dados cadastrais. Após o envio, a diretoria avaliará seu ingresso na corrente.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1.5">
                      Nome Completo *
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                        <User size={14} />
                      </span>
                      <input 
                        type="text"
                        required
                        value={registrationForm.name}
                        onChange={(e) => setRegistrationForm({ ...registrationForm, name: e.target.value })}
                        placeholder="Nome completo do irmão"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-brand-medium/80 focus:ring-1 focus:ring-brand-medium/80 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1.5">
                      Função na Casa / Pretendida *
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                        <ClipboardList size={14} />
                      </span>
                      <input 
                        type="text"
                        required
                        value={registrationForm.role}
                        onChange={(e) => setRegistrationForm({ ...registrationForm, role: e.target.value })}
                        placeholder="Ex: Médium, Ogã, Cambone..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-brand-medium/80 focus:ring-1 focus:ring-brand-medium/80 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1.5">
                      CPF *
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                        <CreditCard size={14} />
                      </span>
                      <input 
                        type="text"
                        required
                        value={registrationForm.cpf}
                        onChange={(e) => setRegistrationForm({ ...registrationForm, cpf: e.target.value })}
                        placeholder="000.000.000-00"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-brand-medium/80 focus:ring-1 focus:ring-brand-medium/80 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1.5">
                      RG
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                        <CreditCard size={14} />
                      </span>
                      <input 
                        type="text"
                        value={registrationForm.rg}
                        onChange={(e) => setRegistrationForm({ ...registrationForm, rg: e.target.value })}
                        placeholder="00.000.000-0"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-brand-medium/80 focus:ring-1 focus:ring-brand-medium/80 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1.5">
                      Nascimento
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                        <Calendar size={14} />
                      </span>
                      <input 
                        type="date"
                        value={registrationForm.birthDate}
                        onChange={(e) => setRegistrationForm({ ...registrationForm, birthDate: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-brand-medium/80 focus:ring-1 focus:ring-brand-medium/80 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1.5">
                      WhatsApp / Telefone
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                        <Phone size={14} />
                      </span>
                      <input 
                        type="text"
                        value={registrationForm.phone}
                        onChange={(e) => setRegistrationForm({ ...registrationForm, phone: e.target.value })}
                        placeholder="(00) 00000-0000"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-brand-medium/80 focus:ring-1 focus:ring-brand-medium/80 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1.5">
                      E-mail
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                        <Mail size={14} />
                      </span>
                      <input 
                        type="email"
                        value={registrationForm.email}
                        onChange={(e) => setRegistrationForm({ ...registrationForm, email: e.target.value })}
                        placeholder="seuemail@exemplo.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-brand-medium/80 focus:ring-1 focus:ring-brand-medium/80 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1.5">
                    Endereço Completo
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                      <MapPin size={14} />
                    </span>
                    <input 
                      type="text"
                      value={registrationForm.address}
                      onChange={(e) => setRegistrationForm({ ...registrationForm, address: e.target.value })}
                      placeholder="Rua, número, complemento, bairro, cidade - UF"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-brand-medium/80 focus:ring-1 focus:ring-brand-medium/80 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1.5">
                    Mensagem / Observações (Opcional)
                  </label>
                  <textarea 
                    value={registrationForm.notes}
                    onChange={(e) => setRegistrationForm({ ...registrationForm, notes: e.target.value })}
                    placeholder="Já possuo desenvolvimento, vim de outra casa, etc."
                    rows={2}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-medium/80 focus:ring-1 focus:ring-brand-medium/80 transition-colors resize-none"
                  />
                </div>

                <div className="flex gap-3 mt-4">
                  <button 
                    type="submit"
                    className="flex-1 bg-brand-medium hover:bg-brand-medium/95 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl cursor-pointer transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-1.5"
                  >
                    <UserPlus size={14} /> Enviar Cadastro
                  </button>
                  <button 
                    type="button"
                    onClick={() => { setRegisterMode(false); setError(''); }}
                    className="bg-white/10 hover:bg-white/15 border border-white/10 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl cursor-pointer transition-all"
                  >
                    Cancelar
                  </button>
                </div>
              </>
            )}
          </form>
        ) : !recoveryMode ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-widest mb-1.5">
                Nome de Usuário (Login)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                  <User size={16} />
                </span>
                <input 
                  type="text"
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  placeholder="ex: admin, secretaria, tesouraria"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-brand-medium/80 focus:ring-1 focus:ring-brand-medium/80 transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-widest">
                  Senha Secreta
                </label>
                <button 
                  type="button"
                  onClick={() => setRecoveryMode(true)}
                  className="text-brand-medium hover:text-sky-300 text-xs font-semibold"
                >
                  Esqueceu a senha?
                </button>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                  <Lock size={16} />
                </span>
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-brand-medium/80 focus:ring-1 focus:ring-brand-medium/80 transition-colors"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="bg-brand-medium hover:bg-brand-medium/90 text-white font-bold text-sm uppercase tracking-wider py-3.5 rounded-xl mt-4 cursor-pointer transition-all shadow-md active:scale-[0.98]"
            >
              Entrar no Painel
            </button>

            <div className="text-center mt-2">
              <button
                type="button"
                onClick={() => { setRegisterMode(true); setError(''); }}
                className="text-brand-medium hover:text-sky-300 text-xs font-semibold cursor-pointer transition-colors bg-transparent border-0 outline-none"
              >
                Não possui cadastro? Solicitar Ingresso de Médium
              </button>
            </div>

            <div className="border-t border-white/10 pt-4 mt-2">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                  Clique para Autopreencher (Contas de Teste)
                </h4>
                <span className="text-[8px] bg-brand-medium/20 text-brand-medium px-1.5 py-0.5 rounded font-bold uppercase">PREVIEW</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg border border-white/5 text-[10px] text-gray-300 flex flex-col gap-1 font-mono">
                {users.map(u => {
                  const correctPassword = u.password || '123456';
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => handleQuickFill(u.login || u.name, correctPassword)}
                      className="text-left w-full hover:bg-white/10 p-1.5 rounded transition-all cursor-pointer flex justify-between items-center group border border-transparent hover:border-white/10"
                    >
                      <div>
                        <span className="text-brand-medium font-bold group-hover:text-white transition-colors">
                          {u.role.split(' ')[0]}:
                        </span>{' '}
                        <span className="text-white font-medium">{u.login || u.name}</span>
                      </div>
                      <div className="text-gray-400 group-hover:text-brand-medium transition-colors">
                        Senha: <span className="font-bold text-gray-200">{correctPassword}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRecoverySubmit} className="flex flex-col gap-5">
            <p className="text-gray-300 text-xs leading-relaxed">
              Insira o e-mail cadastrado. Um link seguro de redefinição de credenciais será enviado para sua caixa de entrada.
            </p>

            {recoverySuccess ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 p-4 rounded-xl text-xs flex items-center gap-2">
                <Sparkles size={16} className="shrink-0" />
                <span>Link enviado! Verifique seu e-mail para continuar.</span>
              </div>
            ) : (
              <div>
                <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-widest mb-1.5">
                  Endereço de E-mail Cadastrado
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                    <Mail size={16} />
                  </span>
                  <input 
                    type="email"
                    value={recoveryEmail}
                    onChange={(e) => setRecoveryEmail(e.target.value)}
                    placeholder="email@narue.com"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-brand-medium/80 focus:ring-1 focus:ring-brand-medium/80 transition-colors"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 mt-4">
              {!recoverySuccess && (
                <button 
                  type="submit"
                  className="bg-brand-medium hover:bg-brand-medium/90 text-white font-bold text-sm uppercase tracking-wider py-3.5 rounded-xl cursor-pointer transition-colors shadow-md"
                >
                  Recuperar Senha
                </button>
              )}
              <button 
                type="button"
                onClick={() => setRecoveryMode(false)}
                className="text-gray-400 hover:text-white text-xs font-semibold py-2 text-center"
              >
                Voltar ao Login
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
