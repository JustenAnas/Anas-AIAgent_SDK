export class Tool {
  constructor(option) {
    this.name = option.name;
    this.description = option.description;
    this.schema = option.schema;
    this.execute = option.execute;
  }
}
