import Tutorial, { ITutorial } from '@/app/models/tutorial.model';
export { SaveTutorialValidator } from './SaveTutorial.validator';

class SaveTutorial<T extends Record<string, any>> {
  async execute(input: T) {
    const { _id, title, status, metaTag, intro, description, image, link } = input;

    const article = new Tutorial();
    const result = { data: {} };
    if (_id) {
      const updatedAt = new Date();
      const data: T = {
        title, status, metaTag, intro, description, image, link, updatedAt
      } as any as T
      result.data = await article.update<ITutorial>(data as any as ITutorial, _id)
    }
    else {
      const createdAt = new Date();
      const updatedAt = new Date();
      const data: T = {
        title, status, metaTag, intro, description, image, link, createdAt, updatedAt
      } as any as T
      result.data = await article.save<ITutorial>(data as any as ITutorial);
    }
    return result;
  }
}

export default new SaveTutorial();