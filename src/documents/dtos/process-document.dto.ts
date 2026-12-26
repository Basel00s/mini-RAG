import { IsInt, IsOptional, IsString, IsNotEmpty, Min } from "class-validator";
export class ProcessDocumentDto {
  @IsString()
  @IsNotEmpty()
  filename: string;
  @IsOptional()
  @IsInt()
  @Min(1)
  chunk_size?: number = 100;
  @IsOptional()
  @IsInt()
  @Min(0)
  over_lap?: number = 20;
  @IsOptional()
  @IsInt()
  do_reset?: number =0;
}