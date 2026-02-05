import { createClient } from '@connectrpc/connect'
import { GreetService } from '@/gen/greet/v1/greet_pb'
import { PokerService } from '@/gen/poker/v1/service_pb'
import { transport } from './grpc-transport'

export const greetClient = createClient(GreetService, transport)
export const pokerClient = createClient(PokerService, transport)
