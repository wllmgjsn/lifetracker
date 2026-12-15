import { input } from "@angular/core";
import { Component } from "@angular/core";

@Component({
    selector : 'app-dashboard',
    templateUrl : 'dashboard.html',
    styleUrl : 'dashboard.css'
})
export class Dashboard {
    readonly title = input('Dashboard');
}