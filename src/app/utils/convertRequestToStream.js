import {Readable} from 'stream'

export function convertRequestToStream(req) {
    return Readable.fromWeb(req.body)
}