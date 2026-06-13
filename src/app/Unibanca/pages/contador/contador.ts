import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-contador',
  imports: [],
  templateUrl: './contador.html',
  styleUrl: './contador.css',
})
export class ContadorComponent {
  counter = 10;
  counterSignal = signal(10);

  constructor() {
    setInterval(() => {
      // this.counter += 1;
      this.counterSignal.update((v) => v + 1);
      console.log('ejecuto contador')

    }, 2000);
  }

  sumarenuno() {

  }


}
