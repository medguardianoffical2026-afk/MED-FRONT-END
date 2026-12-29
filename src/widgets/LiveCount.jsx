// change these two numbers, or load them from your server
const COUNT = { users: 0, cardsBooked: 0 }

export default function LiveCount() {
  return (
    <div id="mgCount">
      🟢 {COUNT.users.toLocaleString('en-IN')} users · {COUNT.cardsBooked.toLocaleString('en-IN')} cards booked
    </div>
  )
}
