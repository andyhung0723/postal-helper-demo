import { IsNotEmpty, IsString } from 'class-validator';

export class QueryZipcodeDto {
  @IsNotEmpty({ message: '地址不能為空' })
  @IsString({ message: '地址必須是字串' })
  address!: string;
}
