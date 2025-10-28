const canvas = new fabric.Canvas('myCanvas');
  const circle = new fabric.Circle({ radius: 50, fill: 'black', left: 100, top: 100 });
  canvas.add(circle);
 

const textbox = new fabric.Textbox('Edit me', { fill: 'purple' });
canvas.add(textbox)


const triangle = new fabric.Triangle({
    left: 150,      // X position
    top: 100,       // Y position
    width: 100,     // triangle width
    height: 100,    // triangle height
    fill: 'white',   // color inside
    stroke: 'red',// border color
    strokeWidth: 2, // border thickness
    angle: 0        // rotation angle
  });

  // 3️⃣ Canvas me add karo
  canvas.add(triangle);


    const group = new fabric.Group([textbox, circle, triangle], {
    left: 100,
    top: 50,
    angle: 0
  });

  group.set('opacity', 0.8);
canvas.renderAll();
