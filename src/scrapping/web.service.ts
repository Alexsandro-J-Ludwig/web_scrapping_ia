import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { PromptDTO } from './web.dto';
import { Ollama } from 'ollama';
import { prompt } from './prompt/prompt';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import * as cacheManager_1 from 'cache-manager';

@Injectable()
export class Service {
  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: cacheManager_1.Cache,
  ) {}

  public async llm_scrapping(dto: PromptDTO): Promise<string> {
    const cacheKeys = `scrap:${dto.produto}:${dto.idioma}:${dto.pais}`;

    const cachedResult = await this.cacheManager.get<string>(cacheKeys);
    if (cachedResult) {
      console.log('Item encontrado no cachê');
      return JSON.parse(cachedResult);
    }

    const client = await this.clientCreate();

    const comando: string = prompt(dto.produto, dto.idioma, dto.pais);

    const web_scrapping = await client.webSearch({
      query: `Siga as diretrizes do prompt: ${comando}`,
    });

    const result = web_scrapping.results
      .map((result) => result.content)
      .join('\n');

    // const response = await client.chat({
    //   model: 'qwen3-coder:480b',
    //   messages: [
    //     {
    //       role: 'user',
    //       content: `Extraia Nome, Massa Atômica, Número Atômico e Configuração Eletrônica deste texto: ${result}`,
    //     },
    //   ],
    //   format: 'string',
    // });

    // if (!response) {
    //   throw new HttpException(
    //     'A extração não retornou nenhum conteú do válido',
    //     HttpStatus.NO_CONTENT,
    //   );
    // }
    
    // await this.cacheManager.set(cacheKeys, response, 604800000);
    return result//response.message.content;
  }

  //FUNÇÃO NÃO ESSENCIAL, PODE SER APAGADA
  //Essa função é para testar o caminho e se o servidor está realizando a conexão normalmente
  //para evitar consumo do client em caso de erros
  public async testConection(): Promise<string> {
    try {
      const client = await this.clientCreate();
      await client.list();

      return 'Conexão com Ollama estabelecida com sucesso!';
    } catch (e: any) {
      throw new HttpException(
        `Falha na comunicação: ${e.message}`,
        HttpStatus.BAD_GATEWAY,
      );
    }
  }

  //FUNÇÃO AUXILIAR PARA GERAR O CLIENT
  private async clientCreate(): Promise<Ollama> {
    const client = new Ollama({
      host: 'https://ollama.com',
      headers: {
        Authorization: 'Bearer ' + process.env.OLLAMA_API_KEY,
      },
    });

    return client;
  }
}