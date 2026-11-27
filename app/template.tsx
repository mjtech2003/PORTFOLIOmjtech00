// A template re-mounts on every navigation, which replays the small fade-in.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="view-enter">{children}</div>
}
