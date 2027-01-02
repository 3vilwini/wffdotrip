import { Language, Country } from '$lib/content/country';

export const indexHeaderLabels = {
	worker: {
		[Language.EN]: 'Worker',
		[Language.FR]: 'Travailleur·se',
		[Language.IT]: 'Lavoratorə',
		[Language.NL]: 'Werknemer'
	},
	employer: {
		[Language.EN]: 'Employer',
		[Language.FR]: 'Employeur',
		[Language.IT]: 'Datorə di lavoro',
		[Language.NL]: 'Werkgever'
	},
	contract: {
		[Language.EN]: 'Contract',
		[Language.FR]: 'Contrat',
		[Language.IT]: 'Contratto',
		[Language.NL]: 'Contract'
	},
	wage: {
		[Language.EN]: 'Wage',
		[Language.FR]: 'Paie',
		[Language.IT]: 'Retribuzione',
		[Language.NL]: 'Loon'
	}
};

export const navMenuItems = {
	aboutTheProject: {
		[Language.EN]: 'About the project',
		[Language.FR]: 'À propos du projet',
		[Language.IT]: 'Il progetto',
		[Language.NL]: 'Over het project'
	},
	privacy: {
		[Language.EN]: 'Privacy & data',
		[Language.FR]: 'Confidentialité & données',
		[Language.IT]: 'Privacy e dati',
		[Language.NL]: 'Privacy & gegevens'
	},
	cost: {
		[Language.EN]: 'How much does this website cost?',
		[Language.FR]: 'Combien coûte cette plateforme ?',
		[Language.IT]: 'Quanto costa questo sito web?',
		[Language.NL]: 'Wat kost deze website?'
	}
};

export const costSummary = {
	[Language.EN]: (fees: number, yearly: number) =>
		`WORKFORFREE.RIP cost ${fees}€ to set up in 2025 and costs ${yearly}€ per year to keep online, including paid and pro-bono labour, a quarterly residency fee, and a suite of free and low-cost tools. It is stewarded on a voluntary basis by the platform’s partners: worker-led collectives who take on general maintenance, contextual adaptation, translation, entry validation and co-financing.`,
	[Language.FR]: (fees: number, yearly: number) =>
		`WORKFORFREE.RIP a coûté ${fees}€ à créer en 2025 et coûte ${yearly}€ par an à maintenir en ligne, ce qui comprend du travail rémunéré et pro bono, une rémunération trimestrielle pour la résidence et une série d’outils gratuits ou peu coûteux. La plateforme est portée bénévolement par ses partenaires : des collectifs de travailleur·euses qui en assurent la maintenance générale, l’adaptation contextuelle, la traduction, la validation des entrées et le cofinancement.`,
	[Language.IT]: (fees: number, yearly: number) =>
		`WORKFORFREE.RIP è costato ${fees}€ per la realizzazione nel 2025 e costa ${yearly}€ all’anno per restare online, compresi il lavoro retribuito e pro bono, un compenso trimestrale per la residenza e una serie di strumenti gratuiti o a basso costo. La piattaforma è curata su base volontaria dai suoi partner: collettivi autogestiti di lavoratorə che si fanno carico della manutenzione generale, dell’adattamento contestuale, della traduzione, della validazione degli invii e del cofinanziamento.`,
	[Language.NL]: (fees: number, yearly: number) =>
		`WORKFORFREE.RIP kostte in 2025 ${fees}€ om op te zetten en kost ${yearly}€ per jaar om online te houden, inclusief betaalde en pro bono arbeid, een vergoeding per kwartaal voor de residentie en een reeks gratis en goedkope tools. De site wordt op vrijwillige basis gedragen door de partners van het platform: collectieven van en door werkers die het algemene onderhoud, de contextuele aanpassing, vertaling, verificatie van inzendingen en medefinanciering op zich nemen.`
};

export const costColumns = [
	{
		[Language.EN]: 'Workers',
		[Language.FR]: 'Travailleur·euses',
		[Language.IT]: 'Lavoratorə',
		[Language.NL]: 'Werkers'
	},
	{
		[Language.EN]: 'Tools',
		[Language.FR]: 'Outils',
		[Language.IT]: 'Strumenti',
		[Language.NL]: 'Tools'
	},
	{
		[Language.EN]: 'Partners',
		[Language.FR]: 'Partenaires',
		[Language.IT]: 'Partner',
		[Language.NL]: 'Partners'
	}
];

