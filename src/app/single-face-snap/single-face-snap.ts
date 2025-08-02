import { DatePipe, NgClass, NgStyle, UpperCasePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FaceSnapParent } from '../models/face-snap-parent';
import { FaceSnapService } from '../services/face-snaps.service';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-single-face-snap',
  imports: [NgStyle, NgClass, UpperCasePipe, DatePipe,RouterLink],
  templateUrl: './single-face-snap.html',
  styleUrl: './single-face-snap.scss'
})
export class SingleFaceSnap implements OnInit {
  faceSnap!: FaceSnapParent;

  isSnapped! : boolean;
  snapButtonText! : string;

  constructor(private faceSnapService: FaceSnapService,
              private route: ActivatedRoute){}

  ngOnInit(): void { 
    this.prepareInterface();
    this.getFaceSnap();    
  }
    
  onSnap(): void{
    if (!this.isSnapped){
      this.faceSnapService.snapFaceSnapById(this.faceSnap.id, 'snap')
      this.isSnapped = true;
      this.snapButtonText = "Unsnap"
    }
    else{
      this.faceSnapService.snapFaceSnapById(this.faceSnap.id, 'unsnap')
      this.isSnapped = false;
      this.snapButtonText = "Snap!"
    }
  }
  
  private prepareInterface(){
    this.isSnapped = false;
    this.snapButtonText = "Snap!";
  }

  private getFaceSnap() {    
    const faceSnapId = this.route.snapshot.params['id'];
    this.faceSnap = this.faceSnapService.getFaceSnapById(faceSnapId);
  }
}
