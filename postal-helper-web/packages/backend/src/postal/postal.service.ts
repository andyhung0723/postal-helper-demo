import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

interface ZipApiResponse {
  zipcode: string;
  zipcode6: string;
  adrs: string;
  new_adrs?: string;
}

export interface ZipcodeResult {
  address: string;
  zipcode6: string;
}

@Injectable()
export class PostalService {
  private readonly apiUrl = 'https://zip5.5432.tw/zip5json.py';

  constructor(private readonly httpService: HttpService) {}

  async getZipcode(address: string): Promise<ZipcodeResult> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<ZipApiResponse>(this.apiUrl, {
          params: { adrs: address },
        }),
      );

      const data = response.data;

      if (!data.zipcode6) {
        throw new HttpException(
          { success: false, error: '找不到該地址的郵遞區號' },
          HttpStatus.NOT_FOUND,
        );
      }

      return {
        address: data.new_adrs || data.adrs || address,
        zipcode6: data.zipcode6,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        { success: false, error: '查詢郵遞區號時發生錯誤' },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
