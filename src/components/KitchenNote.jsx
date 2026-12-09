export default function KitchenNote() {
  return (
    <aside className="kitchen-note" aria-label="From our kitchen">
      <div className="wrap kitchen-note-layout">
        <p className="kitchen-note-statement">
          <em>Cooked after you order.</em> From our family kitchen.
        </p>
        <a className="kitchen-note-link" href="#tiffin">
          See the daily tiffin <span aria-hidden="true">↗</span>
        </a>
      </div>
    </aside>
  );
}
