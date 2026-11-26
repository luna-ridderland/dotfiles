import app from "ags/gtk4/app"

import { Astal } from "ags/gtk4"
import { createPoll } from "ags/time"
import { monitorFile } from "ags/file"

app.start({
  main() {
    const { TOP, LEFT, RIGHT } = Astal.WindowAnchor
    const clock = createPoll("", 1000, "date")

    return (
      <window visible anchor={TOP | RIGHT}>
        <label label={clock} />
      </window>
    )
  },
})