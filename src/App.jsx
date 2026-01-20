import Profile from "./components/Profile/Profile";
import FriendList from "./components/FriendList/FriendList";
import TransactionHistory from "./components/TransactionHistory/TransactionHistory";

import userData from "./userData.json";
import friends from "./friends.json";
import transactions from "./transactions.json";

import styles from "./App.module.css";

export default function App() {
  return (
    <div className={styles.container}>
      <div className={styles.leftColumn}>
        <Profile
          name={userData.username}
          tag={userData.tag}
          location={userData.location}
          image={userData.avatar}
          stats={userData.stats}
        />

        <FriendList friends={friends} />
      </div>

      <div className={styles.rightColumn}>
        <TransactionHistory items={transactions} />
      </div>
    </div>
  );
}
