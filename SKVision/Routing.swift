import Foundation

enum Route {
  enum Engine { case web, youtube }

  static func https(_ text: String) -> URL? {
    guard let c = URLComponents(string: text), c.scheme?.lowercased() == "https",
      let host = c.host, !host.isEmpty, !host.contains(" "), c.user == nil, c.password == nil
    else { return nil }
    return c.url
  }

  static func address(_ raw: String, engine: Engine) -> URL? {
    let s = raw.trimmingCharacters(in: .whitespacesAndNewlines)
    guard !s.isEmpty else {
      return engine == .youtube ? URL(string: "https://m.youtube.com/") : nil
    }
    let lower = s.lowercased()
    if lower.hasPrefix("https://") { return https(s) }
    if lower.hasPrefix("http://") { return https("https://" + s.dropFirst(7)) }
    if s.contains("://") || s.hasPrefix("//")
      || ["javascript:", "data:", "file:", "blob:", "mailto:", "tel:"].contains(
        where: lower.hasPrefix)
    {
      return nil
    }
    let host = lower.prefix { !"/?#:".contains($0) }
    if !s.contains(where: { $0.isWhitespace }), host.contains("."),
      engine == .web
        || ["youtu.be", "youtube.com", "m.youtube.com", "www.youtube.com"].contains(String(host))
    {
      return https("https://" + s)
    }
    if engine == .web && (lower == "youtube" || lower == "you tube") {
      return URL(string: "https://m.youtube.com/")
    }
    var parts = URLComponents(
      string: engine == .web ? "https://search.brave.com/search" : "https://m.youtube.com/results")
    parts?.queryItems = [URLQueryItem(name: engine == .web ? "q" : "search_query", value: s)]
    let encoded = parts?.percentEncodedQuery?.replacingOccurrences(of: "+", with: "%2B")
    parts?.percentEncodedQuery = encoded
    return parts?.url
  }

  static func movie(_ u: URL) -> Bool {
    ["mov", "mp4", "m4v", "m3u8"].contains(u.pathExtension.lowercased())
  }

  // The loopback origin serves only the packaged XR directory.
  static func asset(_ target: String, token: String) -> String? {
    let path = String(target.prefix { $0 != "?" })
    let prefix = "/" + token + "/"
    guard path.hasPrefix(prefix) else { return nil }
    let suffix = String(path.dropFirst(prefix.count))
    if suffix.isEmpty { return "index.html" }
    guard suffix.utf8.count < 256,
      suffix.split(separator: "/", omittingEmptySubsequences: false).allSatisfy({
        !$0.isEmpty && !$0.hasPrefix(".")
          && $0.allSatisfy { $0.isASCII && ($0.isLetter || $0.isNumber || "-_.".contains($0)) }
      })
    else { return nil }
    return suffix
  }
}

struct Hold {
  var key = ""
  var started = 0.0
  var fired = false
  var last = -1.0
  var x = 0.0
  var y = 0.0

  mutating func update(
    _ id: String, x px: Double, y py: Double, time: Double, duration: Double = 0.86
  ) -> Bool {
    guard time > last else { return false }
    let gap = time - last
    last = time
    if id.isEmpty || id != key || gap > 0.38 || (id == "page" && hypot(px - x, py - y) > 0.045) {
      key = id
      started = time
      x = px
      y = py
      fired = false
      return false
    }
    guard !fired, time - started >= duration else { return false }
    fired = true
    return true
  }
}

// Codable browser metadata is independent of WebKit and can be tested without an iOS device.
struct BrowsingVisit: Codable, Equatable, Identifiable {
  var id: UUID = UUID()
  let address: String
  let title: String
  var label: String?
  var visited: Date = Date()
  var displayTitle: String { label?.isEmpty == false ? label! : title }
}
struct BrowserTab: Codable, Equatable, Identifiable {
  var id = UUID()
  var address: String?
  var title = "New tab"
  var scroll: Double = 0
  var incognito = false
  var desktop = false
}
struct BrowserLedger: Codable, Equatable {
  var visits: [BrowsingVisit] = []
  var tabs: [BrowserTab] = []
  var selected: UUID?
  var closed: [BrowserTab] = []
  var recording = true
  static let limit = 1800
  static let tabLimit = 8

