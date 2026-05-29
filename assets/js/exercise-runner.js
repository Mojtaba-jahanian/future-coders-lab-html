
let pyodide = null;
let starterCode = "";
const $ = (id) => document.getElementById(id);

function updateLines(){
  const code = $("codeEditor").value;
  const lines = Math.max(1, code.split("\n").length);
  $("lineNumbers").textContent = Array.from({length: lines}, (_,i)=>i+1).join("\n");
}

function showOutput(text){
  $("output").textContent = text || "";
}

async function bootPyodide(){
  const status = $("status");
  try{
    status.textContent = "در حال آماده‌سازی Python...";

    if(typeof loadPyodide === "undefined"){
      throw new Error("فایل Pyodide بارگذاری نشد. اتصال اینترنت یا دسترسی به cdn.jsdelivr.net را بررسی کنید.");
    }

    pyodide = await loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/"
    });

    pyodide.setStdin({
      stdin: () => {
        const answer = window.prompt("برنامه از شما ورودی می‌خواهد:");
        return answer === null ? "" : answer;
      }
    });

    status.textContent = "آماده اجرا ✅";
    $("runBtn").disabled = false;
  }catch(err){
    status.textContent = "خطا در آماده‌سازی Python ⚠️";
    showOutput(String(err));
    console.error(err);
  }
}

async function runCode(){
  if(!pyodide){
    showOutput("Python هنوز آماده نشده است. چند ثانیه صبر کنید و دوباره اجرا را بزنید.");
    return;
  }

  const code = $("codeEditor").value;
  const status = $("status");
  showOutput("");
  status.textContent = "در حال اجرا...";
  $("runBtn").disabled = true;

  let captured = "";
  let jsError = "";

  try{
    pyodide.runPython(`
import sys, io
__fc_old_stdout__ = sys.stdout
__fc_old_stderr__ = sys.stderr
__fc_stdout__ = io.StringIO()
__fc_stderr__ = io.StringIO()
sys.stdout = __fc_stdout__
sys.stderr = __fc_stderr__
`);

    await pyodide.runPythonAsync(code);

  }catch(err){
    jsError = String(err);
  }finally{
    try{
      captured = pyodide.runPython(`
import sys
__fc_result__ = ""
try:
    __fc_result__ = __fc_stdout__.getvalue() + __fc_stderr__.getvalue()
finally:
    sys.stdout = __fc_old_stdout__
    sys.stderr = __fc_old_stderr__
__fc_result__
`);
    }catch(restoreErr){
      jsError += "\n" + String(restoreErr);
    }
  }

  if(jsError){
    showOutput((captured ? captured + "\n" : "") + jsError);
    status.textContent = "خطا در برنامه ⚠️";
  }else{
    showOutput(captured.trim() || "برنامه اجرا شد، اما خروجی چاپ نکرد.");
    status.textContent = "اجرا شد ✅";
  }

  $("runBtn").disabled = false;
}

function resetCode(){
  $("codeEditor").value = starterCode;
  updateLines();
  showOutput("");
  $("status").textContent = pyodide ? "آماده اجرا ✅" : "در حال آماده‌سازی...";
}

async function copyCode(){
  try{
    await navigator.clipboard.writeText($("codeEditor").value);
    $("status").textContent = "کد کپی شد ✅";
  }catch(err){
    $("status").textContent = "کپی خودکار انجام نشد";
  }
}

function downloadCode(){
  const blob = new Blob([$("codeEditor").value], {type:"text/x-python;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = (window.exerciseCode || "future-coders") + ".py";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

window.addEventListener("DOMContentLoaded", () => {
  const editor = $("codeEditor");
  starterCode = editor.value.replace(/^\n/, "");
  editor.value = starterCode;
  updateLines();

  editor.addEventListener("input", updateLines);

  editor.addEventListener("keydown", (ev)=>{
    if(ev.key === "Tab"){
      ev.preventDefault();
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      editor.value = editor.value.substring(0,start) + "    " + editor.value.substring(end);
      editor.selectionStart = editor.selectionEnd = start + 4;
      updateLines();
    }
  });

  $("runBtn").addEventListener("click", runCode);
  $("resetBtn").addEventListener("click", resetCode);
  $("copyBtn").addEventListener("click", copyCode);
  $("downloadBtn").addEventListener("click", downloadCode);

  bootPyodide();
});
