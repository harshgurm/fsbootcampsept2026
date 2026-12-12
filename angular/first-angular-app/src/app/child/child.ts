import { Component, Input, EventEmitter, Output, SimpleChanges, OnChanges } from '@angular/core';
import { StudentInterface } from '../student-i';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child',
  imports: [FormsModule],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  @Input() childName: string = '';
  @Input() Childstudents: StudentInterface[] = [];
  @Output() userName: EventEmitter<string> = new EventEmitter<string>();

  constructor() {
    console.log('Constructor is called');
    this.childName = 'Updated ChildName Value';
    console.log('Child Name in Constructor:', this.childName);
  }

  ngOnInit() {
    console.log('ngOnInit is called');
    this.childName = 'Updated ChildName Value in ngOnInit';
    console.log('Child Name in ngOnInit:', this.childName);
  }


  getValue(name: string) {
    this.userName.emit(name);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['childName']) {
      console.log('Child Name changed:', changes['childName']);
    }
  }
}
