// Mirai loader - After Effects: File > Scripts > Run Script File...
(function () {
  var D = {"parts": [{"name": "Left_Stem_Arch", "shape": {"v": [[460.581, 574.9], [360.156, 377.588], [288.054, 352.289], [288.071, 866.528], [150.397, 866.402], [150.394, 214.643], [298.562, 215.219], [409.115, 246.059], [557.496, 416.019]], "i": [[0.0, 0.0], [59.719892121656244, 44.7730106998901], [26.438685434224965, 0.1429951264199628], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [-34.512127189446744, -18.173938933675327], [-32.05801665445215, -71.09575393917186]], "o": [[-10.09276819347745, -73.94213470135583], [-21.147856357640162, -15.855095529497998], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [39.61938001099303, 0.15458959325760352], [68.08898585562471, 37.5324209967021], [0.0, 0.0]]}, "line": {"v": [[218.7, 901.8], [218.7, 283.5], [319.95, 283.5], [529.2, 611.55]], "i": [[0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, -189.0]], "o": [[0.0, 0.0], [0.0, 0.0], [128.25, 10.8], [0.0, 0.0]]}, "w": 243.00000000000003, "a": 0.0, "b": 0.8}, {"name": "Right_Diagonal", "shape": {"v": [[783.073, 374.448], [594.736, 680.601], [484.087, 865.115], [330.564, 865.038], [389.969, 764.439], [559.859, 482.467], [695.583, 260.851], [770.313, 214.038], [862.901, 213.794], [928.493, 280.252], [929.28, 689.503], [894.499, 690.699], [849.693, 690.591], [783.415, 690.835]], "i": [[0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [-28.251248662513685, 0.07343030414071026], [0.0, 0.0], [-0.06376808354704498, -33.0493227922316], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0]], "o": [[0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [15.294708006595865, -24.97394879076585], [0.0, 0.0], [31.426132063026795, -0.08309203004765026], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0], [0.0, 0.0]]}, "line": {"v": [[371.25, 915.3], [727.65, 314.55], [819.45, 283.5], [857.25, 341.55], [857.25, 733.05]], "i": [[0.0, 0.0], [0.0, 0.0], [-37.800000000000004, 0.0], [0.0, -40.5], [0.0, 0.0]], "o": [[0.0, 0.0], [37.800000000000004, -60.75000000000001], [40.5, 0.0], [0.0, 0.0], [0.0, 0.0]]}, "w": 229.50000000000003, "a": 0.6, "b": 1.5}], "dots": [{"name": "Circle", "shape": {"v": [[927.626, 792.338], [854.965, 864.999], [782.306, 792.338], [854.965, 719.679]], "i": [[0.0, -40.127593917185756], [40.12952616342987, 0.0], [0.0, 40.12952616342987], [-40.127593422499004, 0.0]], "o": [[0.0, 40.12952616342987], [-40.127593422499004, 0.0], [0.0, -40.127593917185756], [40.12952616342987, 0.0]]}, "c": [855.158, 792.49], "a": 1.4}]};
  var FPS = 30, DUR = 3.0, OUT = 2.3, OUTLEN = 0.45;
  app.beginUndoGroup("Mirai Loader");
  if (!app.project) app.newProject();
  var comp = app.project.items.addComp("Mirai_Mark_Loader", 1080, 1080, 1, DUR, FPS);
  comp.bgColor = [1, 1, 1];
  var ctrl = comp.layers.addSolid([1, 1, 1], "Background (hide for alpha)", 1080, 1080, 1, DUR);

  function shapeLayer(name, s) {
    var l = comp.layers.addShape();
    l.name = name;
    l.property("ADBE Transform Group").property("ADBE Position").setValue([0, 0]);
    var g = l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
    g.name = name;
    var sh = new Shape();
    sh.vertices = s.v; sh.inTangents = s.i; sh.outTangents = s.o;
    sh.closed = !s.open;
    g.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group")
      .property("ADBE Vector Shape").setValue(sh);
    return l;
  }
  function contents(l) {
    return l.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group");
  }
  function fill(l) {
    contents(l).addProperty("ADBE Vector Graphic - Fill")
      .property("ADBE Vector Fill Color").setValue([0.137, 0.122, 0.125, 1]);
  }
  function keys(p, times, vals) {
    var k, n, d, ei, eo;
    for (k = 0; k < times.length; k++) p.setValueAtTime(times[k], vals[k]);
    d = (vals[0] instanceof Array) ? 3 : 1;
    for (k = 1; k <= p.numKeys; k++) {
      ei = []; eo = [];
      for (n = 0; n < d; n++) { ei.push(new KeyframeEase(0, 70)); eo.push(new KeyframeEase(0, 70)); }
      p.setTemporalEaseAtKey(k, ei, eo);
    }
  }

  var i, q, fl, m, st, tr;
  for (i = 0; i < D.parts.length; i++) {
    q = D.parts[i];
    fl = shapeLayer(q.name, q.shape); fill(fl);
    q.line.open = true;
    m = shapeLayer(q.name + "_Matte", q.line);
    st = contents(m).addProperty("ADBE Vector Graphic - Stroke");
    st.property("ADBE Vector Stroke Color").setValue([1, 0, 0, 1]);
    st.property("ADBE Vector Stroke Width").setValue(q.w);
    contents(m).addProperty("ADBE Vector Filter - Trim");
    tr = contents(m).property("ADBE Vector Filter - Trim");
    keys(tr.property("ADBE Vector Trim End"), [q.a, q.b], [0, 100]);
    tr = contents(m).property("ADBE Vector Filter - Trim");
    keys(tr.property("ADBE Vector Trim Start"), [OUT + i * 0.05, OUT + i * 0.05 + OUTLEN], [0, 100]);
    m.moveBefore(fl);
    fl.trackMatteType = TrackMatteType.ALPHA;
  }
  for (i = 0; i < D.dots.length; i++) {
    q = D.dots[i];
    fl = shapeLayer(q.name, q.shape); fill(fl);
    var t = fl.property("ADBE Transform Group");
    t.property("ADBE Anchor Point").setValue(q.c);
    t.property("ADBE Position").setValue(q.c);
    var o = OUT + 0.2 + i * 0.05;
    keys(t.property("ADBE Scale"), [q.a, q.a + 0.25, q.a + 0.42, o, o + 0.3],
         [[0,0,100], [118,118,100], [100,100,100], [100,100,100], [0,0,100]]);
  }
  comp.openInViewer();
  app.endUndoGroup();

  var f = File.saveDialog("Save the After Effects project", "After Effects Project:*.aep");
  if (f) {
    if (!/\.aep$/i.test(f.name)) f = new File(f.fsName + ".aep");
    app.project.save(f);
  }
})();
