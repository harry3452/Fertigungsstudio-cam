using System;
using System.IO;
using System.Security.Cryptography;
public static class PathForgeDrawingVerify {
 public static void Files(string root,string[] relative,long[] sizes,string[] hashes) {
  string prefix=Path.GetFullPath(root).TrimEnd('\\')+"\\";
  using(var sha=SHA256.Create()) for(int i=0;i<relative.Length;i++) {
   string path=Path.GetFullPath(Path.Combine(root,relative[i].Replace('/','\\')));
   if(!path.StartsWith(prefix,StringComparison.OrdinalIgnoreCase))throw new IOException("Invalid package path.");
   var info=new FileInfo(path);if(!info.Exists||info.Length!=sizes[i])throw new IOException("Missing or changed file: "+relative[i]);
   string value;using(var file=new FileStream(path,FileMode.Open,FileAccess.Read,FileShare.Read,1048576))value=BitConverter.ToString(sha.ComputeHash(file)).Replace("-","");
   if(!String.Equals(value,hashes[i],StringComparison.OrdinalIgnoreCase))throw new IOException("Hash mismatch: "+relative[i]);
   if((i+1)%1000==0)Console.WriteLine("Pruefung / Verify: "+(i+1)+" / "+relative.Length);
  }
 }
}
