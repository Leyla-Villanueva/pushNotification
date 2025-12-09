const admin = require('firebase-admin');



// Carga del archivo de credenciales del service account

const serviceAccount = require('./serviceAccountKey.json');



// Inicializar el SDK de Firebase Admin

admin.initializeApp({

  credential: admin.credential.cert(serviceAccount),

});



// TODO: pega aquí el token FCM que te dio la app Flutter

const deviceToken = 'dMUbSyBoQ32U2wJ1GWHS50:APA91bGraECPzw5ceAyuUB8Xs7O98QgUeS2EYurCiGi_P29-urZJNIASyz9R2iwwVIDZOrEFTghl-Qqvonq8TXsvKbtSgBewwP4A3iR-W7XQhRPjZjkYLK8';



async function sendPush() {

  const message = {

    token: deviceToken,

    notification: {

      title: 'Hola desde Firebase Admin',

      body: 'Este es un mensaje enviado con la API v',

    },

    data: {

      origen: 'node-demo',

      tipo: 'prueba',

    },

  };



  try {

    const response = await admin.messaging().send(message);

    console.log('✅ Mensaje enviado correctamente:', response);

  } catch (error) {

    console.error('❌ Error al enviar mensaje:', error);

  }

}



sendPush();
