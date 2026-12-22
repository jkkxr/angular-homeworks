import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortText',
})
export class ShortTextPipe implements PipeTransform {
  transform(text: string, limit?:number): unknown {
    if(limit == null){
      return text;
    }
    else if(limit <= 0){
      return '....';
    }
    else if(text.length > limit){
      return text.slice(0, limit) + '....';
    }
    else{
      return text;
    }
  }
}
