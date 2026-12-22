import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-ngx-chart',
    templateUrl: './ngx-chart.component.html',
    styleUrls: ['./ngx-chart.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class NgxChartComponent implements OnInit {

saleData = [
    { name: "Mobiles", value: 105000 },
    { name: "Laptop", value: 55000 },
    { name: "AC", value: 15000 },
    { name: "Headset", value: 150000 },
    { name: "Fridge", value: 20000 }
  ];
  constructor() { }

  ngOnInit(): void {
  }

}
