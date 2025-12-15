'use client';

import React from 'react';
import {HeartHandshake, Sparkles, Users} from 'lucide-react';

const team = [
  {
    name: 'Jeffrey Basset',
    role: 'Co-créateur & Développeur FullStack',
    linkedin: 'https://www.linkedin.com/in/jeffrey-basset/',
  },
  {
    name: 'Ingrid Mornac',
    role: 'Co-créatrice & Développeuse FullStack',
    linkedin: 'https://www.linkedin.com/in/ingrid-mornac-a01816a1/',
  },
  {
    name: 'Hugo Chilemme',
    role: 'Software Engineer & Hébergeur',
    linkedin: 'https://www.linkedin.com/in/hugo-chilemme/',
  },
];

export default function MerciSection() {
  return (
    <section
      id="remerciements"
      className="py-20 bg-white text-text border-t border-gray-100 scroll-mt-20"
    >
      <div className="container mx-auto px-6 max-w-5xl space-y-10">
        <div className="flex justify-center">
          <span className="inline-block w-16 h-1 rounded-full bg-[var(--color-primary)]/30" />
        </div>
        <div className="text-center space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400">
            Remerciements
          </p>
          <h2 className="text-3xl font-semibold">Une aventure collective</h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Parce que rien d’important ne se réalise seul, Zafira Solidaire souhaite remercier
            celles et ceux qui ont rendu ce site possible.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-[#fff9fb] p-5 shadow-sm">
            <HeartHandshake className="w-7 h-7 text-[var(--color-primary)] mb-3" />
            <h3 className="font-semibold text-lg mb-2">Jeffrey & Ingrid</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Un merci tout particulier à <strong>Jeffrey Basset</strong> et <strong>Ingrid Mornac</strong> pour
              avoir imaginé, conçu et mis en ligne cette plateforme. Vous avez su traduire les valeurs de
              l’association, mettre en lumière ses actions, et représenter au mieux son identité et son histoire.
            </p>
          </div>
          <div className="rounded-xl bg-[#fff9fb] p-5 shadow-sm">
            <Sparkles className="w-7 h-7 text-yellow-500 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Hugo Chilemme</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Merci à <strong>Hugo Chilemme</strong>, Tuteur du projet, dont l’engagement, l’accompagnement
              technique et la mise à disposition des serveurs ont été essentiels à l’aboutissement du site.
            </p>
          </div>
          <div className="rounded-xl bg-[#fff9fb] p-5 shadow-sm">
            <Users className="w-7 h-7 text-blue-500 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Ancelin & Théo</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Merci à <strong>Ancelin Chevallier</strong> et <strong>Théo Dessaigne</strong> pour leurs idées et leur
              participation lors de la conception du projet.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-[0_-3px_0_0_rgba(232,52,140,0.15)_inset]">
          <p className="text-gray-700 leading-relaxed">
            Nous exprimons également notre gratitude envers <strong>Holberton School Toulouse</strong>, qui nous a
            réunis autour de cet appel à projet solidaire.
          </p>
        </div>

        <div className="space-y-6">
          <h3 className="text-center text-xl font-semibold">L’équipe projet</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-xl bg-[#fff9fb] p-5 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <h4 className="text-lg font-semibold mb-1">{member.name}</h4>
                <p className="text-sm text-gray-500 mb-4">{member.role}</p>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-sm text-blue-600 hover:text-blue-500 transition-colors"
                >
                  <span className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                    in
                  </span>
                  Profil LinkedIn
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
