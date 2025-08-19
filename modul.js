function Tigger(object, classname, action = "add") {
  // sabhi currently active boxes ko band karo (except current)
  const allActive = document.querySelectorAll("." + classname);
  allActive.forEach(el => {
    if (el !== object) {
      el.classList.remove(classname);
    }
  });

  // ab current box ke liye action
  if (action === "add") {
    object.classList.add(classname);
  } else if (action === "remove") {
    object.classList.remove(classname);
  } else if (action === "toggle") {
    object.classList.toggle(classname);
  }

  // trigger ko khud detect karna (last clicked element)
  const trigger = document.activeElement;

  // outside click listener
  document.addEventListener("click", (e) => {
    
    if (object.classList.contains(classname)) {
      const clickedInsideBox = object.contains(e.target);
      const clickedOnTrigger = trigger && trigger.contains(e.target);

      if (!clickedInsideBox && !clickedOnTrigger) {
        object.classList.remove(classname);
      }
    }
  });
}

export default Tigger;
