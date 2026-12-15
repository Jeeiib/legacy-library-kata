import { createServices } from './composition.js';
import { LibraryController, createApp } from './LibraryController.js';
import { ConsoleNotifier } from './LoanListener.js';

// Point d'entrée de l'application : c'est ici qu'on branche les notifications réelles.
const services = createServices({ listeners: [new ConsoleNotifier()] });
const port = 8080;
createApp(new LibraryController(services)).listen(port, () => {
  console.log(`Legacy Library démarrée sur http://localhost:${port}`);
});
