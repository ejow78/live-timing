using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Net.WebSockets;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using System.Web.Script.Serialization;

namespace LsaAccBroadcast
{
    internal static class Program
    {
        private static readonly Dictionary<int, string> SessionTypes = new Dictionary<int, string>
        {
            { 0, "Practice" }, { 4, "Qualifying" }, { 9, "Superpole" }, { 10, "Race" },
            { 11, "Hotlap" }, { 12, "Hotstint" }, { 13, "Hotlap Superpole" }, { 14, "Replay" }
        };

        private static readonly Dictionary<int, string> CarModels = new Dictionary<int, string>
        {
            { 0, "Porsche 991 GT3 R" }, { 1, "Mercedes-AMG GT3" }, { 2, "Ferrari 488 GT3" }, { 3, "Audi R8 LMS" },
            { 4, "Lamborghini Huracan GT3" }, { 5, "McLaren 650S GT3" }, { 6, "Nissan GT-R Nismo GT3 (2018)" },
            { 7, "BMW M6 GT3" }, { 8, "Bentley Continental GT3 (2018)" }, { 9, "Porsche 991 II GT3 Cup" },
            { 12, "Aston Martin V12 Vantage GT3" }, { 15, "Lexus RC F GT3" }, { 16, "Lamborghini Huracan GT3 Evo" },
            { 17, "Honda NSX GT3" }, { 19, "Audi R8 LMS Evo" }, { 20, "Aston Martin V8 Vantage GT3" },
            { 21, "Honda NSX GT3 Evo" }, { 22, "McLaren 720S GT3" }, { 23, "Porsche 991 II GT3 R" },
            { 24, "Ferrari 488 GT3 Evo" }, { 25, "Mercedes-AMG GT3 Evo" }, { 28, "Porsche 992 GT3 Cup" },
            { 30, "BMW M4 GT3" }, { 31, "Audi R8 LMS GT3 evo II" }, { 32, "Ferrari 296 GT3" },
            { 33, "Lamborghini Huracan GT3 EVO2" }, { 34, "Porsche 992 GT3 R" }, { 35, "McLaren 720S GT3 Evo" },
            { 36, "Ford Mustang GT3" }
        };

        private sealed class DriverInfo { public string FirstName; public string LastName; }
        private sealed class EntryInfo
        {
            public int CarModelType;
            public string TeamName;
            public int RaceNumber;
            public List<DriverInfo> Drivers = new List<DriverInfo>();
        }

        private static string GetArg(string[] args, string name, string fallback)
        {
            for (int i = 0; i < args.Length - 1; i++)
                if (args[i] == "--" + name) return args[i + 1];
            return fallback;
        }

        private static void DetectConfig(out int port, out string pass, out string cmdPass, out string foundFile)
        {
            port = 9000; pass = "asd"; cmdPass = ""; foundFile = null;
            string home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
            string[] candidates =
            {
                Path.Combine(home, "Documents", "Assetto Corsa Competizione", "Config", "broadcasting.json"),
                Path.Combine(home, "OneDrive", "Documents", "Assetto Corsa Competizione", "Config", "broadcasting.json"),
                Path.Combine(home, "OneDrive", "Documentos", "Assetto Corsa Competizione", "Config", "broadcasting.json")
            };
            var ser = new JavaScriptSerializer();
            foreach (string f in candidates)
            {
                try
                {
                    if (!File.Exists(f)) continue;
                    string txt = File.ReadAllText(f, Encoding.UTF8).TrimStart('\uFEFF');
                    var obj = ser.Deserialize<Dictionary<string, object>>(txt);
                    if (obj == null) continue;
                    if (obj.ContainsKey("updListenerPort")) port = Convert.ToInt32(obj["updListenerPort"]);
                    else if (obj.ContainsKey("udpListenerPort")) port = Convert.ToInt32(obj["udpListenerPort"]);
                    if (obj.ContainsKey("connectionPassword") && obj["connectionPassword"] != null) pass = obj["connectionPassword"].ToString();
                    if (obj.ContainsKey("commandPassword") && obj["commandPassword"] != null) cmdPass = obj["commandPassword"].ToString();
                    foundFile = f;
                    return;
                }
                catch { }
            }
        }

        private static byte[] WriteAccString(string s)
        {
            byte[] data = Encoding.UTF8.GetBytes(s ?? "");
            byte[] res = new byte[2 + data.Length];
            BitConverter.GetBytes((ushort)data.Length).CopyTo(res, 0);
            data.CopyTo(res, 2);
            return res;
        }

