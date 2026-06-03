import { useEffect, useState } from "react";

function App() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyc2o0MDU5QGdtYWlsLmNvbSIsImV4cCI6MTc4MDQ3Nzc3MCwiaWF0IjoxNzgwNDc2ODcwLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiY2Q4NDI0NmYtODBiNi00NGFhLTk2MjUtZTE2NGE2ZTNmYWZkIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicmFqYXQgc2luZ2ggamFtd2FsIiwic3ViIjoiYjYwZTU1ZDItY2E5Mi00MDUxLWJlZTAtYTZlNTFmZDgxNWQzIn0sImVtYWlsIjoicnNqNDA1OUBnbWFpbC5jb20iLCJuYW1lIjoicmFqYXQgc2luZ2ggamFtd2FsIiwicm9sbE5vIjoiMjMzMDc2NCIsImFjY2Vzc0NvZGUiOiJud3dzS3giLCJjbGllbnRJRCI6ImI2MGU1NWQyLWNhOTItNDA1MS1iZWUwLWE2ZTUxZmQ4MTVkMyIsImNsaWVudFNlY3JldCI6Ik5KZUtGUXVkQVJ0VXVGTWoifQ.jz96JFgFowVLhYCc4nIpRXXV153KPiNCDy0f32ZOiyY";

    fetch("http://4.224.186.213/evaluation-service/notifications", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        const priority = {
          Placement: 3,
          Result: 2,
          Event: 1,
        };

        const sorted = data.notifications
          .sort((a, b) => {
            if (priority[b.Type] !== priority[a.Type]) {
              return priority[b.Type] - priority[a.Type];
            }

            return (
              new Date(b.Timestamp) -
              new Date(a.Timestamp)
            );
          })
          .slice(0, 10);

        setNotifications(sorted);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Top 10 Notifications</h1>

      {notifications.map((item) => (
        <div
          key={item.ID}
          style={{
            border: "1px solid gray",
            padding: "10px",
            margin: "10px 0",
          }}
        >
          <h3>{item.Type}</h3>
          <p>{item.Message}</p>
          <small>{item.Timestamp}</small>
        </div>
      ))}
    </div>
  );
}

export default App;