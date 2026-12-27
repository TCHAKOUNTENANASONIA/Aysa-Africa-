import { DOCUMENT } from '@angular/common';
import { Directive, ElementRef, Injectable, OnDestroy, afterNextRender, effect, inject, signal } from '@angular/core';

export type Language = 'fr' | 'en';

const englishText: Record<string, string> = {
  'Logo AYSA AFRICA': 'AYSA AFRICA logo',
  'African Youth for Sustainable Advancement — Organisation dirigée par des jeunes, basée à Yaoundé et présente dans 6 pays africains.': 'African Youth for Sustainable Advancement — a youth-led organization based in Yaoundé and active in 6 African countries.',
  'Navigation': 'Navigation',
  'Accueil': 'Home',
  'Accueil — AYSA AFRICA': 'Home — AYSA AFRICA',
  'À propos': 'About',
  'À propos — AYSA AFRICA': 'About — AYSA AFRICA',
  'Programmes': 'Programs',
  'Programmes — AYSA AFRICA': 'Programs — AYSA AFRICA',
  'Actualités': 'News',
  'Actualités — AYSA AFRICA': 'News — AYSA AFRICA',
  'Contact': 'Contact',
  'Contact — AYSA AFRICA': 'Contact — AYSA AFRICA',
  'Coordonnées': 'Contact details',
  'Adresse : Bastos, Yaoundé, Cameroun': 'Address: Bastos, Yaoundé, Cameroon',
  'Téléphone : +237 653 772 125 / +237 695 905 546': 'Phone: +237 653 772 125 / +237 695 905 546',
  'E-mail : aysaafrica@gmail.com': 'Email: aysaafrica@gmail.com',
  'Lien LinkedIn': 'LinkedIn',
  'Lien Facebook': 'Facebook',
  '© 2026 AYSA AFRICA. Tous droits réservés.': '© 2026 AYSA AFRICA. All rights reserved.',
  'Yaoundé, Cameroun': 'Yaoundé, Cameroon',
  'AYSA AFRICA Accueil': 'AYSA AFRICA home',
  'Navigation principale': 'Main navigation',
  'Sélecteur de langue': 'Language selector',
  'Ouvrir le menu de navigation': 'Open navigation menu',
  'Fermer le menu de navigation': 'Close navigation menu',
  'LinkedIn AYSA AFRICA': 'AYSA AFRICA on LinkedIn',
  'Facebook AYSA AFRICA': 'AYSA AFRICA on Facebook',
  "À propos d'AYSA AFRICA": 'About AYSA AFRICA',
  'Une organisation dirigée par la jeunesse, ancrée dans 6 pays africains': 'A youth-led organization rooted in 6 African countries',
  "Basée à Yaoundé et en cours d'implantation dans 6 pays africains, African Youth for Sustainable Advancement œuvre pour la gouvernance inclusive, la coopération internationale, la durabilité environnementale et l'innovation technologique.": 'Based in Yaoundé and expanding into 6 African countries, African Youth for Sustainable Advancement works to promote inclusive governance, international cooperation, environmental sustainability, and technological innovation.',
  'Jeunes lauréats AYSA AFRICA': 'AYSA AFRICA young award winners',
  'Vision': 'Vision',
  'Une Afrique inclusive, durable et prospère où les jeunes et les communautés façonnent activement la gouvernance et portent des solutions innovantes aux défis de développement.': 'An inclusive, sustainable, and prosperous Africa where young people and communities actively shape governance and drive innovative solutions to development challenges.',
  'Mission': 'Mission',
  'Donner aux jeunes et aux communautés les moyens de participer à la gouvernance, renforcer la coopération internationale, promouvoir la durabilité environnementale et mobiliser la technologie pour un développement inclusif et porté localement.': 'Empower young people and communities to participate in governance, strengthen international cooperation, promote environmental sustainability, and use technology for inclusive, locally led development.',
  '7 Valeurs fondamentales': '7 core values',
  'Intégrité, Inclusivité, Innovation, Collaboration, Excellence, Durabilité et Leadership des jeunes.': 'Integrity, Inclusivity, Innovation, Collaboration, Excellence, Sustainability, and Youth Leadership.',
  'Nos 5 domaines thématiques': 'Our 5 thematic areas',
  '1. Gouvernance inclusive': '1. Inclusive governance',
  'Production de données locales et dialogue direct avec les collectivités territoriales décentralisées.': 'Producing local data and engaging directly with decentralized local authorities.',
  '2. Diplomatie & coopération internationale': '2. Diplomacy & international cooperation',
  'Diplomatie économique, territoriale et culturelle en lien avec les ambassades et institutions.': 'Economic, territorial, and cultural diplomacy in collaboration with embassies and institutions.',
  '3. Environnement & action climatique': '3. Environment & climate action',
  'Sensibilisation, plaidoyer et projets citoyens pour la durabilité écologique au Cameroun.': 'Awareness-raising, advocacy, and community projects for environmental sustainability in Cameroon.',
  '4. Technologie & Intelligence Artificielle': '4. Technology & Artificial Intelligence',
  'Outils numériques, données spatiales et IA au service de la gouvernance et du développement local.': 'Digital tools, spatial data, and AI for governance and local development.',
  '5. Consolidation de la paix et droits humains': '5. Peacebuilding and human rights',
  'Promotion du dialogue communautaire, de la cohésion sociale et des droits fondamentaux portés par la jeunesse.': 'Promoting community dialogue, social cohesion, and youth-led advocacy for fundamental rights.',
  'Notre approche en 4 principes': 'Our approach: 4 principles',
  '1. Leadership des jeunes': '1. Youth leadership',
  'Les jeunes conçoivent et pilotent les solutions.': 'Young people design and lead solutions.',
  '2. Appropriation communautaire': '2. Community ownership',
  'Ancrage dans les réalités locales des quartiers.': 'Grounded in the local realities of each community.',
  '3. Action fondée sur les preuves': '3. Evidence-based action',
  'Décisions appuyées par des données de terrain vérifiées.': 'Decisions backed by verified field data.',
  '4. Partenariats stratégiques': '4. Strategic partnerships',
  'Coopération avec mairies, ministères et bailleurs.': 'Cooperation with local councils, ministries, and development partners.',
  'Notre parcours 2026': 'Our 2026 journey',
  '1er août 2026': '1 August 2026',
  'Lancement de Map4Change à la FES Bastos': 'Map4Change launch at FES Bastos',
  '160+ participants réunis à Yaoundé pour lancer la formation de 70 jeunes leaders et 13 équipes dans 4 villes.': 'More than 160 participants gathered in Yaoundé to launch training for 70 young leaders and 13 teams across 4 cities.',
  'Clôture Map4Change & Notes de politique': 'Map4Change closing & policy briefs',
  '12 septembre 2026': '12 September 2026',
  'Restitution publique des données de terrain et remise de policy briefs aux autorités locales (300+ participants cumulés).': 'Public presentation of field data and delivery of policy briefs to local authorities (300+ participants overall).',
  'Grande Finale Aysa Talk': 'Aysa Talk Grand Final',
  '5 décembre 2026': '5 December 2026',
  "15 finalistes retenus sur 60 candidats en compétition d'art oratoire, avec 3 gagnants récompensés.": '15 finalists selected from 60 public-speaking contestants, with 3 winners receiving awards.',
  'Ibrahim Garba, Fondateur et CEO': 'Ibrahim Garba, Founder and CEO',
  'Mot du CEO': 'A message from the CEO',
  "« La jeunesse africaine n'attend pas l'avenir : elle le conçoit aujourd'hui par la donnée, la diplomatie et l'action locale. »": '“African youth are not waiting for the future: they are shaping it today through data, diplomacy, and local action.”',
  'Ibrahim Garba, Fondateur & CEO': 'Ibrahim Garba, Founder & CEO',
  "Galerie d'événements": 'Event gallery',
  'Moments clés en images': 'Key moments in pictures',
  '← Défilement continu droite → gauche': '← Continuous right-to-left scroll',
  'Événement AYSA AFRICA': 'AYSA AFRICA event',
  "Galerie d'événements AYSA AFRICA": 'AYSA AFRICA event gallery',
  'Jeunesse & Développement Durable': 'Youth & Sustainable Development',
  "La jeunesse africaine au cœur de la gouvernance, de la diplomatie et de l'IA": 'African youth at the heart of governance, diplomacy, and AI',
  'AYSA AFRICA mobilise et forme une nouvelle génération de leaders camerounais capables de transformer les données locales, le dialogue diplomatique et les technologies émergentes en progrès durable.': 'AYSA AFRICA mobilizes and trains a new generation of Cameroonian leaders to turn local data, diplomatic dialogue, and emerging technologies into sustainable progress.',
  'Découvrir nos programmes': 'Explore our programs',
  'Nous contacter': 'Contact us',
  "Jeunes lauréats d'AYSA AFRICA avec leurs certificats devant la bannière de l'organisation à Yaoundé": 'AYSA AFRICA award winners holding their certificates in front of the organization’s banner in Yaoundé',
  'Cohorte Aysa Talk · Yaoundé': 'Aysa Talk cohort · Yaoundé',
  'Nos jeunes leaders sur le terrain': 'Our young leaders in the field',
  'Remise de certificats Map4Change': 'Map4Change certificate ceremony',
  '1 · Lancement Map4Change · 1er août 2026': '1 · Map4Change launch · 1 August 2026',
  'Lauréats AYSA AFRICA Yaoundé': 'AYSA AFRICA award winners in Yaoundé',
  '2 · Descente terrain · Août 2026': '2 · Field visit · August 2026',
  'Atelier données territoriales': 'Local data workshop',
  '3 · Atelier Gouvernance · Septembre 2026': '3 · Governance workshop · September 2026',
  'Sélection Aysa Talk': 'Aysa Talk selection',
  '4 · Demi-finale Aysa Talk · 2026': '4 · Aysa Talk semi-final · 2026',
  'Conférence Entrepreneuriat': 'Entrepreneurship conference',
  '5 · Conférence Business Planning · 2026': '5 · Business planning conference · 2026',
  'Forum Jeunesse et Diplomatie': 'Youth and diplomacy forum',
  '6 · Dialogue Diplomatique · [À CONFIRMER]': '6 · Diplomatic dialogue · [TO BE CONFIRMED]',
  'Lauréats Yaoundé': 'Yaoundé award winners',
  '7 · Clôture Cohorte 1 · 2026': '7 · Cohort 1 closing · 2026',
  'Rencontre Partenaires': 'Partner meeting',
  '8 · Rencontre Institutionnelle · 2026': '8 · Institutional meeting · 2026',
  "Chiffres clés de l'organisation": 'Organization at a glance',
  '1. Jeunes leaders formés (Map4Change 2026)': '1. Young leaders trained (Map4Change 2026)',
  '2. Équipes terrain · 4 villes (Yaoundé, Bamenda, Buea, Douala)': '2. Field teams · 4 cities (Yaoundé, Bamenda, Buea, Douala)',
  '3. Finalistes Aysa Talk (60 candidats · 3 gagnants)': '3. Aysa Talk finalists (60 candidates · 3 winners)',
  '4. Participants aux cérémonies (6 pays africains)': '4. Ceremony participants (6 African countries)',
  '04 · Identité, Vision & Mission': '04 · Identity, vision & mission',
  'Qui est AYSA AFRICA ?': 'Who is AYSA AFRICA?',
  "Basée à Yaoundé et en cours d'implantation dans 6 pays africains, AYSA AFRICA (African Youth for Sustainable Advancement) est une organisation dirigée par des jeunes, engagée pour la gouvernance inclusive, la coopération internationale, la durabilité environnementale et l'innovation technologique.": 'Based in Yaoundé and expanding into 6 African countries, AYSA AFRICA (African Youth for Sustainable Advancement) is a youth-led organization committed to inclusive governance, international cooperation, environmental sustainability, and technological innovation.',
  'Notre Vision': 'Our vision',
  'Notre Mission': 'Our mission',
  'Nos 7 Valeurs': 'Our 7 values',
  '05 · Programmes phares': '05 · Featured programs',
  "Nos 4 programmes d'action": 'Our 4 action programs',
  'Voir tous les programmes →': 'View all programs →',
  '70 jeunes leaders (17–35 ans), 13 équipes dans 4 villes (Yaoundé, Bamenda, Buea, Douala). Lancement 1er août et clôture 12 sept. 2026 à Yaoundé.': '70 young leaders (ages 17–35), 13 teams in 4 cities (Yaoundé, Bamenda, Buea, Douala). Launched on 1 August and concluded on 12 September 2026 in Yaoundé.',
  "Compétition d'art oratoire sur le développement durable : 60 candidats, 15 finalistes et 3 gagnants. Finale le 5 décembre 2026.": 'A public-speaking competition on sustainable development: 60 candidates, 15 finalists, and 3 winners. Final on 5 December 2026.',
  'Sommet National de la Diplomatie': 'National Diplomacy Summit',
  'Dialogue entre jeunesse, ambassades, banques et entreprises sur la diplomatie économique, territoriale et culturelle.': 'Dialogue between young people, embassies, banks, and businesses on economic, territorial, and cultural diplomacy.',
  'Conférences & Formations': 'Conferences & training',
  'Ateliers pratiques en business planning, entrepreneuriat, IA et gouvernance locale pour jeunes porteurs de projets.': 'Practical workshops in business planning, entrepreneurship, AI, and local governance for young project leaders.',
  "Ibrahim Garba, Fondateur et CEO d'AYSA AFRICA": 'Ibrahim Garba, Founder and CEO of AYSA AFRICA',
  '06 · Mot du CEO': '06 · A message from the CEO',
  '07 · Evénement récent · 5 décembre 2026': '07 · Recent event · 5 December 2026',
  "Grande Finale d'Aysa Talk 2026": 'Aysa Talk 2026 Grand Final',
  '15 finalistes issus de 60 candidats prennent la parole sur le développement durable pour désigner 3 gagnants.': '15 finalists selected from 60 candidates speak on sustainable development, with 3 winners to be chosen.',
  "Découvrir l'événement": 'Discover the event',
  'Dernières actualités': 'Latest news',
  'Toutes les actualités →': 'All news →',
  'Lancement et clôture de Map4Change à Yaoundé': 'Map4Change launch and closing in Yaoundé',
  '7.1 · 1er août – 12 sept. 2026 · 4 villes': '7.1 · 1 August – 12 September 2026 · 4 cities',
  'Map4Change 2026 : 70 jeunes leaders diplômés': 'Map4Change 2026: 70 young leaders graduate',
  'Lancé à la FES Bastos (160+ participants), le programme a déployé 13 équipes à Yaoundé, Bamenda, Buea et Douala, avec remise de notes de politique le 12 septembre.': 'Launched at FES Bastos (160+ participants), the program deployed 13 teams in Yaoundé, Bamenda, Buea, and Douala. Policy briefs were presented on 12 September.',
  'Sélection des 15 finalistes Aysa Talk': 'Selection of the 15 Aysa Talk finalists',
  '7.2 · Novembre 2026 · Yaoundé': '7.2 · November 2026 · Yaoundé',
  'Aysa Talk : 15 finalistes sur 60 candidats': 'Aysa Talk: 15 finalists from 60 candidates',
  'Parmi 60 jeunes orateurs en lice, 15 finalistes ont été retenus pour la grande finale du 5 décembre qui couronnera 3 gagnants.': 'Of 60 young speakers, 15 finalists were selected for the 5 December grand final, where 3 winners will be named.',
  'Préparation du Sommet national de la diplomatie': 'Preparing the National Diplomacy Summit',
  '7.3 · [DATE À CONFIRMER]': '7.3 · [DATE TO BE CONFIRMED]',
  'Cap sur le Sommet national de la diplomatie': 'Looking ahead to the National Diplomacy Summit',
  'Dialogue ouvert entre jeunesse, ambassades, banques et entreprises sur la diplomatie économique et culturelle.': 'Open dialogue between young people, embassies, banks, and businesses on economic and cultural diplomacy.',
  '08 · Partenaires': '08 · Partners',
  'Partenaires & Institutions': 'Partners & institutions',
  "Institutions et partenaires engagés aux côtés d'AYSA AFRICA": 'Institutions and partners working alongside AYSA AFRICA',
  '1 · Mairie de Yaoundé VI': '1 · Yaoundé VI Council',
  '2 · Banque mondiale': '2 · World Bank',
  '5 · Partenaires locaux & société civile': '5 · Local partners & civil society',
  '09 · Devenir partenaire': '09 · Become a partner',
  "Construisons ensemble l'impact de demain": 'Let’s build tomorrow’s impact together',
  "Ambassades, collectivités, entreprises ou institutions : associez votre expertise aux programmes d'AYSA AFRICA.": 'Embassies, local authorities, businesses, and institutions: bring your expertise to AYSA AFRICA’s programs.',
  'Devenir partenaire': 'Become a partner',
  "Actualités d'AYSA AFRICA": 'AYSA AFRICA news',
  'Suivez nos cohortes, compétitions et rencontres institutionnelles à Yaoundé.': 'Follow our cohorts, competitions, and institutional meetings in Yaoundé.',
  'Lancement de Map4Change': 'Map4Change launch',
  '1er août – 12 sept. 2026 · 4 villes': '1 August – 12 September 2026 · 4 cities',
  'Map4Change 2026 : 70 jeunes leaders et 13 équipes déployées': 'Map4Change 2026: 70 young leaders and 13 teams deployed',
  'Lancé à la FES Bastos (160+ participants), le programme a couvert Yaoundé, Bamenda, Buea et Douala avant la remise des notes de politique le 12 septembre.': 'Launched at FES Bastos (160+ participants), the program reached Yaoundé, Bamenda, Buea, and Douala before policy briefs were presented on 12 September.',
  "Lire l'article →": 'Read the story →',
  'Aysa Talk': 'Aysa Talk',
  '5 décembre 2026 · Yaoundé': '5 December 2026 · Yaoundé',
  'Les 15 finalistes retenus parmi 60 participants se préparent à défendre leur vision du développement durable pour désigner 3 gagnants.': 'The 15 finalists selected from 60 participants are preparing to present their vision for sustainable development, with 3 winners to be chosen.',
  'Sommet diplomatie': 'Diplomacy Summit',
  '2026 · Cameroun': '2026 · Cameroon',
  'Sommet national de la diplomatie : préparatifs': 'National Diplomacy Summit: preparations',
  'Rassembler jeunes leaders, banques, entreprises et ambassades autour de la diplomatie économique.': 'Bringing young leaders, banks, businesses, and embassies together around economic diplomacy.',
  'Retour aux actualités': 'Back to news',
  '1er août – 12 sept. 2026 · Yaoundé, Bamenda, Buea & Douala': '1 August – 12 September 2026 · Yaoundé, Bamenda, Buea & Douala',
  'Clôture de Map4Change 2026 : 70 jeunes leaders forment 13 équipes de terrain': 'Map4Change 2026 closes: 70 young leaders form 13 field teams',
  'Cohorte Map4Change': 'Map4Change cohort',
  'Lancé le 1er août 2026 à la Friedrich-Ebert-Stiftung (FES) à Bastos, Yaoundé devant plus de 160 participants, le programme MAP4CHANGE a réuni 70 jeunes leaders âgés de 17 à 35 ans.': 'Launched on 1 August 2026 at the Friedrich-Ebert-Stiftung (FES) in Bastos, Yaoundé, before more than 160 participants, MAP4CHANGE brought together 70 young leaders aged 17 to 35.',
  'Formés à travers cinq modules (innovation sociale, IA & gouvernance locale, cartographie spatiale, leadership serviteur et intégrité des données), les participants ont formé 13 équipes de terrain déployées à Yaoundé, Bamenda, Buea et Douala.': 'After five training modules (social innovation, AI and local governance, spatial mapping, servant leadership, and data integrity), participants formed 13 field teams deployed in Yaoundé, Bamenda, Buea, and Douala.',
  'Lors de la cérémonie de clôture du 12 septembre 2026 à Yaoundé (300+ participants cumulés), les résultats ont été présentés sous forme de notes de politique (policy briefs) soumises aux autorités locales, avec le soutien de la Mairie de Yaoundé VI, de la Banque mondiale, du MINJEC et de la FES.': 'At the closing ceremony in Yaoundé on 12 September 2026 (300+ participants overall), results were presented as policy briefs submitted to local authorities, with support from Yaoundé VI Council, the World Bank, MINJEC, and FES.',
  'Partenariats institutionnels, ambassades, médias ou candidatures aux programmes.': 'Institutional partnerships, embassies, media inquiries, or program applications.',
  "Votre message a bien été envoyé à l'équipe d'AYSA AFRICA.": 'Your message has been sent to the AYSA AFRICA team.',
  'Le nom et le message sont obligatoires.': 'Name and message are required.',
  "Le message n'a pas pu être envoyé. Réessayez plus tard ou écrivez à aysaafrica@gmail.com.": 'The message could not be sent. Please try again later or email aysaafrica@gmail.com.',
  'Envoi en cours...': 'Sending...',
  'Nom complet': 'Full name',
  'Ex. Aminata Ngono': 'e.g. Aminata Ngono',
  'Adresse e-mail': 'Email address',
  'nom@organisation.org': 'name@organization.org',
  'Veuillez saisir une adresse e-mail valide.': 'Please enter a valid email address.',
  'Organisation / Ambassade': 'Organization / Embassy',
  'Ex. Commune de Yaoundé IV': 'e.g. Yaoundé IV Council',
  'Message': 'Message',
  "Précisez l'objet de votre prise de contact...": 'Please tell us why you are getting in touch...',
  'Envoyer le message': 'Send message',
  'Coordonnées officielles': 'Official contact details',
  'Siège à Yaoundé': 'Head office in Yaoundé',
  'Bastos, Yaoundé, Cameroun': 'Bastos, Yaoundé, Cameroon',
  'LinkedIn [URL À REMPLACER]': 'LinkedIn [URL TO BE REPLACED]',
  'Facebook [URL À REMPLACER]': 'Facebook [URL TO BE REPLACED]',
  'Carte — Quartier Bastos, Yaoundé': 'Map — Bastos neighborhood, Yaoundé',
  'Carte de Bastos, Yaoundé': 'Map of Bastos, Yaoundé',
  'Emplacement carte interactive [À REMPLACER]': 'Interactive map location [TO BE REPLACED]',
  'Nos programmes': 'Our programs',
  'Quatre piliers pour agir': 'Four pillars for action',
  'Chaque programme combine formation rigoureuse, mise en pratique sur le terrain et dialogue direct avec les institutions.': 'Each program combines rigorous training, practical fieldwork, and direct dialogue with institutions.',
  '1. MAP4 ForChange': '1. MAP4CHANGE',
  '2. Aysa Talk': '2. Aysa Talk',
  '3. Conférences': '3. Conferences',
  '4. Sommet diplomatie': '4. Diplomacy Summit',
  '1er août – 12 septembre 2026 · 4 villes': '1 August – 12 September 2026 · 4 cities',
  'MAP4CHANGE — Cartographier les communautés. Impulser le changement.': 'MAP4CHANGE — Map communities. Drive change.',
  'Objectif': 'Objective',
  '5 modules (innovation sociale, IA & gouvernance, cartographie spatiale, leadership serviteur, intégrité des données).': '5 modules (social innovation, AI and governance, spatial mapping, servant leadership, and data integrity).',
  'Public & Déploiement': 'Participants & rollout',
  '70 jeunes leaders (17–35 ans) répartis en 13 équipes à Yaoundé, Bamenda, Buea et Douala.': '70 young leaders (ages 17–35) in 13 teams across Yaoundé, Bamenda, Buea, and Douala.',
  'Déroulé & Impact': 'Activities & impact',
  'Lancement FES Bastos (160+ participants), 4 axes terrain, clôture le 12 sept. et remise de policy briefs.': 'Launch at FES Bastos (160+ participants), fieldwork across 4 themes, closing on 12 September, and presentation of policy briefs.',
  'Les 13 équipes ont cartographié quatre enjeux locaux (environnement & déchets, infrastructures & drainage, santé communautaire, éducation) en partenariat avec la Mairie de Yaoundé VI, la Banque mondiale, le MINJEC et la Friedrich-Ebert-Stiftung (FES).': 'The 13 teams mapped four local issues (environment and waste, infrastructure and drainage, community health, and education) in partnership with Yaoundé VI Council, the World Bank, MINJEC, and the Friedrich-Ebert-Stiftung (FES).',
  "En savoir plus / S'inscrire": 'Learn more / Register',
  'Lauréats MAP4CHANGE': 'MAP4CHANGE award winners',
  'Finale le 5 décembre 2026': 'Final on 5 December 2026',
  "Plaider pour le développement durable par l'art oratoire.": 'Advocating for sustainable development through public speaking.',
  'Public': 'Audience',
  '60 candidats : étudiants, jeunes leaders, professionnels et grand public.': '60 candidates: students, young leaders, professionals, and members of the public.',
  'Déroulé': 'Format',
  'Sélections sur 60 candidats, 15 finalistes en finale, 3 gagnants récompensés.': '60 candidates compete in the selection rounds; 15 finalists reach the final, and 3 winners receive awards.',
  '15 finalistes sélectionnés parmi 60 candidats, pour couronner 3 gagnants autour des Objectifs de Développement Durable.': '15 finalists selected from 60 candidates compete for 3 awards focused on the Sustainable Development Goals.',
  'Conférences et Formations': 'Conferences and training',
  'Structurer des projets entrepreneuriaux viables (business planning, IA et gouvernance).': 'Developing viable business projects (business planning, AI, and governance).',
  'Jeunes entrepreneurs, étudiants et porteurs de projets.': 'Young entrepreneurs, students, and project leaders.',
  'Conférences thématiques et ateliers pratiques.': 'Thematic conferences and practical workshops.',
  'Sommet national de la diplomatie': 'National Diplomacy Summit',
  'Promouvoir la diplomatie économique, territoriale et culturelle et le rôle de la jeunesse camerounaise.': 'Promoting economic, territorial, and cultural diplomacy and the role of Cameroonian youth.',
  'Jeunes leaders, banques, entreprises et ambassades.': 'Young leaders, banks, businesses, and embassies.',
  'Tables rondes institutionnelles et réseautage.': 'Institutional roundtables and networking.',
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly current = signal<Language>('fr');
  private readonly document = inject(DOCUMENT);

  constructor() {
    this.document.documentElement.lang = this.current();
  }

  setLanguage(language: Language): void {
    this.current.set(language);
    this.document.documentElement.lang = language;
  }

  translate(text: string): string {
    return englishText[text] ?? text;
  }

  restore(text: string): string {
    return Object.entries(englishText).find(([, translation]) => translation === text)?.[0] ?? text;
  }
}

