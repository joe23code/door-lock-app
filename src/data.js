// SAMPLE DATA from the build guide. Replace with live ESP32 readings later.
export const sample = {
  status: { locked: true, doorClosed: true, people: 2, lightOn: true, failedTries: 0 },
  entries: 2,
  exits: 0,
  alert: 'Access denied, unknown RFID tag at 08:02:44',
  log: [
    { id: '1', type: 'People', title: 'Entry (+1)', detail: 'Count: 2, light ON', time: '08:14:22' },
    { id: '2', type: 'Access', title: 'Access granted', detail: 'RFID card authorized', time: '08:14:18' },
    { id: '3', type: 'Light', title: 'Light turned on', detail: 'Room occupied', time: '08:09:05' },
    { id: '4', type: 'People', title: 'Entry (+1)', detail: 'Count: 1, light ON', time: '08:09:05' },
    { id: '5', type: 'Access', title: 'Access granted', detail: 'Keypad PIN correct', time: '08:09:01' },
    { id: '6', type: 'Access', title: 'Access denied', detail: 'Unknown RFID tag', time: '08:02:44', denied: true },
  ],
  history: [
    { time: '8:02', count: 0 },
    { time: '8:09', count: 1 },
    { time: '8:14', count: 2 },
  ],
  cards: [
    { id: 'white', name: 'White card', allowed: true },
    { id: 'fob', name: 'Keyfob tag', allowed: true },
  ],
  pins: [
    ['MFRC522 RFID reader', 'GPIO 5, 18, 23, 19, 22'],
    ['4x4 keypad rows', 'GPIO 13, 12, 14, 27'],
    ['4x4 keypad columns', 'GPIO 26, 25, 33, 32'],
    ['IR sensors (out / in)', 'GPIO 34 / 35'],
    ['Reed switch', 'GPIO 4'],
    ['SG90 servo latch', 'GPIO 15'],
    ['Relay + ceiling lamp', 'GPIO 21'],
    ['Green / red LED, buzzer', 'GPIO 2 / 16 / 17'],
  ],
};
