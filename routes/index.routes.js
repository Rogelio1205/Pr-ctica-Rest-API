import {Router} from "express"
import {home,marco,abc, ping} from "../controllers/index.controllers.js"
const router = Router()

router.get("/", home)
router.get("/marco", marco)
router.get("/a/b/c", abc)
router.get("/ping", ping)

export default router