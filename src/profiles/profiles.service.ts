import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfilesService {
  private profiles = [
    {
      id: randomUUID(),
      name: 'Yousef Hany',
      description: 'We are learning right now ',
    },
    {
      id: randomUUID(),
      name: 'Ahmed Ehab',
      description: 'We are fighting right now ',
    },
  ];

  findAll() {
    return this.profiles;
  }

  findOne(id: string) {
    const chosenProfile = this.profiles.find((prof) => prof.id === id);
    if (!chosenProfile) {
      throw new NotFoundException("The profile doesn't exist");
    }
    return chosenProfile;
  }

  create(createProfileDto: CreateProfileDto) {
    const createdProfile = {
      id: randomUUID(),
      ...createProfileDto,
    };

    this.profiles.push(createdProfile);
    return createdProfile;
  }

  update(id: string, updateProfileDto: UpdateProfileDto) {
    const wantedProfile = this.profiles.find((prof) => prof.id === id);
    if (!wantedProfile) {
      throw new NotFoundException("The profile doesn't exist");
    }
    wantedProfile.name = updateProfileDto.name;
    wantedProfile.description = updateProfileDto.description;

    return wantedProfile;
  }

  remove(id: string): void {
    const removedProfileIndex = this.profiles.findIndex(
      (prof) => prof.id === id,
    );
    if (removedProfileIndex === -1) {
      throw new NotFoundException("The profile doesn't exist");
    }

    this.profiles.splice(removedProfileIndex, 1);
  }
}
