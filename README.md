# kane-taxi-2023
Universidad de Costa Rica  
Escuela de Ciencias de la Computación e Informática  
  
## Desarrolladores:
Josher Enrique Ramírez Montoya B96368  
Fabián Alonso González Rojas B83493  
César López Ureña B84453  
Sebastián Alfaro León B60210  
Mariana Murillo Quintana B95487  
Jose Rodríguez Cruz B65993  
Rodrigo Piedra Aguilar B65420  
  
## ¿Cómo instalar el ambiente de desarrollo?
Dado a que la aplicación fue desarrollada utilizando React Native, utilizamos el siguiente enlace como guía para configrar el ambiente de desarrollo:  
https://reactnative.dev/docs/environment-setup?guide=native&os=windows  
Lo primero que se debe hacer para configurar el ambiente de desarrollo es instalar Node. Además, React Native también requiere instalar Java SE Development Kit (JDK). En el enlace, se recomienda instalarlos por medio de Chocolatey, por lo que si no se tiene instalado, el primer paso seria instalarlo y posteriormente utilizar el siguiente comando para instalar Node/JDK:
choco install -y nodejs-lts microsoft-openjdk11  
Luego, es necesario instalar Android Studio y Android SDK. Esto se puede hacer ingresando al sitio: https://developer.android.com/studio  
Se debe instalar el SDK Android 13 (Tiramisu). Para hacerlo, se debe abrir Android Studio, dar click en "More Actions" y seleccionar "SDK Manager"  
Seleccione la pestaña "SDK Platforms" dentro del SDK Manager, luego marque la casilla junto a "Show Package Details" en la esquina inferior derecha. Busque y expanda la entrada Android 13 (Tiramisu) y asegúrese de que los siguientes elementos están marcados:  
* Android SDK Platform 33  
* Intel x86 Atom_64 System Image or Google APIs Intel x86 Atom System Image  
A continuación, seleccione la pestaña "SDK Tools" y marque la casilla junto a "Show Package Details" aquí también. Busque y expanda la entrada Android SDK Build-Tools y asegúrese de que está seleccionada la versión 33.0.0.  
Por último, haga clic en "Apply" para descargar e instalar el SDK de Android y las herramientas de compilación relacionadas.  
  
Posterior a la instalación del SDK, se debe configurar la variable de ambiente ANDROID_HOME: https://reactnative.dev/docs/environment-setup?guide=native&os=windows#:~:text=3.%20Configure%20the%20ANDROID_HOME%20environment%20variable
  
Pata configurar el dispositivo que será utilizado para la depuración consulte el siguiente enlace: https://reactnative.dev/docs/environment-setup?guide=native&os=windows#:~:text=Preparing%20the%20Android%20device  
  
## ¿Cómo correr la aplicación?
Para correr la aplicación utilizamos dos comandos diferentes en la terminal:

1. npx react-native start  
Este primer comando sirve para levantar el servidor de la aplicación.  
2. npx react-native run-android  
Este segundo comando es para poner a funcionar el emulador, o bien, el celular configurado para debuguear.  