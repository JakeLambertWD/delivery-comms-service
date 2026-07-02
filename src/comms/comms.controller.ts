import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { CommsService } from './comms.service';
import { DataService } from '../data/data.service';
import { DeliveryResponse } from '../types/delivery';

@Controller('comms')
export class CommsController {
  constructor(
    private readonly commsService: CommsService,
    private readonly dataService: DataService,
  ) {}

  @Get('your-next-delivery/:userId')
  getYourNextDelivery(@Param('userId') userId: string): DeliveryResponse {
    const user = this.dataService.getUserById(userId);

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    return this.commsService.generateDeliveryMessage(user);
  }
}
