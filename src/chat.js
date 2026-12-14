export function createConnection(serverUrl, roomId) {
  return {
    Connect() {
      console.log('connecting to"'+ roomId + '" room at' + serverUrl +'...')
    },
    disconnect() {
      console.log('Disconnected from "' + roomId+ '" room at '+ serverUrl);
    }
  }
}