export const fieldLabels = {
	country: {
		[Language.EN]: 'Country',
		[Language.FR]: 'Pays',
		[Language.IT]: 'Paese',
		[Language.NL]: 'Land'
	},
	city: {
		[Language.EN]: 'City (optional)',
		[Language.FR]: 'Ville (facultatif)',
		[Language.IT]: 'Città (facoltativo)',
		[Language.NL]: 'Stad (optioneel)'
	},
	year: {
		[Language.EN]: 'Last year worked',
		[Language.FR]: 'Dernière année',
		[Language.IT]: 'Ultimo anno',
		[Language.NL]: 'Laatste werkjaar'
	},
	employerType: {
		[Language.EN]: 'Employer category',
		[Language.FR]: 'Catégorie d’employeur',
		[Language.IT]: 'Tipologia di datorə di lavoro',
		[Language.NL]: 'Werkgever type'
	},
	employerName: {
		[Language.EN]: 'Employer name (optional)',
		[Language.FR]: 'Nom de l’employeur (facultatif)',
		[Language.IT]: 'Nome dellə datorə di lavoro (facoltativo)',
		[Language.NL]: 'Naam werkgever (optioneel)'
	},
	numEmployees: {
		[Language.EN]: '# of employees',
		[Language.FR]: '# d’employé·es',
		[Language.IT]: '# di dipendentə',
		[Language.NL]: '# aantal werknemers'
	},
	contractType: {
		[Language.EN]: 'Contract type',
		[Language.FR]: 'Type de contrat',
		[Language.IT]: 'Tipologia di contratto',
		[Language.NL]: 'Contract type'
	},
	workerStatus: {
		[Language.EN]: {
			[Country.UK]: 'Worker status (UK)',
			[Country.NETHERLANDS]: 'Worker Status (NL)',
			[Country.ITALY]: 'Worker Status (IT)',
			[Country.FRANCE]: 'Worker Status (FR)'
		},
		[Language.FR]: {
			[Country.UK]: 'Statut / régime (UK)',
			[Country.NETHERLANDS]: 'Statut / régime (NL)',
			[Country.ITALY]: 'Statut / régime (IT)',
			[Country.FRANCE]: 'Statut / régime (FR)'
		},
		[Language.IT]: {
			[Country.UK]: 'Status del lavoratorə (UK)',
			[Country.NETHERLANDS]: 'Status del lavoratorə (NL)',
			[Country.ITALY]: 'Status del lavoratorə (IT)',
			[Country.FRANCE]: 'Status del lavoratorɜ (FR)'
		},
		[Language.NL]: {
			[Country.UK]: 'Werknemer status (UK)',
			[Country.NETHERLANDS]: ' Werknemer status (NL)',
			[Country.ITALY]: 'Werknemer status (IT)',
			[Country.FRANCE]: 'Werknemer status (FR)'
		}
	},
	contractLength: {
		[Language.EN]: 'Contract length (optional)',
		[Language.FR]: 'Durée du contrat (facultatif)',
		[Language.IT]: 'Durata del contratto (facoltativo)',
		[Language.NL]: 'Contract duur (optioneel)'
	},
	contractNumHours: {
		[Language.EN]: '# of hours (optional)',
		[Language.FR]: '# d’heures (facultatif)',
		[Language.IT]: '# di ore (facoltativo)',
		[Language.NL]: '# uren (optioneel)'
	},
	perWeek: {
		[Language.EN]: 'hours / week',
		[Language.FR]: 'heures / semaine',
		[Language.IT]: 'ore / settimana',
		[Language.NL]: 'uren / week '
	},
	workerType: {
		[Language.EN]: 'Worker category',
		[Language.FR]: 'Catégorie de travailleur·se',
		[Language.IT]: 'Categoria dellə lavoratorə',
		[Language.NL]: 'Werknemer categorie'
	},
	projectType: {
		[Language.EN]: 'Project type (optional)',
		[Language.FR]: 'Type de projet (facultatif)',
		[Language.IT]: 'Tipologia di progetto (facoltativo)',
		[Language.NL]: 'Project type (optioneel)'
	},
	jobTitle: {
		[Language.EN]: 'Job title (optional)',
		[Language.FR]: 'Intitulé de poste (facultatif)',
		[Language.IT]: 'Titolo di lavoro (facoltativo)',
		[Language.NL]: 'Functietitel (optioneel)'
	},
	jobDetails: {
		[Language.EN]: 'Details (optional)',
		[Language.FR]: 'Détails (facultatif)',
		[Language.IT]: 'Dettagli (facoltativo)',
		[Language.NL]: 'Detail (optioneel)'
	},
	jobExperience: {
		[Language.EN]: 'Experience (optional)',
		[Language.FR]: 'Expérience (facultatif)',
		[Language.IT]: 'Esperienza (facoltativo)',
		[Language.NL]: 'Ervaring (optioneel)'
	},
	jobObtainedVia: {
		[Language.EN]: 'Job obtained via (optional)',
		[Language.FR]: 'Travail obtenu via (facultatif)',
		[Language.IT]: 'Modalità di ottenimento del lavoro (facoltativo)',
		[Language.NL]: 'Baan verkregen via (optioneel)'
	},
	jobObtainedViaView: {
		[Language.EN]: 'Obtained via',
		[Language.FR]: 'Obtenu via',
		[Language.IT]: 'Ottenuto tramite',
		[Language.NL]: 'Verkregen via'
	},
	compensationAmount: {
		[Language.EN]: 'Amount',
		[Language.FR]: 'Montant',
		[Language.IT]: 'Importo',
		[Language.NL]: 'Bedrag'
	},
	compensationPercentage: {
		[Language.EN]: 'Percentage',
		[Language.FR]: 'Pourcentage',
		[Language.IT]: 'Percentuale',
		[Language.NL]: 'Percentage'
	},
	compensationFrequency: {
		[Language.EN]: 'frequency',
		[Language.FR]: 'fréquence',
		[Language.IT]: 'frequenza',
		[Language.NL]: 'frequentie'
	},
	compensationLate: {
		[Language.EN]: 'I was paid late',
		[Language.FR]: 'J’ai été payé·e en retard',
		[Language.IT]: 'Sono statə pagatə in ritardo',
		[Language.NL]: 'Ik werd te laat betaald'
	},
	satisfiedWithCompensation: {
		[Language.EN]: 'I was satisfied with the compensation',
		[Language.FR]: 'La rémunération m’est apparue satisfaisante',
		[Language.IT]: 'Ero soddisfattə del compenso',
		[Language.NL]: 'Ik was tevreden over de vergoeding'
	},
	satisfiedWithConditions: {
		[Language.EN]: 'I was satisfied with the working conditions',
		[Language.FR]: 'Les conditions de travail me sont apparues satisfaisantes',
		[Language.IT]: 'Ero soddisfattə delle condizioni di lavoro',
		[Language.NL]: 'Ik was tevreden over de werkomstandigheden'
	},
	treatedFairly: {
		[Language.EN]: 'I felt fairly treated against my colleagues',
		[Language.FR]: 'Je me suis senti·e traité·e de manière équitable par rapport à mes collègues',
		[Language.IT]: 'Mi sono sentitə trattatə in modo equo rispetto allə miə colleghə',
		[Language.NL]: 'Ik werd gelijkwaardig als mijn collega’s behandeld'
	},
	addlComp: {
		[Language.EN]: 'Additional compensation',
		[Language.FR]: 'Compensations additionelles',
		[Language.IT]: 'Compensi aggiuntivi',
		[Language.NL]: 'Extra vergoeding'
	},
	employees: {
		[Language.EN]: 'employees',
		[Language.FR]: 'employé·es',
		[Language.IT]: 'dipendentə',
		[Language.NL]: 'werknemers'
	},
	yearsOfExperience: {
		[Language.EN]: 'years of experience',
		[Language.FR]: 'années d’expérience',
		[Language.IT]: 'anni di esperienza',
		[Language.NL]: 'jaren ervaring'
	},
	submitAnEntry: {
		[Language.EN]: 'Submit an entry',
		[Language.FR]: 'Partager une rémuneration',
		[Language.IT]: 'Condividere una remunerazione',
		[Language.NL]: 'Een inzending indienen'
	}
};