        private static string ReadAccString(BinaryReader r)
        {
            ushort len = r.ReadUInt16();
            byte[] bytes = r.ReadBytes(len);
            return Encoding.UTF8.GetString(bytes);
        }

        private static void ReadLap(BinaryReader r, out int lapMs, out int[] splits)
        {
            lapMs = r.ReadInt32();
            r.ReadUInt16();
            r.ReadUInt16();
            byte splitCount = r.ReadByte();
            splits = new int[splitCount];
            for (int i = 0; i < splitCount; i++) splits[i] = r.ReadInt32();
            r.ReadByte(); r.ReadByte(); r.ReadByte(); r.ReadByte();
        }

        private static void SendRegister(UdpClient udp, IPEndPoint ep, string pass, string cmdPass, int intervalMs)
        {
            using (var ms = new MemoryStream())
            using (var w = new BinaryWriter(ms))
            {
                w.Write((byte)1);
                w.Write((byte)4);
                w.Write(WriteAccString("LSA Broadcast Agent"));
                w.Write(WriteAccString(pass));
                w.Write(intervalMs);
                w.Write(WriteAccString(cmdPass));
                byte[] pkt = ms.ToArray();
                udp.Send(pkt, pkt.Length, ep);
            }
        }

        private static void SendSimple(UdpClient udp, IPEndPoint ep, byte msgType, int connId)
        {
            byte[] pkt = new byte[5];
            pkt[0] = msgType;
            BitConverter.GetBytes(connId).CopyTo(pkt, 1);
            udp.Send(pkt, pkt.Length, ep);
        }

