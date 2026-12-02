/* Setup uses the same modeless left sidebar as operation editors. */
(function(root){'use strict';let opening=false;
const titles=new Set(['Setup / Aufspannung','Rohteil und Material','Materialverwaltung','Material bearbeiten','Material hinzufügen','Nullpunkt wählen und Achsen ausrichten']);
root.FertigungsstudioSetupPanel={handles:title=>titles.has(String(title)),get opening(){return opening;},open(title,body){opening=true;try{return root.FertigungsstudioStudio.showDialog(title,body);}finally{opening=false;}}};
})(globalThis);
