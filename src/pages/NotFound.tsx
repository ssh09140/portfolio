import { Link } from "react-router-dom";
import { useMeta } from "../components/Common";
import s from "../styles/Site.module.css";
export default function NotFound() {
  useMeta("Not Found");
  return (
    <section className={s.pageTitle}>
      <span className={s.kicker}>404</span>
      <h1>Not Found.</h1>
      <p>요청한 페이지를 찾을 수 없습니다.</p>
      <Link className={s.primary} to="/">
        홈으로 돌아가기
      </Link>
    </section>
  );
}