        private static void Main(string[] args)
        {
            ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
            int dPort; string dPass; string dCmd; string cfgFile;
            DetectConfig(out dPort, out dPass, out dCmd, out cfgFile);

            string targetUrl = GetArg(args, "url", "https://live.latamsimracing.com").TrimEnd('/');
            string secret = GetArg(args, "secret", "LaTaM2026");
            string accHost = GetArg(args, "acc-host", "127.0.0.1");
            int accPort = int.Parse(GetArg(args, "acc-port", dPort.ToString()));
            string accPass = GetArg(args, "acc-pass", dPass);
            string accCmdPass = GetArg(args, "cmd-pass", dCmd);
            int intervalMs = int.Parse(GetArg(args, "interval", "500"));

            Console.WriteLine("===============================================");
            Console.WriteLine("  LATAM SimRacing Alliance - ACC Broadcast");
            Console.WriteLine("===============================================");
            Console.WriteLine(cfgFile != null
                ? "Config ACC detectada: " + cfgFile + " (puerto " + accPort + ")"
                : "Usando puerto ACC " + accPort + " (defaults)");
            Console.WriteLine("Conectando a ACC en " + accHost + ":" + accPort + "...");
            Console.WriteLine("Destino: " + targetUrl);

            var udp = new UdpClient();
            var ep = new IPEndPoint(IPAddress.Parse(accHost), accPort);
            int connectionId = -1;
            var entries = new Dictionary<int, EntryInfo>();
            var carStates = new Dictionary<int, Dictionary<string, object>>();
            var carLastSeenMs = new Dictionary<int, long>();
            var lockObj = new object();

            string trackName = "";
            int trackMeters = 0;
            string sessionType = "Practice";
            string phase = "";
            double timeLeftMs = 0;
            int ambientTemp = 20;
            int trackTemp = 25;
            int rainLevel = 0;
            int wetness = 0;
            int bestSessionLapMs = 0;

            SendRegister(udp, ep, accPass, accCmdPass, intervalMs);

            var recvThread = new Thread(() =>
            {
                IPEndPoint remote = new IPEndPoint(IPAddress.Any, 0);
                while (true)
                {
                    try
                    {
                        byte[] buf = udp.Receive(ref remote);
                        using (var ms = new MemoryStream(buf))
                        using (var r = new BinaryReader(ms))
                        {
                            byte msgType = r.ReadByte();
                            if (msgType == 1)
                            {
                                connectionId = r.ReadInt32();
                                bool ok = r.ReadByte() != 0;
                                r.ReadByte();
                                string err = ReadAccString(r);
                                if (ok)
                                {
                                    Console.WriteLine("Conectado a ACC Broadcasting (connectionId=" + connectionId + ")");
                                    SendSimple(udp, ep, 10, connectionId);
                                    SendSimple(udp, ep, 11, connectionId);
                                }
                                else
                                {
                                    Console.WriteLine("Error de registro ACC: " + err);
                                }
                            }
                            else if (msgType == 2)
                            {
                                r.ReadUInt16(); r.ReadUInt16();
                                byte st = r.ReadByte();
                                byte ph = r.ReadByte();
                                r.ReadSingle();
                                float endMs = r.ReadSingle();
                                r.ReadInt32();
                                ReadAccString(r); ReadAccString(r); ReadAccString(r);
                                if (r.ReadByte() != 0) { r.ReadSingle(); r.ReadSingle(); }
                                r.ReadInt32();
                                int amb = r.ReadByte();
                                int trk = r.ReadByte();
                                r.ReadByte();
                                int rain = r.ReadByte() * 10;
                                int wet = r.ReadByte() * 10;
                                int bestMs; int[] sp;
                                ReadLap(r, out bestMs, out sp);

                                lock (lockObj)
                                {
                                    sessionType = SessionTypes.ContainsKey(st) ? SessionTypes[st] : "Sesion " + st;
                                    phase = ph.ToString();
                                    timeLeftMs = Math.Max(0, endMs);
                                    ambientTemp = amb; trackTemp = trk; rainLevel = rain; wetness = wet;
                                    bestSessionLapMs = bestMs > 0 ? bestMs : 0;
                                }
                            }
                            else if (msgType == 3)
                            {
                                int carIndex = r.ReadUInt16();
                                int driverIndex = r.ReadUInt16();
                                r.ReadByte();
                                int gear = r.ReadByte();
                                float wx = r.ReadSingle();
                                float wy = r.ReadSingle();
                                float yaw = r.ReadSingle();
                                int carLoc = r.ReadByte();
                                int kmh = r.ReadUInt16();
                                int pos = r.ReadUInt16();
                                int cupPos = r.ReadUInt16();
                                r.ReadUInt16();
                                float spline = r.ReadSingle();
                                int laps = r.ReadUInt16();
                                int deltaMs = r.ReadInt32();
                                int bestMs, lastMs, curMs;
                                int[] bestSp, lastSp, curSp;
                                ReadLap(r, out bestMs, out bestSp);
                                ReadLap(r, out lastMs, out lastSp);
                                ReadLap(r, out curMs, out curSp);

                                lock (lockObj)
                                {
                                    EntryInfo entry;
                                    entries.TryGetValue(carIndex, out entry);
                                    string drvName = "Auto #" + (entry != null ? entry.RaceNumber : carIndex);
                                    if (entry != null && entry.Drivers.Count > 0)
                                    {
                                        var d = driverIndex < entry.Drivers.Count ? entry.Drivers[driverIndex] : entry.Drivers[0];
                                        drvName = (d.FirstName + " " + d.LastName).Trim();
                                    }
                                    string model = entry != null && CarModels.ContainsKey(entry.CarModelType)
                                        ? CarModels[entry.CarModelType]
                                        : "GT3";

                                    carStates[carIndex] = new Dictionary<string, object>
                                    {
                                        { "carId", carIndex },
                                        { "raceNumber", entry != null ? entry.RaceNumber : carIndex },
                                        { "driverName", drvName },
                                        { "teamName", entry != null ? entry.TeamName : "" },
                                        { "carModel", model },
                                        { "position", pos },
                                        { "cupPosition", cupPos },
                                        { "kmh", kmh },
                                        { "gear", gear },
                                        { "worldPosX", wx },
                                        { "worldPosY", wy },
                                        { "yaw", yaw },
                                        { "splinePosition", spline },
                                        { "carLocation", carLoc },
                                        { "laps", laps },
                                        { "deltaMs", deltaMs },
                                        { "bestLapMs", bestMs },
                                        { "lastLapMs", lastMs },
                                        { "currentLapMs", curMs },
                                        { "bestSplitsMs", bestSp },
                                        { "lastSplitsMs", lastSp }
                                    };
                                    carLastSeenMs[carIndex] = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
                                    if (entry == null) SendSimple(udp, ep, 10, connectionId);
                                }
                            }
                            else if (msgType == 5)
                            {
                                r.ReadInt32();
                                string trk = ReadAccString(r);
                                r.ReadInt32();
                                int meters = r.ReadInt32();
                                lock (lockObj) { trackName = trk; trackMeters = meters; }
                                Console.WriteLine("Circuito detectado: " + trk + " (" + meters + "m)");
                            }
                            else if (msgType == 6)
                            {
                                int carIndex = r.ReadUInt16();
                                int modelType = r.ReadByte();
                                string team = ReadAccString(r);
                                int raceNum = r.ReadInt32();
                                r.ReadByte(); r.ReadByte(); r.ReadUInt16();
                                byte drvCount = r.ReadByte();
                                var info = new EntryInfo { CarModelType = modelType, TeamName = team, RaceNumber = raceNum };
                                for (int i = 0; i < drvCount; i++)
                                {
                                    string fn = ReadAccString(r);
                                    string ln = ReadAccString(r);
                                    ReadAccString(r);
                                    r.ReadByte(); r.ReadUInt16();
                                    info.Drivers.Add(new DriverInfo { FirstName = fn, LastName = ln });
                                }
                                lock (lockObj) { entries[carIndex] = info; }
                            }
                        }
                    }
                    catch { }
                }
            }) { IsBackground = true };
            recvThread.Start();

            var jsonSer = new JavaScriptSerializer();
            ClientWebSocket ws = null;
            bool sentOnce = false;
            string wsUrl = (targetUrl.StartsWith("https", StringComparison.OrdinalIgnoreCase)
                ? "wss" + targetUrl.Substring(5)
                : "ws" + targetUrl.Substring(4)) + "/api/acc/broadcast/ws?secret=" + Uri.EscapeDataString(secret);

            while (true)
            {
                Thread.Sleep(intervalMs);
                if (connectionId < 0)
                {
                    SendRegister(udp, ep, accPass, accCmdPass, intervalMs);
                    continue;
                }

                string jsonPayload = null;
                int carCount = 0;
                lock (lockObj)
                {
                    long nowUtc = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
                    var staleIds = new List<int>();
                    foreach (var kv in carLastSeenMs)
                    {
                        if (nowUtc - kv.Value > 4000) staleIds.Add(kv.Key);
                    }
                    foreach (int sid in staleIds)
                    {
                        carLastSeenMs.Remove(sid);
                        carStates.Remove(sid);
                    }

                    if (carStates.Count == 0) continue;
                    carCount = carStates.Count;
                    var carsList = new List<Dictionary<string, object>>(carStates.Values);
                    var body = new Dictionary<string, object>
                    {
                        { "trackName", trackName },
                        { "trackMeters", trackMeters },
                        { "sessionType", sessionType },
                        { "phase", phase },
                        { "timeLeftMs", timeLeftMs },
                        { "ambientTemp", ambientTemp },
                        { "trackTemp", trackTemp },
                        { "rainLevel", rainLevel },
                        { "wetness", wetness },
                        { "bestSessionLapMs", bestSessionLapMs },
                        { "cars", carsList }
                    };
                    jsonPayload = jsonSer.Serialize(body);
                }

                try
                {
                    if (ws == null || ws.State != WebSocketState.Open)
                    {
                        if (ws != null) { try { ws.Dispose(); } catch { } }
                        ws = new ClientWebSocket();
                        ws.ConnectAsync(new Uri(wsUrl), CancellationToken.None).Wait(4000);
                        if (ws.State == WebSocketState.Open)
                            Console.WriteLine("WebSocket conectado al servidor Live Timing");
                    }
                    if (ws.State == WebSocketState.Open)
                    {
                        byte[] bytes = Encoding.UTF8.GetBytes(jsonPayload);
                        ws.SendAsync(new ArraySegment<byte>(bytes), WebSocketMessageType.Text, true, CancellationToken.None).Wait(3000);
                        if (!sentOnce)
                        {
                            sentOnce = true;
                            Console.WriteLine("Enviando telemetria en vivo (" + carCount + " auto/s)...");
                        }
                        continue;
                    }
                }
                catch { }

                try
                {
                    var req = (HttpWebRequest)WebRequest.Create(targetUrl + "/api/acc/broadcast/ingest");
                    req.Method = "POST";
                    req.ContentType = "application/json";
                    req.Headers["x-broadcast-secret"] = secret;
                    req.Timeout = 4000;
                    byte[] bytes = Encoding.UTF8.GetBytes(jsonPayload);
                    using (var st = req.GetRequestStream()) st.Write(bytes, 0, bytes.Length);
                    using (var resp = (HttpWebResponse)req.GetResponse())
                    {
                        if (!sentOnce && resp.StatusCode == HttpStatusCode.OK)
                        {
                            sentOnce = true;
                            Console.WriteLine("Enviando telemetria en vivo por HTTP (" + carCount + " auto/s)...");
                        }
                    }
                }
                catch (Exception ex)
                {
                    Console.WriteLine("Error enviando al servidor: " + ex.Message);
                }
            }
        }
    }
}
