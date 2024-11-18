"user server"
import cookie from "cookie"
import { NextRequest } from 'next/server';
function parseCookies(req: NextRequest) {
  // return cookie.parse(req ? req.headers.cookie || "" : document.cookie);
}