export class Memory {

  constructor(instruction) {
    this.messages = [
      {
        role:"system",
        content:instruction,
      },
    ];
  }


  addMessage(message){
    this.messages.push(message);
  }


  getMessages(){
    return this.messages;
  }


  clear(){
    this.messages = [];
  }

}