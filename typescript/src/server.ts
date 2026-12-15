import { createApp } from './LibraryController.js';

const port = 8080;
createApp().listen(port, () => {
  console.log(`Legacy Library démarrée sur http://localhost:${port}`);
});
