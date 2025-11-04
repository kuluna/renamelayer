const { entrypoints } = require("uxp");

entrypoints.setup({
  panels: {
    vanilla: {
      show(node) {
      }
    }
  }
});

function renameLayers() {
  const search = document.getElementById("regex").value;
  const replace = document.getElementById("replace").value;
  const regex = new RegExp(search, "g")

  const app = require("photoshop").app;
  const core = require("photoshop").core;
  // write permission
  core.executeAsModal(() => {
    const allLayers = app.activeDocument.layers;
    
    // rename
    renames(allLayers, regex, replace);
  }, {
    commandName: "Rename Layers"
  });
}

function renames(layers, regex, replace) {
  layers.forEach(layer => {
    if (layer.layers && layer.layers.length > 0) {
      renames(layer.layers, regex, replace);
    }

    const visible = layer.visible;
    const newName = layer.name.replace(regex, replace);
    layer.name = newName;
    layer.visible = visible;
  });
}

document.getElementById("btnRename").addEventListener("click", renameLayers);
