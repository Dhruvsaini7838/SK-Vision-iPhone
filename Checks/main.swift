import Foundation

func check(_ value: Bool, _ message: String) { if !value { fatalError(message) } }
check(
  Route.address("example.org/a?Case=YES", engine: .web)?.absoluteString
    == "https://example.org/a?Case=YES", "Preserve case")
check(Route.address("youtu.be/AbCdE3iPa_Q", engine: .youtube)?.host == "youtu.be", "Video link")
check(
  Route.address("Spring + autumn & ice", engine: .youtube)?.absoluteString
    == "https://m.youtube.com/results?search_query=Spring%20%2B%20autumn%20%26%20ice",
  "Search escaping")
check(Route.address("sky viewer", engine: .web)?.host == "search.brave.com", "Web search")
for bad in [
  "javascript:alert(1)", "file:///tmp", "data:abc", "https://test:password@site.org/", "//site.org",
] { check(Route.address(bad, engine: .web) == nil, "Scheme validation") }
check(Route.movie(URL(string: "https://test.invalid/title.MP4?t=2")!), "Direct media")
for path in ["/wrong/test", "/t/..", "/t/foo/../z.js", "/t/%2e%2e", "/t/dir//x", "/t/.hidden"] {
  check(Route.asset(path, token: "t") == nil, "Path validation")
}
check(
  Route.asset("/t/vendor/three.module.js?v=64", token: "t") == "vendor/three.module.js",
  "Versioned modules")
var gate = Hold()
var count = 0
for i in 0...26 { if gate.update("abc", x: 0.5, y: 0.2, time: Double(i) / 10.0) { count += 1 } }
check(count == 1, "Hold once")
check(!gate.update("XYZ", x: 0.5, y: 0.2, time: 2.9), "Move target")
check(!gate.update("XYZ", x: 0.5, y: 0.2, time: 4.7), "Stale tracking")
print("PASS: URL routing, YouTube, media, packaged asset paths, dwell timing")
check(Route.address("", engine: .youtube)?.host == "m.youtube.com", "YouTube home")
check(Route.address("  ", engine: .web) == nil, "Blank site")
check(
  Route.address("http://example.org/Case", engine: .web)?.absoluteString
    == "https://example.org/Case", "Upgrade HTTP")
check(
  !Route.movie(URL(string: "https://m.youtube.com/watch?v=abc12345678")!),
  "Player page stays on site")
check(Route.movie(URL(string: "https://cdn.example.org/stream.m3u8?signed=v")!), "HLS")
var page = Hold()
for i in 0...25 {
  check(
    !page.update("page", x: Double(i) / 30, y: 0.5, time: Double(i) / 10.0),
    "Moving should not trigger")
}
check(Route.asset("/t/", token: "t") == "index.html", "XR starts at index")
print("PASS: Home, address upgrade, page versus stream, moving pointer, initial XR request")

var ledger = BrowserLedger()
let a = URL(string:"https://example.org/Case")!
let b = URL(string:"https://example.org/private")!
let old = Date(timeIntervalSince1970:100)
ledger.visit(a,title:"Example page",privateMode:false,now:old)
ledger.visit(b,title:"Private",privateMode:true,now:old)
check(ledger.visits.count == 1,"Private visits are not recorded")
let visitID=ledger.visits[0].id
ledger.rename(visitID,label:"My research")
check(ledger.search("research").count == 1,"Editable searchable labels")
ledger.recording=false
ledger.visit(b,title:"Not recorded",privateMode:false,now:old)
check(ledger.visits.count == 1,"Recording can be disabled")
ledger.recording=true
ledger.visit(b,title:"New visit",privateMode:false,now:Date(timeIntervalSince1970:500))
ledger.clear(since:Date(timeIntervalSince1970:400))
check(ledger.visits.count == 1,"Clear time range")
ledger.remove(visitID)
check(ledger.visits.isEmpty,"Remove individual history")
let normalTab=BrowserTab(address:a.absoluteString),privateTab=BrowserTab(address:b.absoluteString,incognito:true)
ledger.tabs=[normalTab,privateTab];ledger.selected=privateTab.id
check(ledger.forDisk().tabs.count == 1,"Private tabs not persisted")
check(BrowserAction.parse("Hey Jarvis open website https://example.org/Case") == .navigate("https://example.org/Case",false),"Preserve case-sensitive addresses")
check(BrowserAction.parse("scroll down") == .scroll(0.68),"Browser voice scroll")
print("PASS XR9: browser history, edit/delete, range clear, recording gate, private persistence and native voice command routing")
