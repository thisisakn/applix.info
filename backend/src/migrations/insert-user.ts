import 'dotenv/config';
import { MongoClient } from 'mongodb';

type UserPosition = 'normal' | 'admin' | 'author' | 'root';

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function getPosition(position: string): UserPosition {
  switch (position) {
    case 'normal':
    case 'admin':
    case 'author':
    case 'root':
      return position;
    default:
      throw new Error('Position must be normal, admin, author, or root');
  }
}

function getUserArguments(): {
  email: string;
  password: string;
  position: UserPosition;
  name: string;
} {
  const [email, password, position, name, ...extraArguments] = process.argv.slice(2);
  if (!email || !password || !position || name === '' || extraArguments.length > 0) {
    throw new Error(
      'Usage: npm run migration:insert-user -- <email> <password> <position> [name]',
    );
  }

  return { email, password, position: getPosition(position), name: name ?? email };
}

async function insertUser(): Promise<void> {
  const mongoUrl = requiredEnv('MONGO_SVR_URL');
  const dbName = requiredEnv('MONGO_DB_NAME');
  const { email, password, position, name } = getUserArguments();

  const client = new MongoClient(mongoUrl, { serverSelectionTimeoutMS: 5000 });
  try {
    await client.connect();

    const users = client.db(dbName).collection('User');
    const existingUser = await users.findOne({ email }, { projection: { _id: 1 } });
    if (existingUser) {
      throw new Error(`A user with email ${email} already exists`);
    }

    const now = new Date();
    await users.insertOne({
      name,
      email,
      password,
      position,
      isActivate: true,
      isActive: true,
      createdAt: now,
      updatedAt: now,
    });

    console.info(`Inserted user ${email} into ${dbName}.User`);
  } finally {
    await client.close();
  }
}

insertUser().catch((error: unknown) => {
  console.error('User insertion migration failed:', error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
