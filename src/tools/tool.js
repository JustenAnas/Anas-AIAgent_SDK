export class Tool{
    constructor(option){
        this.name = option.name;
        this.description =option.description;
        this.execute = option.execute;
    }
}