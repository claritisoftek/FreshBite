import {respond,catalog} from 'lib/store.js'
export const access="public"
export const methods=["GET"]
export default async function(req,res){return respond(req,res,catalog)}
