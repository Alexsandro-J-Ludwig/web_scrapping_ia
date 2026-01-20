import { Post, Controller, Body, HttpCode, Get } from '@nestjs/common';
import { PromptDTO } from './web.dto';
import { Service } from './web.service';

@Controller('web_scraping')
export class Web_Scrapping {
  constructor(private readonly service: Service) {}

  @Post('/ia')
  @HttpCode(200)
  async scrapping(@Body() pronptDTO: PromptDTO) {
    const response = await this.service.llm_scrapping(pronptDTO);
    return response;
  }

  @Get('/test')
  @HttpCode(200)
  async test() {
    const response = await this.service.testConection();
    return response;
  }
}