export const miscLabels = {
	confirmDelete: {
		[Language.EN]: 'Are you sure you want to delete this entry?',
		[Language.FR]: 'Êtes-vous sûr·e de vouloir supprimer cette entrée ?',
		[Language.IT]: 'Sei sicurə di voler eliminare questa voce?',
		[Language.NL]: 'Weet je zeker dat je deze invoer wilt verwijderen?'
	},
	clickAgainToDelete: {
		[Language.EN]: 'Click again to delete permanently',
		[Language.FR]: 'Recliquez pour supprimer définitivement',
		[Language.IT]: 'Clicca di nuovo per eliminare definitivamente',
		[Language.NL]: 'Klik nogmaals om definitief te verwijderen'
	},
	delete: {
		[Language.EN]: 'Delete',
		[Language.FR]: 'Supprimer',
		[Language.IT]: 'Elimina',
		[Language.NL]: 'Verwijderen'
	},
	cancel: {
		[Language.EN]: 'CANCEL',
		[Language.FR]: 'ANNULER',
		[Language.IT]: 'ANNULLA',
		[Language.NL]: 'ANNULEREN'
	},
	//TODO: FILL OUT TRANSLATIONS
	deleteAccount: {
		[Language.EN]: 'Delete account',
		[Language.FR]: 'Supprimer le compte',
		[Language.IT]: 'Elimina account',
		[Language.NL]: 'Account verwijderen'
	},
	confirmDeleteAccount: {
		[Language.EN]: 'Are you sure you want to delete your account? This can’t be undone.',
		[Language.FR]:
			'Êtes-vous sûr·e de vouloir supprimer votre compte ? Cette action est irréversible.',
		[Language.IT]: 'Sei sicurə di voler eliminare il tuo account? Non si può annullare.',
		[Language.NL]:
			'Weet je zeker dat je je account wilt verwijderen? Dit kan niet ongedaan worden gemaakt.'
	},
	deleteAccountKeepsEntries: {
		[Language.EN]:
			'Your entries will stay on the index, with no link to you. If you want them removed, delete them first.',
		[Language.FR]:
			'Vos entrées resteront dans l’index, sans aucun lien avec vous. Si vous souhaitez les retirer, supprimez-les d’abord.',
		[Language.IT]:
			'Le tue segnalazioni resteranno nell’indice, senza alcun collegamento con te. Se vuoi rimuoverle, eliminale prima.',
		[Language.NL]:
			'Je inzendingen blijven in de index staan, zonder koppeling met jou. Wil je ze laten verwijderen, doe dat dan eerst.'
	},
	signOut: {
		[Language.EN]: 'Sign out',
		[Language.FR]: 'Se déconnecter',
		[Language.IT]: 'Esci',
		[Language.NL]: 'Uitloggen'
	},
	//TODO: FILL OUT TRANSLATIONS
	dashboard: {
		[Language.EN]: 'Dashboard',
		[Language.FR]: 'Tableau de bord',
		[Language.IT]: 'Pannello di controllo',
		[Language.NL]: 'Dashboard'
	},
	//TODO: FILL OUT TRANSLATIONS
	edit: {
		[Language.EN]: 'Edit',
		[Language.FR]: 'Modifier',
		[Language.IT]: 'Modifica',
		[Language.NL]: 'Bewerken'
	},
	//TODO: FILL OUT TRANSLATIONS delete entry
	submitEdits: {
		[Language.EN]: 'SUBMIT EDITS',
		[Language.FR]: 'SOUMETTRE LES MODIFICATIONS',
		[Language.IT]: 'INVIA MODIFICHE',
		[Language.NL]: 'WIJZIGINGEN VERZENDEN'
	},
	//TODO: FILL OUT TRANSLATIONS
	yourSubmissions: {
		[Language.EN]: 'Your submissions',
		[Language.FR]: 'Vos rémunérations',
		[Language.IT]: 'Le tue partecipazioni',
		[Language.NL]: 'Je inzendingen'
	},
	//TODO: FILL OUT TRANSLATIONS
	filter: {
		[Language.EN]: 'Filter categories',
		[Language.FR]: 'Filtrer par catégorie',
		[Language.IT]: 'Filtra per categoria',
		[Language.NL]: 'Filter op categorie'
	},
	//TODO: FILL OUT TRANSLATIONS
	filteredResults: {
		[Language.EN]: 'filtered results',
		[Language.FR]: 'résultats filtrés',
		[Language.IT]: 'risultati filtrati',
		[Language.NL]: 'filtered results'
	},
	//TODO: FILL OUT TRANSLATIONS
	search: {
		[Language.EN]: 'Search',
		[Language.FR]: 'Rechercher',
		[Language.IT]: 'Cercare',
		[Language.NL]: 'Zoek'
	},
	//TODO: FILL OUT TRANSLATIONS
	formThanks: {
		[Language.EN]: 'Thanks, your submission has been recorded!',
		[Language.FR]: 'Merci, votre contribution a bien été enregistrée !',
		[Language.IT]: 'Grazie, la tua partecipazione è stata registrata!',
		[Language.NL]: 'Bedankt, je inzending is geregistreerd!'
	},
	//TODO: FILL OUT TRANSLATIONS
	formThanks2: {
		[Language.EN]: 'Thanks for your submissions!',
		[Language.FR]: 'Thanks for your submissions!',
		[Language.IT]: 'Thanks for your submissions!',
		[Language.NL]: 'Thanks for your submissions!'
	},
	//TODO: FILL OUT TRANSLATIONS
	entriesAreManuallyApproved: {
		[Language.EN]:
			'Entries are manually approved before appearing, but your identity remains completely anonymous.',
		[Language.FR]:
			'Les contributions sont approuvées manuellement avant publication, mais votre identité reste totalement anonyme.',
		[Language.IT]:
			'Le partecipazioni vengono approvate manualmente prima della pubblicazione, ma la tua identità rimane completamente anonima.',
		[Language.NL]:
			'Berichten worden handmatig goedgekeurd voordat ze worden weergegeven, maar je identiteit blijft volledig anoniem.'
	},
	//TODO: FILL OUT TRANSLATIONS
	backToIndex: {
		[Language.EN]: 'BACK TO INDEX',
		[Language.FR]: 'RETOUR À L’INDEX',
		[Language.IT]: 'TORNA ALL’INDICE',
		[Language.NL]: 'TERUG NAAR DE INHOUDSOPGAVE'
	},

	backToForm: {
		[Language.EN]: 'Back to form',
		[Language.FR]: 'Retour au formulaire',
		[Language.IT]: 'Torna al modulo',
		[Language.NL]: 'Terug naar het formulier'
	},
	formErrorTitle: {
		[Language.EN]: 'There has been an error submitting the form.',
		[Language.FR]: 'Une erreur est survenue lors de l’envoi du formulaire.',
		[Language.IT]: 'Si è verificato un errore durante l’invio del modulo.',
		[Language.NL]: 'Er is een fout opgetreden bij het verzenden van het formulier.'
	},
	tryAgain: {
		[Language.EN]: 'Try again',
		[Language.FR]: 'Réessayer',
		[Language.IT]: 'Riprova',
		[Language.NL]: 'Opnieuw proberen'
	},
	formErrorRetry: {
		[Language.EN]: 'Please try again in 1 minute.',
		[Language.FR]: 'Veuillez réessayer dans 1 minute.',
		[Language.IT]: 'Riprova tra 1 minuto.',
		[Language.NL]: 'Probeer het over 1 minuut opnieuw.'
	},
	formErrorReport: {
		[Language.EN]:
			'If the problem continues, you can anonymously submit a bug with a screenshot of the entry',
		[Language.FR]:
			'Si le problème persiste, vous pouvez signaler le bug anonymement, avec une capture d’écran de votre contribution,',
		[Language.IT]:
			'Se il problema persiste, puoi segnalare il bug in modo anonimo, con uno screenshot della tua partecipazione,',
		[Language.NL]:
			'Als het probleem aanhoudt, kun je de bug anoniem melden met een schermafbeelding van je inzending via'
	},
	formErrorReportLink: {
		[Language.EN]: 'here',
		[Language.FR]: 'ici',
		[Language.IT]: 'qui',
		[Language.NL]: 'deze link'
	},
	//TODO: FILL OUT TRANSLATIONS
	submitNewEntry: {
		[Language.EN]: 'SUBMIT NEW ENTRY',
		[Language.FR]: 'SOUMETTRE UNE NOUVELLE RÉMUNÉRATIONS',
		[Language.IT]: 'INVIA UNA NUOVA PARTECIPAZIONE',
		[Language.NL]: 'EEN NIEUW BERICHT PLAATSEN'
	},
	//TODO: FILL OUT TRANSLATIONS dashboard number of entries
	validated: {
		[Language.EN]: 'validated',
		[Language.FR]: 'validées',
		[Language.IT]: 'approvate',
		[Language.NL]: 'goedgekeurd'
	},
	pending: {
		[Language.EN]: 'pending',
		[Language.FR]: 'en attente',
		[Language.IT]: 'in attesa',
		[Language.NL]: 'in behandeling'
	},
	statusValidated: {
		[Language.EN]: 'Validated',
		[Language.FR]: 'Validée',
		[Language.IT]: 'Approvata',
		[Language.NL]: 'Goedgekeurd'
	},
	statusPending: {
		[Language.EN]: 'Pending',
		[Language.FR]: 'En attente',
		[Language.IT]: 'In attesa',
		[Language.NL]: 'In behandeling'
	},
	//TODO: FILL OUT TRANSLATIONS
	backToAllEntries: {
		[Language.EN]: 'Back to all entries',
		[Language.FR]: 'Back to all entries',
		[Language.IT]: 'Back to all entries',
		[Language.NL]: 'Back to all entries'
	},
	//TODO: FILL OUT TRANSLATIONS
	showAllRows: {
		[Language.EN]: 'SHOW ALL',
		[Language.FR]: 'TOUT AFFICHER',
		[Language.IT]: 'MOSTRA TUTTO',
		[Language.NL]: 'ALLES TONEN'
	},
	logInOrSignUpToViewDashboard: {
		[Language.EN]: 'Log in or sign up to view dashboard',
		[Language.FR]: 'Connectez-vous ou créez un compte pour voir le tableau de bord',
		[Language.IT]: 'Accedi o registrati per visualizzare il pannello di controllo',
		[Language.NL]: 'Log in of registreer om het dashboard te bekijken'
	},
	questionMode: {
		[Language.EN]: 'With the question',
		[Language.FR]: 'Avec la question',
		[Language.IT]: 'Con la domanda',
		[Language.NL]: 'Met de vraag'
	},
	lightMode: {
		[Language.EN]: 'Light mode',
		[Language.FR]: 'Mode clair',
		[Language.IT]: 'Modalità chiara',
		[Language.NL]: 'Lichte modus'
	},
	pinkMode: {
		[Language.EN]: 'Pink mode',
		[Language.FR]: 'Mode rose',
		[Language.IT]: 'Modalità rosa',
		[Language.NL]: 'Roze modus'
	},
	currentResident: {
		[Language.EN]: 'Current resident',
		[Language.FR]: 'En résidence',
		[Language.IT]: 'In residenza',
		[Language.NL]: 'Huidige resident'
	},
	currentlyInBeta: {
		[Language.EN]: '♡ currently in private beta ♡ by workers for workers ♡',
		[Language.FR]: '♡ currently in private beta ♡ by workers for workers ♡',
		[Language.IT]: '♡ currently in private beta ♡ by workers for workers ♡',
		[Language.NL]: '♡ currently in private beta ♡ by workers for workers ♡'
		
	}
};
export const yearOption2010OrBefore = {
	[Language.EN]: '2010 or before',
	[Language.FR]: '2010 ou avant',
	[Language.IT]: '2010 o anni precedenti',
	[Language.NL]: '2010 of eerder'
};
