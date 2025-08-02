import { Component,  Input,  OnInit } from '@angular/core';
import { FaceSnapParent } from '../models/face-snap-parent';
import { UpperCasePipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-face-snap',
  imports: [UpperCasePipe],
  templateUrl: './face-snap.html',
  styleUrl: './face-snap.scss'
})
export class FaceSnap {
  @Input() faceSnap!: FaceSnapParent;

  constructor(private router: Router){   }

  onViewFaceSnap(){
    this.router.navigateByUrl(`facesnaps/${this.faceSnap.id}`);
  }
}
