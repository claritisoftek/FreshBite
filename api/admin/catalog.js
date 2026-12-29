import {db} from 'hatchable'
import {check,catalog,respond,validate} from 'lib/store.js'
export const access="admin"
export const methods=["POST"]
export default async function(req,res){
 return respond(req,res,async body=>{
  const old=await catalog()
  const conflict='Someone saved another version. Reload the editor before editing again.'
  check(body.revision===old.revision,conflict,409)
  validate(body.data,old.data)
  const {rows}=await db.query('UPDATE freshbite_catalog SET body=$1,revision=revision+1 WHERE id=1 AND revision=$2 RETURNING revision',[JSON.stringify(body.data),old.revision])
  check(rows.length===1,conflict,409)
  return {revision:Number(rows[0].revision)}
 })
}
