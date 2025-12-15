document.addEventListener('DOMContentLoaded', () => {
    // Seleziona gli elementi del DOM rilevanti
    const roleInputs = document.querySelectorAll('input[name="role"]');
    const clienteFields = document.getElementById('cliente-fields');
    const ristoratoreFields = document.getElementById('ristoratore-fields');
    const registrationForm = document.getElementById('registrationForm');

    /**
     * @description Funzione per mostrare i campi corretti in base al ruolo selezionato
     */
    function toggleFields() {
        const selectedRole = document.querySelector('input[name="role"]:checked');
        if (selectedRole) {
            if (selectedRole.value === 'cliente') {
                clienteFields.style.display = 'block';
                ristoratoreFields.style.display = 'none';
            } else if (selectedRole.value === 'ristoratore') {
                ristoratoreFields.style.display = 'block';
                clienteFields.style.display = 'none';
            }
        }
    }

    // Aggiungi un listener per gestire il cambio di ruolo
    roleInputs.forEach(input => {
        input.addEventListener('change', toggleFields);
    });

    // Esegui la funzione all'avvio per gestire un'eventuale pre-selezione
    toggleFields();

    /**
     * @description Gestione dell'invio del form al backend
     */
    registrationForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Impedisce il ricaricamento della pagina

        const formData = new FormData(registrationForm);
        const data = Object.fromEntries(formData.entries());

        // Prepara l'oggetto da inviare al backend
        const registrationData = {
            username: data.username,
            email: data.email,
            password: data.password,
            role: data.role,
        };

        // Aggiungi i dati specifici del ruolo al payload
        if (data.role === 'cliente') {
            registrationData.personalData = {
                nome: data.nomeCliente,
                cognome: data.cognomeCliente,
                // Aggiungi qui gli altri dati specifici per il cliente (es. info di pagamento)
            };
        } else if (data.role === 'ristoratore') {
            registrationData.personalData = {
                nomeRistorante: data.nomeRistorante,
                partitaIva: data.partitaIva,
                telefono: data.telefonoRistoratore,
                indirizzo: data.indirizzoRistorante,
            };
        }

        // Rimuovi i campi non necessari dal payload principale
        delete data.nomeCliente;
        delete data.cognomeCliente;
        delete data.nomeRistorante;
        delete data.partitaIva;
        delete data.telefonoRistoratore;
        delete data.indirizzoRistorante;

        // Invia i dati al tuo backend API
        try {
            const response = await fetch('/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(registrationData)
            });

            const result = await response.json();

            if (response.ok) {
                // Registrazione riuscita, reindirizza l'utente o mostra un messaggio
                console.log('Registrazione avvenuta con successo!', result);
                alert('Registrazione avvenuta con successo!');
                window.location.href = '/login.html';
            } else {
                // Registrazione fallita, mostra il messaggio di errore
                console.error('Errore di registrazione:', result.error);
                alert('Errore di registrazione: ' + result.error);
            }
        } catch (error) {
            console.error('Errore di rete:', error);
            alert('Errore di rete durante la registrazione.');
        }
    });
});