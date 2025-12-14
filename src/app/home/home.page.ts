import { Component, inject } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonInput,
  IonButton,
  IonIcon,
} from '@ionic/angular/standalone';
import { ToastController } from '@ionic/angular';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonIcon,
    IonButton,
    IonInput,
    IonItem,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    ReactiveFormsModule,
  ],
})
export class HomePage {
  // Inyección de dependencias
  // Importación del controlador de notificaciones (toast) para mostrar mensajes temporales en la pantalla
  private toastController = inject(ToastController);

  // Declaración de un formulario de tipo FormGroup
  myForm!: FormGroup;

  constructor() {
    // Agrega el ícono de "checkmarkCircleOutline" para ser utilizado en la aplicación
    addIcons({ checkmarkCircleOutline });

    // Inicializa el formulario llamando a la función initForm()
    this.initForm();
  }

  // Método para inicializar el formulario y definir sus campos y validaciones
  initForm() {
    this.myForm = new FormGroup({
      // Campo de nombre, requerido
      name: new FormControl('', Validators.required),

      // Campo de DUI, requerido
      dui: new FormControl('', Validators.required),

      // Campo de contraseña, requerido y con longitud mínima de 2 caracteres
      pass: new FormControl('', [Validators.required, Validators.minLength(2)]),

      // Campo de email, requerido y con validación de formato de correo
      email: new FormControl('', [Validators.required, Validators.email]),

      // Campo de teléfono, requerido
      phone: new FormControl('', Validators.required),
    });
  }

  // Método que se ejecuta al enviar el formulario
  onSubmit() {
    // Imprime el valor del formulario en la consola
    console.log(this.myForm.value);

    // Llama al método presentToast para mostrar un mensaje de confirmación
    this.presentToast('top', 'Formulario enviado!', 'success');
  }

  // Método para presentar un mensaje de notificación (toast) en una posición específica
  async presentToast(
    position: 'top' | 'middle' | 'bottom', // Posición en la que se mostrará el mensaje
    message: string, // Mensaje a mostrar
    color: string // Color del mensaje
  ) {
    // Crea el toast con los parámetros especificados
    const toast = await this.toastController.create({
      message,
      duration: 1500, // Duración del mensaje en milisegundos
      position,
      color,
    });

    // Muestra el toast en pantalla
    await toast.present();
  }
}
