import { MongoClient, Db, Collection, ObjectId } from 'mongodb';

import { MONGO_CONFIG } from '@/config';
const { SVR_URL, DB_NAME } = MONGO_CONFIG;

type TSchema<T> = { [K in keyof T]: T[K] };
type TId = { _id: string }
const DB = (async function connectDb() {
  console.log('connecting to ', SVR_URL)

  const config = {
    serverSelectionTimeoutMS: 5000,
  }
  try {
    const client: MongoClient = new MongoClient(SVR_URL, config);

    await client.connect();

    const db: Db = client.db(DB_NAME);
    console.log('DB Successfully Connected!');
    return db;
  }
  catch (error) {
    console.log(error)
    console.error('Please take a check mongodb connection string');
  }
})();

async function getCollection(collectionName: string): Promise<Collection> {
  return new Promise(async (resolve, reject) => {
    DB
      .then((db) => {
        const doc: Collection = (db as Db).collection(collectionName);
        resolve(doc)
      })
      .catch(e => {
        console.error('e=>', e);
      })
  });
}

export class MongodbModel<T> {
  [index: string]: any;
  $record: T
  constructor(record: T) {
    this.$record = record;
  }

  async save(data: TSchema<T> | undefined = undefined) {
    console.log('inserting')
    const doc: Collection = await getCollection(this.constructor.name)
    if (data === undefined) {
      const record = await doc.insertOne(this['$record'] as TSchema<T>);
      return { ...this['$record'], _id: record.insertedId };
    }
    else {
      const record = await doc.insertOne(data as TSchema<T>);
      console.log(data, record)
      return { ...data, _id: record.insertedId };
    }
  }

  async update(data: TSchema<T>, _id: ObjectId) {
    console.log('updating')
    const doc: Collection = await getCollection(this.constructor.name)
    // const query = { _id: ObjectId(_id) };
    const options = { upsert: false };
    // const record = await doc.updateOne(query, { $set: data as TSchema<T> }, options);
    // console.log('update data', data, 'query', query)
    console.log('data', _id, data)
    const record = await doc.updateOne({ "_id": new ObjectId(_id) }, { $set: data }, options);
    // const record = await doc.updateOne(query, data as TSchema<T>, options);
    return { ...data, _id };
  }

  async getAll(query: any) {
    console.log('retrieving')
    const doc: Collection = await getCollection(this.constructor.name)
    const options = { upsert: false };
    // console.log('data', _id, data)
    // return new Promise((resolve, reject) => {
    //   doc.find({})
    //     .toArray(function (err: any, result: unknown) {
    //       if (err) {
    //         // res.send(err);
    //         reject(err)
    //       } else {
    //         resolve(result)
    //         // res.send(JSON.stringify(result));
    //       }
    //     });
    // });

    const result = await doc.find({}).toArray();
    console.log('result=====>', this.constructor.name, result)
    return result;
  }
}
