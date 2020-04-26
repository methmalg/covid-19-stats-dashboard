import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {DataService} from '../data.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],

  encapsulation: ViewEncapsulation.None
})
export class HomeComponent implements OnInit {

  constructor(private dataService: DataService) {
  }
  patients: any;

  ngOnInit() {
    this.dataService.sendGetRequest().subscribe((data: any) => {
      this.patients = data;
      console.log(JSON.stringify(this.patients));
    });

  }
}
