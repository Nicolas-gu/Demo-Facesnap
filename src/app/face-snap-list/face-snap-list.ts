import { FaceSnapService } from './../services/face-snaps.service';
import { Component, OnInit } from '@angular/core';
import { FaceSnap } from '../face-snap/face-snap';
import { FaceSnapParent } from '../models/face-snap-parent';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-face-snap-list',
  imports: [FaceSnap, RouterLink],
  templateUrl: './face-snap-list.html',
  styleUrl: './face-snap-list.scss'
})
export class FaceSnapList implements OnInit {
  faceSnaps!: FaceSnapParent[];

  constructor(private faceSnapService: FaceSnapService){}

  ngOnInit(): void {

    this.faceSnaps = this.faceSnapService.getFaceSnaps();
  }
}