  mutating func visit(_ url: URL, title: String, privateMode: Bool, now: Date = Date()) {
    guard recording, !privateMode, let address = Route.https(url.absoluteString)?.absoluteString else { return }
    let safeTitle = String(title.prefix(240))
    if let previous = visits.first, previous.address == address, now.timeIntervalSince(previous.visited) < 15 {
      let label = previous.label
      visits[0] = BrowsingVisit(id: previous.id, address: address, title: safeTitle, label: label, visited: now)
    } else {
      visits.insert(BrowsingVisit(address: address, title: safeTitle, visited: now), at: 0)
    }
    if visits.count > Self.limit { visits.removeLast(visits.count - Self.limit) }
  }
  mutating func remove(_ id: UUID) { visits.removeAll { $0.id == id } }
  mutating func rename(_ id: UUID, label: String) {
    if let i = visits.firstIndex(where: { $0.id == id }) {
      let clean = String(label.trimmingCharacters(in: .whitespacesAndNewlines).prefix(120))
      visits[i].label = clean.isEmpty ? nil : clean
    }
  }
  mutating func clear(since: Date? = nil) {
    if let since { visits.removeAll { $0.visited >= since } } else { visits.removeAll() }
  }
  func search(_ query: String) -> [BrowsingVisit] {
    let q = query.trimmingCharacters(in: .whitespacesAndNewlines)
    if q.isEmpty { return visits }
    return visits.filter { $0.displayTitle.localizedCaseInsensitiveContains(q) || $0.title.localizedCaseInsensitiveContains(q) || $0.address.localizedCaseInsensitiveContains(q) }
  }
  func forDisk() -> BrowserLedger {
    var x = self
    x.tabs = tabs.filter { !$0.incognito && $0.address.flatMap(Route.https) != nil }
    x.closed = Array(closed.filter { !$0.incognito && $0.address.flatMap(Route.https) != nil }.prefix(8))
    if !x.tabs.contains(where: { $0.id == selected }) { x.selected = x.tabs.first?.id }
    return x
  }
}

enum BrowserAction: Equatable {
  case scroll(Double), navigate(String, Bool), back, forward, reload, play, pause, toggleVideo, seek(Double), history, tabs, bookmark, newTab, reader, close, cinema, explain, unknown
  static func parse(_ speech: String) -> BrowserAction {
    var raw = speech.trimmingCharacters(in: .whitespacesAndNewlines)
    var s = raw.lowercased()
    if let prefix = raw.range(of: #"^(?:(?:hey|hi|hello|okay|ok)\s+)?(?:jarvis|jarviss|jervis|jar vis)[,.!:\s]+"#, options: [.regularExpression,.caseInsensitive]) {
      raw.removeSubrange(prefix); s=raw.lowercased()
    }
    s = s.trimmingCharacters(in: CharacterSet.whitespacesAndNewlines.union(.punctuationCharacters))
    if s.hasPrefix("search youtube for ") { return .navigate(String(raw.dropFirst("search youtube for ".count)), true) }
    if s.hasPrefix("search for ") { return .navigate(String(raw.dropFirst(11)), false) }
    if s.hasPrefix("open website ") { return .navigate(String(raw.dropFirst(13)), false) }
    if s.hasPrefix("open ") && s.contains(".") { return .navigate(String(raw.dropFirst(5)), false) }
    switch s {
    case "scroll down", "page down": return .scroll(0.68)
    case "scroll up", "page up": return .scroll(-0.68)
    case "scroll down slowly": return .scroll(0.23)
    case "scroll up slowly": return .scroll(-0.23)
    case "go back", "back": return .back
    case "go forward", "forward": return .forward
    case "refresh", "reload": return .reload
    case "play", "play video", "resume video": return .play
    case "pause", "pause video": return .pause
    case "toggle video": return .toggleVideo
    case "skip forward": return .seek(10)
    case "skip back": return .seek(-10)
    case "history", "open history", "browsing history": return .history
    case "open tabs", "tabs": return .tabs
    case "bookmark this", "save page": return .bookmark
    case "new tab": return .newTab
    case "reader mode", "open reader": return .reader
    case "return to world", "close browser": return .close
    case "watch in cinema", "play in cinema": return .cinema
    case "explain this webpage", "summarise this webpage", "summarize this webpage": return .explain
    default: return .unknown
    }
  }
}

struct MovieProgress: Codable {
  let title: String
  var time: Double
  var duration: Double
  var updated: Date
  private static let storageKey="skv9.movie-progress"
  static func key(_ url:URL)->String {
    if url.isFileURL{return "local:"+url.lastPathComponent}
    return url.absoluteString
  }
  static func records()->[String:MovieProgress] {
    UserDefaults.standard.data(forKey:storageKey).flatMap{try? JSONDecoder().decode([String:MovieProgress].self,from:$0)} ?? [:]
  }
  static func get(_ url:URL)->MovieProgress? {records()[key(url)]}
  static func save(_ url:URL,time:Double,duration:Double){
    guard time.isFinite,time>=0,duration.isFinite else{return}
    var data=records();let k=key(url)
    if duration>0,time>=duration-5{data.removeValue(forKey:k)}
    else{data[k]=MovieProgress(title:url.lastPathComponent,time:time,duration:duration,updated:Date())}
    data=Dictionary(uniqueKeysWithValues:data.sorted{$0.value.updated>$1.value.updated}.prefix(120).map{($0.key,$0.value)})
    UserDefaults.standard.set(try? JSONEncoder().encode(data),forKey:storageKey)
  }
  static func remove(_ k:String){var x=records();x.removeValue(forKey:k);UserDefaults.standard.set(try? JSONEncoder().encode(x),forKey:storageKey)}
  static func clear(){UserDefaults.standard.removeObject(forKey:storageKey)}
}
