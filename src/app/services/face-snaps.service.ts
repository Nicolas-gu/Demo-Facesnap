import { Injectable } from "@angular/core";
import { FaceSnapParent } from "../models/face-snap-parent";
import { SnapType } from "../models/snap-type.type";
import { FaceSnap } from "../face-snap/face-snap";



@Injectable({
    providedIn: 'root'
})

export class FaceSnapService {
    private faceSnaps: FaceSnapParent[] = [
        new FaceSnapParent(
          "Carte",
          "Coucou",
          new Date(),
          50,
          "./img/image1.jpg"
        ),
        new FaceSnapParent(
          "Télé",
          "Hello",
          new Date(),
          150,
          "./img/image2.jpg"
        ).withLocation("A la montagne"),
        new FaceSnapParent(
          "Nina",
          "Yo",
          new Date(),
          250,
          "./img/image3.jpg"
        )

    ];

    getFaceSnaps(): FaceSnapParent[] {
        return [...this.faceSnaps]
    }

    getFaceSnapById(faceSnapId:string): FaceSnapParent{
        const foundFaceSnap: FaceSnapParent | undefined = this.faceSnaps.find(faceSnap => faceSnap.id === faceSnapId);
        if(!foundFaceSnap){
            throw new Error('FaceSnap not found!');           
        }
        return foundFaceSnap;
    }

    snapFaceSnapById(faceSnapId: string, snapType: SnapType): void{
        const faceSnap: FaceSnapParent | undefined = this.getFaceSnapById(faceSnapId);
        faceSnap.snap(snapType);
    }
}