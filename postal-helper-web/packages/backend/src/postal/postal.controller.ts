import { Controller, Get, Query } from '@nestjs/common';
import { PostalService } from './postal.service';
import { QueryZipcodeDto } from './dto/query-zipcode.dto';

@Controller('api/postal')
export class PostalController {
  constructor(private readonly postalService: PostalService) {}

  @Get('zipcode')
  async getZipcode(@Query() query: QueryZipcodeDto) {
    const result = await this.postalService.getZipcode(query.address);
    return {
      success: true,
      data: result,
    };
  }
}
