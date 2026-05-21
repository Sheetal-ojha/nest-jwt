import { Controller, Post, Body, Get, Query, Res } from '@nestjs/common';
import { OrderService } from './order.service';
import { PaymentStatus } from './enums/payment.enum';
import { Response } from 'express';
import { Public } from '../auth/decorators/public.decorator';
@Controller('payment/esewa')
export class EsewaController {
  constructor(private readonly orderService: OrderService) {}

  
  @Get('success')
  async success(
    @Query('oid') oid: string,
    @Query('amt') amt: string,
    @Query('refId') refId: string,
  ) {
    await this.orderService.updatePaymentStatus(
      oid,
      PaymentStatus.PAID,
      refId,
    );
    return { message: 'Payment successful', status: 'PAID' };
  }


  @Get('failure')
  async failure(@Query('oid') oid: string) {
    await this.orderService.updatePaymentStatus(oid, PaymentStatus.FAILED);
    return { message: 'Payment failed', status: 'FAILED' };
  }
}