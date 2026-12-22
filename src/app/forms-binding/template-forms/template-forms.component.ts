import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
    selector: 'app-template-forms',
    templateUrl: './template-forms.component.html',
    styleUrls: ['./template-forms.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TemplateFormsComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  registerTemplateForm(regForm: NgForm){
    console.log(regForm.value);
  }

}
