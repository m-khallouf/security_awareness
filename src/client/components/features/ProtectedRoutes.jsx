import { useUser } from "../../context/UserProvider";
import { useNavigate } from "@solidjs/router";
import { Show, onMount } from "solid-js";

export default function ProtectedRoute(props) {
  const { user, isLoading } = useUser();
  const navigate = useNavigate();

  onMount(() => {
    if (!isLoading() && !user()) {
      navigate("/login", { replace: true });
    }
  });

  return (
    <Show when={!isLoading() && user()} fallback={null}>
      {props.children}
    </Show>
  );
}