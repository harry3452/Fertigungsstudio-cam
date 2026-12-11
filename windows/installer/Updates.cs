// GitHub release update policy and bounded download. Apache-2.0.
using System;
using System.IO;
using System.Net;
using System.Text;
using System.Text.RegularExpressions;
using System.Security.Cryptography;
using System.Collections.Generic;
using System.Web.Script.Serialization;
namespace PathForge {
internal sealed class UpdateCandidate {
 public string Version,Url,Sha256,Notes; public long Size;
}
internal static class Updates {
 public const string Current="0.3.10-preview.20261211";
 public const string Repo="harry3452/Fertigungsstudio-cam";
 public const string Api="https://api.github.com/repos/"+Repo+"/releases?per_page=50";
 static readonly Regex Tag=new Regex(@"^v?(\d+)\.(\d+)\.(\d+)-preview\.(\d{8})$");
 public static Version ParseVersion(string s) { var m=Tag.Match(s??"");if(!m.Success)return null; int a,b,c,d;if(!int.TryParse(m.Groups[1].Value,out a)||!int.TryParse(m.Groups[2].Value,out b)||!int.TryParse(m.Groups[3].Value,out c)||!int.TryParse(m.Groups[4].Value,out d))return null;return new Version(a,b,c,d); }
 public static UpdateCandidate Select(string text,string current) {
  var serializer=new JavaScriptSerializer {MaxJsonLength=8000000};var all=serializer.DeserializeObject(text) as object[];if(all==null)throw new IOException("Invalid release response");var present=ParseVersion(current);if(present==null)throw new IOException("Invalid installed version");UpdateCandidate best=null;Version highest=present;
  foreach(object value in all) {var r=value as Dictionary<string,object>;if(r==null||!r.ContainsKey("draft")||!(r["draft"] is bool)||(bool)r["draft"])continue;
   string tag=Get(r,"tag_name"),version=tag.TrimStart('v');var v=ParseVersion(tag);if(v==null||v<=highest)continue;var assets=r.ContainsKey("assets")?r["assets"] as object[]:null;if(assets==null)continue;var expected="CNC-PathForge-Studio-"+v.Major+"."+v.Minor+"."+v.Build+"-preview-Windows-x64-Setup.exe";
   foreach(var item in assets){var a=item as Dictionary<string,object>;if(a==null||Get(a,"name")!=expected||Get(a,"state")!="uploaded")continue;string url=Get(a,"browser_download_url"),digest=Get(a,"digest");long size;if(!long.TryParse(Get(a,"size"),out size)||size<1||size>1500000000||!Regex.IsMatch(digest,@"^sha256:[a-fA-F0-9]{64}$")||url!="https://github.com/"+Repo+"/releases/download/"+tag+"/"+expected)continue;best=new UpdateCandidate {Version=version,Url=url,Sha256=digest.Substring(7).ToLowerInvariant(),Size=size,Notes=Get(r,"body")};highest=v;break;}
  }return best;
 }
 static string Get(Dictionary<string,object> d,string key){object v;return d.TryGetValue(key,out v)?Convert.ToString(v):"";}
 public static bool Allowed(Uri u){return u.Scheme=="https"&&u.IsDefaultPort&&string.IsNullOrEmpty(u.UserInfo)&&(u.Host=="github.com"||u.Host=="api.github.com"||u.Host=="release-assets.githubusercontent.com"||u.Host=="objects.githubusercontent.com");}
 static HttpWebResponse Open(string url){ServicePointManager.SecurityProtocol|=SecurityProtocolType.Tls12;Uri uri=new Uri(url);for(int i=0;i<8;i++){if(!Allowed(uri))throw new IOException("Unexpected download host");var req=(HttpWebRequest)WebRequest.Create(uri);req.UserAgent="CNC-PathForge-Studio/"+Current;req.Accept="application/vnd.github+json";req.Headers["X-GitHub-Api-Version"]="2022-11-28";req.AllowAutoRedirect=false;req.Timeout=30000;req.ReadWriteTimeout=30000;var res=(HttpWebResponse)req.GetResponse();int code=(int)res.StatusCode;if(code>=300&&code<400){string next=res.Headers["Location"];res.Dispose();uri=new Uri(uri,next);continue;}if(code!=200){res.Dispose();throw new IOException("Unexpected HTTP status");}return res;}throw new IOException("Too many redirects");}
 public static string ReadReleases(){using(var r=Open(Api))using(var stream=r.GetResponseStream())using(var memory=new MemoryStream()){byte[] b=new byte[32768];int n;while((n=stream.Read(b,0,b.Length))>0){if(memory.Length+n>8000000)throw new IOException("Release metadata too large");memory.Write(b,0,n);}return Encoding.UTF8.GetString(memory.ToArray());}}
 public static string Hash(string file){using(var sha=SHA256.Create())using(var input=File.OpenRead(file))return BitConverter.ToString(sha.ComputeHash(input)).Replace("-","").ToLowerInvariant();}
 public static string Download(UpdateCandidate c,string cache,Action<int> progress){Directory.CreateDirectory(cache);string target=Path.Combine(cache,"setup-"+Guid.NewGuid().ToString("N")+".exe"),partial=target+".part";try{using(var r=Open(c.Url))using(var input=r.GetResponseStream())using(var output=new FileStream(partial,FileMode.CreateNew,FileAccess.Write,FileShare.None)){if(r.ContentLength>0&&r.ContentLength!=c.Size)throw new IOException("Download size mismatch");byte[] b=new byte[131072];long total=0;int n,last=-1;var timer=System.Diagnostics.Stopwatch.StartNew();while((n=input.Read(b,0,b.Length))>0){if(timer.Elapsed.TotalMinutes>30)throw new IOException("Download timed out");total+=n;if(total>c.Size)throw new IOException("Download too large");output.Write(b,0,n);int pct=(int)(total*100/c.Size);if(pct!=last){last=pct;progress(pct);}}if(total!=c.Size)throw new IOException("Incomplete download");}if(Hash(partial)!=c.Sha256)throw new IOException("SHA256 mismatch");File.Move(partial,target);return target;}finally{if(File.Exists(partial))File.Delete(partial);}}
}
}
