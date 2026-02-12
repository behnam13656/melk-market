import AdminCard from "../module/AdminCard";
import styles from "./AdminPage.module.css";

function AdminPage({ profiles, users }) {
  return (
    <div>
      <section className={styles.usersSection}>
        <h2>لیست کاربران</h2>
        {users.length ? (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>نام و نام خانوادگی</th>
                  <th>ایمیل</th>
                  <th>نقش</th>
                  <th>تاریخ عضویت</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{`${user.name} ${user.lastname}`}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>{new Date(user.createdAt).toLocaleDateString("fa-IR")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className={styles.text}>کاربری ثبت نشده است.</p>
        )}
      </section>

      <section className={styles.profilesSection}>
        <h2>آگهی‌های در انتظار تایید</h2>
        {profiles.length ? null : (
          <p className={styles.text}>هیج آگهی در انتطار تاییدی وجود ندارد</p>
        )}
        {profiles.map((i) => (
          <AdminCard key={i._id} data={JSON.parse(JSON.stringify(i))} />
        ))}
      </section>
    </div>
  );
}

export default AdminPage;
