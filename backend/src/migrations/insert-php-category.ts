import 'dotenv/config';
import { MongoClient } from 'mongodb';

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

async function insertCategory(): Promise<void> {
  const mongoUrl = requiredEnv('MONGO_SVR_URL');
  const dbName = requiredEnv('MONGO_DB_NAME');
  const client = new MongoClient(mongoUrl, { serverSelectionTimeoutMS: 5000 });

  try {
    await client.connect();

    const categories = client.db(dbName).collection('Category');
    const category = { name: 'PHP', parent_id: 0, description: '', meta: '' };
    const existingCategory = await categories.findOne({
      name: category.name,
      parent_id: category.parent_id,
    });

    if (existingCategory) {
      console.info('PHP category with parent_id 0 already exists');
      return;
    }

    await categories.insertOne(category);
    console.info(`Inserted PHP category into ${dbName}.Category`);
  } finally {
    await client.close();
  }
}

insertCategory().catch((error: unknown) => {
  console.error(
    'Category migration failed:',
    error instanceof Error ? error.message : error,
  );
  process.exitCode = 1;
});
