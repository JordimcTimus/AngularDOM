export function yellowSubmarine(groc: string){
  const titol = document.getElementById(groc)!
  titol.style.color = 'yellow';
}
export function changeSize(taula:any) {
  const tamanyTaula = document.getElementById(taula)!
  tamanyTaula.style.height = "200px";
}
export function countWords(text: string){
  let contParaules = 1;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === " ") {
      contParaules++;
    }
  }
  return contParaules
}

export function CrearImagen(Imagen:string) {
  const contenidor = document.getElementById(Imagen);
  const img = document.createElement("img");
  img.src = "assets/maxresdefault.jpg"
  img.alt = "ERROR"
  img.style.width = "300px";
  // @ts-ignore
  contenidor.appendChild(img);
}

export function veureValors(Select: string, Div: string) {
  const select = document.getElementById(Select) as HTMLSelectElement;
  const div = document.getElementById(Div)!;
  div.innerHTML = Array.from(select.options).map(o => o.text).join('<br>');
}
