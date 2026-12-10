// import { MongoClient, Db, Collection, ObjectId } from 'mongodb';
// jest.mock('MongoClient', () => {
//   return '';
// });

class MongoClient {
  async connect() {
    return true;
  }
  db() {
    return Db;
  }
}
const Db = {};
const Collection = {}
const ObjectId = {}
export { MongoClient, Db, Collection, ObjectId } 