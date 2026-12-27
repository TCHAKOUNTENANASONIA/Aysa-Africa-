import { Component, signal } from '@angular/core';

const web3FormsAccessKey = 'YOUR_WEB3FORMS_ACCESS_KEY';

function isSuccessfulWeb3FormsResponse(value: unknown): boolean {
  return (
    typeof value === 'object' &&
    value !== null &&
    'success' in value &&
    value.success === true
  );
}

/** Formulaire de contact et coordonnées. */
@Component({ selector: 'app-contact', templateUrl: './contact.html' })
export class Contact {
  readonly erreur = signal(false);
  readonly champsManquants = signal(false);
  readonly envoye = signal(false);
  readonly envoiEnCours = signal(false);
  readonly envoiErreur = signal(false);

  async envoyer(event: Event): Promise<void> {
    event.preventDefault();

    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement)) {
      throw new Error('The contact submit handler must be called by a form.');
    }

    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const organization = String(formData.get('organization') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const botcheck = String(formData.get('botcheck') ?? '').trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    this.erreur.set(!validEmail);
    this.champsManquants.set(!name || !message);
    this.envoye.set(false);
    this.envoiErreur.set(false);

    if (!validEmail || !name || !message) return;
    if (web3FormsAccessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      console.error('Set the Web3Forms access key in the contact page before accepting submissions.');
      this.envoiErreur.set(true);
      return;
    }

    this.envoiEnCours.set(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsAccessKey,
          name,
          email,
          organization,
          message,
          botcheck,
          subject: 'Nouveau message depuis le site AYSA AFRICA',
          from_name: 'AYSA AFRICA',
          replyto: email,
        }),
      });

      const result: unknown = await response.json();
      if (!response.ok || !isSuccessfulWeb3FormsResponse(result)) {
        this.envoiErreur.set(true);
        return;
      }

      this.envoye.set(true);
      form.reset();
    } catch (error) {
      console.error('Unable to submit the contact form to Web3Forms.', error);
      this.envoiErreur.set(true);
    } finally {
      this.envoiEnCours.set(false);
    }
  }
}
