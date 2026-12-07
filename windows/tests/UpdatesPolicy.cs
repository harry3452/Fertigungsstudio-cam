// Run with: csc /r:System.Web.Extensions.dll Updates.cs tests/UpdatesPolicy.cs; execute resulting console test.
using System;using System.Web.Script.Serialization;using System.Collections.Generic;using System.IO;using PathForge;
class UpdatesPolicy {
 static void Check(bool ok,string msg){if(!ok)throw new Exception(msg);Console.WriteLine("PASS "+msg);}
 static string Fixture(string tag,string digest,bool draft=false,string url=null,long size=123){var v=Updates.ParseVersion(tag);string name="CNC-PathForge-Studio-"+v.Major+"."+v.Minor+"."+v.Build+"-preview-Windows-x64-Setup.exe";return new JavaScriptSerializer().Serialize(new[]{new{tag_name=tag,draft=draft,body="Test notes",assets=new[]{new{name=name,state="uploaded",size=size,digest=digest,browser_download_url=url??"https://github.com/"+Updates.Repo+"/releases/download/"+tag+"/"+name}}}});}
 static void Main(){var current=Updates.ParseVersion(Updates.Current);string sha="sha256:"+new string('a',64),tag=String.Format("v{0}.{1}.{2}-preview.20990101",current.Major,current.Minor,current.Build+1);
 Check(Updates.Select(Fixture(tag,sha),Updates.Current).Version==tag.Substring(1),"newer preview selected");
 Check(Updates.Select(Fixture("v"+Updates.Current,sha),Updates.Current)==null,"same version not offered");
 Check(Updates.Select(Fixture("v0.3.5-preview.20261206",sha),Updates.Current)==null,"downgrade rejected");
 Check(Updates.Select(Fixture(tag,sha,true),Updates.Current)==null,"draft ignored");
 Check(Updates.Select(Fixture(tag,""),Updates.Current)==null,"missing SHA256 rejected");
 Check(Updates.Select(Fixture(tag,sha,false,"https://example.com/setup.exe"),Updates.Current)==null,"foreign installer URL rejected");
 Check(Updates.Select(Fixture(tag,sha,false,null,1500000001),Updates.Current)==null,"oversized installer rejected");
 Check(Updates.ParseVersion("0.3.7-preview.bad")==null,"malformed version rejected");
 Check(!Updates.Allowed(new Uri("http://github.com/a"))&&!Updates.Allowed(new Uri("https://github.com.evil.example/a"))&&!Updates.Allowed(new Uri("https://github.com:444/a")),"insecure or foreign redirects rejected");
 string file=Path.GetTempFileName();try{File.WriteAllText(file,"abc",new System.Text.UTF8Encoding(false));Check(Updates.Hash(file)=="ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad","actual downloaded-file hash");}finally{File.Delete(file);}
 }
}
