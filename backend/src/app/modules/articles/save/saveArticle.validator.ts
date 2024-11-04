import Validator from '@/core/validators';

export class SaveArticlevalidator extends Validator {
  async validate(input: any) {
    const { req: { body: { _id, title, status, metaTag, intro, description, image, link } } } = input;

    this.input(title, 'title')
      // .isPureString('it is not pure')
      .minLength(10, 'Title should be at lease 10 characters')
      // .maxLength(10, 'mix value must be 20')
      .required();

    this.input(status, 'status')
      .isPureString()
      // .minLength(6, 'min value must be 6')
      .required('hay ');

    this.input(metaTag, 'metaTag')
      .required();
    // .isEmail('Invalid Email address');

    this.input(intro, 'intro')
      .required("Intro is required.");

    this.input(description, 'description')
      .required('Description is required.');

    this.input(image, 'image')
      .required("Image is required.");

    // const callBack = () => {

    //}
    // this.custom(callBack)
    // .custom("Image is required.", () => {
    //   console.log('executed call back')
    // });

    const result = await this.isValidate();
    console.log('fffff', result)
    if (!result) {
      throw {
        code: 400,
        msg: this.message()
      }
    }
    return this;
  }
}
