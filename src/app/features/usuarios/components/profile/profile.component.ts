import { Component, inject, OnInit } from '@angular/core';
import { ProfileService } from '../../services/profile.service';
import { Profile } from '../../models/profile';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [
    DatePipe
  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent implements OnInit{

  private readonly profileService=inject(ProfileService)
  profile?:Profile

  ngOnInit(): void {
    this.getProfile()
  }

  getProfile(){

    this.profileService.getProfile().subscribe({
      next: (res) => {
        console.log(res);
        this.profile = res;
      },
      error(err) {},
      complete() {},
    });
  }

}
