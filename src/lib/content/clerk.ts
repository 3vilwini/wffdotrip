import { Language } from '$lib/states.svelte';

// The texts of Clerk's login and sign-up screens, by Clerk's own key names.
// Anything not listed here stays in Clerk's English
export const clerkLabels = {
	[Language.EN]: {
		locale: 'en-GB',
		backButton: 'Back',
		formButtonPrimary: 'Continue',
		formButtonPrimary__verify: 'Verify',
		formFieldInputPlaceholder__emailAddress: 'Email address',
		formFieldError__verificationLinkExpired: 'The link has expired. Please request a new one.',
		signIn: {
			start: {
				title: 'Log in or sign up',
				titleCombined: 'Log in or sign up',
				subtitle: 'to continue to {{applicationName}}',
				subtitleCombined: 'to continue to {{applicationName}}'
			},
			emailLink: {
				title: 'Check your email',
				subtitle: 'to continue to {{applicationName}}',
				formTitle: 'Verification link',
				formSubtitle: 'Use the verification link sent to your email',
				resendButton: 'No link? Check your spam folder or resend',
				unusedTab: {
					title: 'You may close this tab'
				},
				loading: {
					title: 'Signing in...',
					subtitle: 'You will be redirected soon'
				},
				verified: {
					title: 'You are signed in',
					subtitle: 'You will be redirected soon'
				},
				verifiedSwitchTab: {
					subtitle: 'Return to the original tab to continue',
					subtitleNewTab: 'Return to the newly opened tab to continue',
					titleNewTab: 'Signed in on another tab'
				},
				expired: {
					title: 'This link has expired',
					subtitle: 'Return to the original tab to continue'
				},
				failed: {
					title: 'This link is not valid',
					subtitle: 'Return to the original tab to continue'
				},
				clientMismatch: {
					title: 'This link doesn’t work on this device',
					subtitle: 'Open the link on the same device and browser you started on'
				}
			}
		},
		signUp: {
			start: {
				title: 'Create your account',
				subtitle: 'to continue to {{applicationName}}'
			},
			emailCode: {
				title: 'Verify your email',
				subtitle: 'Enter the code sent to your email',
				formTitle: 'Verification code',
				formSubtitle: 'Enter the code sent to your email',
				resendButton: 'No code? Check your spam folder or resend'
			}
		},
		unstable__errors: {
			signed_out: 'You are signed out. Refresh the page and try again.',
			form_code_incorrect: 'Incorrect code',
			form_param_format_invalid__email_address: 'Please enter a valid email address',
			form_param_nil: 'This field is required',
			captcha_invalid: 'Sign-up failed a security check. Please refresh the page and try again.',
			captcha_unavailable: 'Sign-up failed a security check. Please refresh the page and try again.'
		}
	},
	[Language.FR]: {
		locale: 'fr-FR',
		backButton: 'Retour',
		formButtonPrimary: 'Continuer',
		formButtonPrimary__verify: 'Vérifier',
		formFieldInputPlaceholder__emailAddress: 'Adresse e-mail',
		formFieldError__verificationLinkExpired: 'Le lien a expiré. Veuillez en demander un nouveau.',
		signIn: {
			start: {
				title: 'Connexion ou inscription',
				titleCombined: 'Connexion ou inscription',
				subtitle: 'pour continuer vers {{applicationName}}',
				subtitleCombined: 'pour continuer vers {{applicationName}}'
			},
			emailLink: {
				title: 'Consultez votre messagerie',
				subtitle: 'pour continuer vers {{applicationName}}',
				formTitle: 'Lien de vérification',
				formSubtitle: 'Utilisez le lien de vérification envoyé par e-mail',
				resendButton: 'Pas de lien ? Vérifiez vos spams ou renvoyez-le',
				unusedTab: {
					title: 'Vous pouvez fermer cet onglet'
				},
				loading: {
					title: 'Connexion en cours...',
					subtitle: 'Vous allez être redirigé·e'
				},
				verified: {
					title: 'Connexion réussie',
					subtitle: 'Vous allez être redirigé·e'
				},
				verifiedSwitchTab: {
					subtitle: 'Revenez à l’onglet d’origine pour continuer',
					subtitleNewTab: 'Revenez à l’onglet qui vient de s’ouvrir pour continuer',
					titleNewTab: 'Connexion réussie dans un autre onglet'
				},
				expired: {
					title: 'Ce lien a expiré',
					subtitle: 'Revenez à l’onglet d’origine pour continuer'
				},
				failed: {
					title: 'Ce lien n’est pas valide',
					subtitle: 'Revenez à l’onglet d’origine pour continuer'
				},
				clientMismatch: {
					title: 'Ce lien ne fonctionne pas sur cet appareil',
					subtitle: 'Ouvrez le lien sur l’appareil et le navigateur utilisés au départ'
				}
			}
		},
		signUp: {
			start: {
				title: 'Créez votre compte',
				subtitle: 'pour continuer vers {{applicationName}}'
			},
			emailCode: {
				title: 'Vérifiez votre adresse e-mail',
				subtitle: 'Saisissez le code envoyé par e-mail',
				formTitle: 'Code de vérification',
				formSubtitle: 'Saisissez le code envoyé par e-mail',
				resendButton: 'Pas de code ? Vérifiez vos spams ou renvoyez-le'
			}
		},
		unstable__errors: {
			signed_out: 'Vous êtes déconnecté·e. Actualisez la page et réessayez.',
			form_code_incorrect: 'Code incorrect',
			form_param_format_invalid__email_address: 'Veuillez saisir une adresse e-mail valide',
			form_param_nil: 'Ce champ est obligatoire',
			captcha_invalid: 'L’inscription a échoué au contrôle de sécurité. Actualisez la page et réessayez.',
			captcha_unavailable: 'L’inscription a échoué au contrôle de sécurité. Actualisez la page et réessayez.'
		}
	},
	[Language.IT]: {
		locale: 'it-IT',
		backButton: 'Indietro',
		formButtonPrimary: 'Continua',
		formButtonPrimary__verify: 'Verifica',
		formFieldInputPlaceholder__emailAddress: 'Indirizzo email',
		formFieldError__verificationLinkExpired: 'Il link è scaduto. Richiedine uno nuovo.',
		signIn: {
			start: {
				title: 'Accedi o registrati',
				titleCombined: 'Accedi o registrati',
				subtitle: 'per continuare su {{applicationName}}',
				subtitleCombined: 'per continuare su {{applicationName}}'
			},
			emailLink: {
				title: 'Controlla la tua email',
				subtitle: 'per continuare su {{applicationName}}',
				formTitle: 'Link di verifica',
				formSubtitle: 'Usa il link di verifica inviato alla tua email',
				resendButton: 'Nessun link? Controlla lo spam o invia di nuovo',
				unusedTab: {
					title: 'Puoi chiudere questa scheda'
				},
				loading: {
					title: 'Accesso in corso...',
					subtitle: 'Tra poco si aprirà la pagina'
				},
				verified: {
					title: 'Accesso effettuato',
					subtitle: 'Tra poco si aprirà la pagina'
				},
				verifiedSwitchTab: {
					subtitle: 'Torna alla scheda originale per continuare',
					subtitleNewTab: 'Vai alla nuova scheda per continuare',
					titleNewTab: 'Accesso effettuato in un’altra scheda'
				},
				expired: {
					title: 'Questo link è scaduto',
					subtitle: 'Torna alla scheda originale per continuare'
				},
				failed: {
					title: 'Questo link non è valido',
					subtitle: 'Torna alla scheda originale per continuare'
				},
				clientMismatch: {
					title: 'Questo link non funziona su questo dispositivo',
					subtitle: 'Apri il link sullo stesso dispositivo e browser da cui hai iniziato'
				}
			}
		},
		signUp: {
			start: {
				title: 'Crea il tuo account',
				subtitle: 'per continuare su {{applicationName}}'
			},
			emailCode: {
				title: 'Verifica la tua email',
				subtitle: 'Inserisci il codice inviato alla tua email',
				formTitle: 'Codice di verifica',
				formSubtitle: 'Inserisci il codice inviato alla tua email',
				resendButton: 'Nessun codice? Controlla lo spam o invia di nuovo'
			}
		},
		unstable__errors: {
			signed_out: 'La sessione è terminata. Ricarica la pagina e riprova.',
			form_code_incorrect: 'Codice errato',
			form_param_format_invalid__email_address: 'Inserisci un indirizzo email valido',
			form_param_nil: 'Questo campo è obbligatorio',
			captcha_invalid: 'La registrazione non ha superato il controllo di sicurezza. Ricarica la pagina e riprova.',
			captcha_unavailable: 'La registrazione non ha superato il controllo di sicurezza. Ricarica la pagina e riprova.'
		}
	},
	[Language.NL]: {
		locale: 'nl-NL',
		backButton: 'Terug',
		formButtonPrimary: 'Doorgaan',
		formButtonPrimary__verify: 'Bevestigen',
		formFieldInputPlaceholder__emailAddress: 'E-mailadres',
		formFieldError__verificationLinkExpired: 'De link is verlopen. Vraag een nieuwe aan.',
		signIn: {
			start: {
				title: 'Log in of registreer',
				titleCombined: 'Log in of registreer',
				subtitle: 'om door te gaan naar {{applicationName}}',
				subtitleCombined: 'om door te gaan naar {{applicationName}}'
			},
			emailLink: {
				title: 'Controleer je e-mail',
				subtitle: 'om door te gaan naar {{applicationName}}',
				formTitle: 'Verificatielink',
				formSubtitle: 'Gebruik de verificatielink in je e-mail',
				resendButton: 'Geen link? Check je spammap of verstuur opnieuw',
				unusedTab: {
					title: 'Je kunt dit tabblad sluiten'
				},
				loading: {
					title: 'Bezig met inloggen...',
					subtitle: 'Je wordt zo doorgestuurd'
				},
				verified: {
					title: 'Je bent ingelogd',
					subtitle: 'Je wordt zo doorgestuurd'
				},
				verifiedSwitchTab: {
					subtitle: 'Ga terug naar het oorspronkelijke tabblad om verder te gaan',
					subtitleNewTab: 'Ga naar het nieuw geopende tabblad om verder te gaan',
					titleNewTab: 'Ingelogd in een ander tabblad'
				},
				expired: {
					title: 'Deze link is verlopen',
					subtitle: 'Ga terug naar het oorspronkelijke tabblad om verder te gaan'
				},
				failed: {
					title: 'Deze link is niet geldig',
					subtitle: 'Ga terug naar het oorspronkelijke tabblad om verder te gaan'
				},
				clientMismatch: {
					title: 'Deze link werkt niet op dit apparaat',
					subtitle: 'Open de link op het apparaat en in de browser waarmee je begon'
				}
			}
		},
		signUp: {
			start: {
				title: 'Maak je account aan',
				subtitle: 'om door te gaan naar {{applicationName}}'
			},
			emailCode: {
				title: 'Bevestig je e-mailadres',
				subtitle: 'Voer de code in die je per e-mail hebt ontvangen',
				formTitle: 'Verificatiecode',
				formSubtitle: 'Voer de code in die je per e-mail hebt ontvangen',
				resendButton: 'Geen code? Check je spammap of verstuur opnieuw'
			}
		},
		unstable__errors: {
			signed_out: 'Je bent uitgelogd. Vernieuw de pagina en probeer het opnieuw.',
			form_code_incorrect: 'Onjuiste code',
			form_param_format_invalid__email_address: 'Voer een geldig e-mailadres in',
			form_param_nil: 'Dit veld is verplicht',
			captcha_invalid: 'De registratie is niet door de beveiligingscontrole gekomen. Vernieuw de pagina en probeer het opnieuw.',
			captcha_unavailable: 'De registratie is niet door de beveiligingscontrole gekomen. Vernieuw de pagina en probeer het opnieuw.'
		}
	}
};