@Directive({ selector: '[appTranslateContent]', standalone: true })
export class TranslateContentDirective implements OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;
  private readonly language = inject(LanguageService);
  private readonly originalText = new WeakMap<Text, string>();
  private readonly originalAttributes = new WeakMap<Element, Map<string, string>>();
  private observer?: MutationObserver;

  constructor() {
    afterNextRender(() => {
      const Observer = this.host.ownerDocument.defaultView?.MutationObserver;
      if (Observer) {
        const observer = new Observer(() => this.translateContent());
        observer.observe(this.host, { childList: true, subtree: true });
        this.observer = observer;
      }
      this.translateContent();
    });
    effect(() => {
      this.language.current();
      this.translateContent();
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private translateContent(): void {
    const language = this.language.current();
    const title = this.host.ownerDocument.title;
    this.host.ownerDocument.title = language === 'en' ? this.language.translate(title) : this.language.restore(title);
    const walker = this.host.ownerDocument.createTreeWalker(this.host, NodeFilter.SHOW_TEXT);
    let node: Node | null;

    while ((node = walker.nextNode())) {
      const textNode = node as Text;
      if (!this.originalText.has(textNode)) {
        this.originalText.set(textNode, textNode.data);
      }

      const original = this.originalText.get(textNode) ?? textNode.data;
      textNode.data = language === 'en' ? this.translatePreservingWhitespace(original) : original;
    }

    for (const element of this.host.querySelectorAll('[alt], [title], [aria-label], [placeholder]')) {
      let original = this.originalAttributes.get(element);
      if (!original) {
        original = new Map<string, string>();
        this.originalAttributes.set(element, original);
      }

      for (const attribute of ['alt', 'title', 'aria-label', 'placeholder']) {
        const value = element.getAttribute(attribute);
        if (value === null) continue;
        if (!original.has(attribute)) original.set(attribute, value);

        const source = original.get(attribute) ?? value;
        element.setAttribute(attribute, language === 'en' ? this.language.translate(source.trim()) : source);
      }
    }
  }

  private translatePreservingWhitespace(value: string): string {
    const leading = value.match(/^\s*/)?.[0] ?? '';
    const trailing = value.match(/\s*$/)?.[0] ?? '';
    const source = value.trim().replace(/\s+/g, ' ');
    if (!source) return value;
    return `${leading}${this.language.translate(source)}${trailing}`;
  }
}
