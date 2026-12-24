// ax: reads and presses what is on the screen of the test machine (windows, buttons, check boxes), nothing else.
import AppKit
import ApplicationServices
import Foundation

func attr(_ e: AXUIElement, _ n: String) -> AnyObject? {
    var v: CFTypeRef?
    return AXUIElementCopyAttributeValue(e, n as CFString, &v) == .success ? v : nil
}
func s(_ e: AXUIElement, _ n: String) -> String {
    let v = attr(e, n)
    if let t = v as? String { return t }
    if let t = v as? NSAttributedString { return t.string }
    if let t = v as? URL { return t.absoluteString }
    if let t = v as? NSNumber { return t.stringValue }
    return ""
}
func kids(_ e: AXUIElement) -> [AXUIElement] { (attr(e, "AXChildren") as? [AXUIElement]) ?? [] }
func frame(_ e: AXUIElement) -> CGRect {
    var p = CGPoint.zero, z = CGSize.zero
    if let v = attr(e, "AXPosition"), CFGetTypeID(v) == AXValueGetTypeID() { AXValueGetValue(v as! AXValue, .cgPoint, &p) }
    if let v = attr(e, "AXSize"), CFGetTypeID(v) == AXValueGetTypeID() { AXValueGetValue(v as! AXValue, .cgSize, &z) }
    return CGRect(origin: p, size: z)
}
func short(_ t: String, _ n: Int = 260) -> String {
    let one = t.replacingOccurrences(of: "\n", with: " / ")
    return one.count > n ? String(one.prefix(n)) + "..." : one
}
func line(_ e: AXUIElement) -> String {
    let r = frame(e)
    var out = s(e, "AXRole")
    let sub = s(e, "AXSubrole"); if !sub.isEmpty { out += "/" + sub }
    for (k, n) in [("title", "AXTitle"), ("desc", "AXDescription"), ("value", "AXValue"), ("help", "AXHelp"), ("hint", "AXPlaceholderValue"), ("id", "AXIdentifier")] {
        let t = s(e, n); if !t.isEmpty { out += " \(k)=\"\(short(t))\"" }
    }
    if let on = attr(e, "AXEnabled") as? NSNumber, !on.boolValue { out += " disabled" }
    return out + " [\(Int(r.minX)),\(Int(r.minY)) \(Int(r.width))x\(Int(r.height))]"
}
var printed = 0
func tree(_ e: AXUIElement, _ depth: Int, _ web: Bool) {
    if depth > 40 || printed > 5000 { return }
    print(String(repeating: "  ", count: depth) + line(e)); printed += 1
    if s(e, "AXRole") == "AXWebArea" && !web { return }
    for k in kids(e) { tree(k, depth + 1, web) }
}
func all(_ e: AXUIElement, _ web: Bool, _ depth: Int = 0) -> [AXUIElement] {
    if depth > 40 { return [] }
    if s(e, "AXRole") == "AXWebArea" && !web { return [e] }
    return [e] + kids(e).flatMap { all($0, web, depth + 1) }
}
func fail(_ t: String) -> Never { print("ax: " + t); exit(1) }
func apps(_ n: String) -> [NSRunningApplication] {
    let hits = NSWorkspace.shared.runningApplications.filter { $0.localizedName == n || $0.bundleIdentifier == n }
    return hits.filter { $0.activationPolicy == .regular } + hits.filter { $0.activationPolicy != .regular } // on macOS 26 a helper of Safari carries its name
}
func app(_ n: String) -> NSRunningApplication { guard let a = apps(n).first else { fail("no running app \(n)") }; return a }
func root(_ n: String) -> AXUIElement { AXUIElementCreateApplication(app(n).processIdentifier) }
func wins(_ n: String) -> [AXUIElement] { (attr(root(n), "AXWindows") as? [AXUIElement]) ?? [] }
func matches(_ e: AXUIElement, _ role: String, _ text: String) -> Bool {
    if role != "*" && s(e, "AXRole") != role && s(e, "AXSubrole") != role { return false }
    let exact = text.hasPrefix("=")
    let t = exact ? String(text.dropFirst()) : text
    return ["AXTitle", "AXDescription", "AXValue", "AXIdentifier", "AXHelp"].contains { let v = s(e, $0); return exact ? v == t : v.contains(t) }
}
func find(_ n: String, _ role: String, _ text: String, _ nth: Int, _ wait: Double = 6) -> AXUIElement {
    let end = Date().addingTimeInterval(wait)
    repeat {
        let hits = wins(n).flatMap { all($0, true) }.filter { matches($0, role, text) }
        if hits.count > nth { return hits[nth] }
        Thread.sleep(forTimeInterval: 0.3)
    } while Date() < end
    fail("nothing in \(n) with role \(role) and text \(text)")
}
func mouse(_ t: CGEventType, _ p: CGPoint, _ b: CGMouseButton = .left) {
    let e = CGEvent(mouseEventSource: nil, mouseType: t, mouseCursorPosition: p, mouseButton: b)
    e?.flags = []
    if t == .leftMouseDown || t == .leftMouseUp { e?.setIntegerValueField(.mouseEventClickState, value: 1) }
    e?.post(tap: .cghidEventTap)
    usleep(70_000)
}
func click(_ p: CGPoint) { mouse(.mouseMoved, p); mouse(.leftMouseDown, p); mouse(.leftMouseUp, p) }
let codes: [String: CGKeyCode] = ["return": 36, "tab": 48, "space": 49, "delete": 51, "escape": 53, "left": 123, "right": 124, "down": 125, "up": 126, "pagedown": 121, "pageup": 116, "home": 115, "end": 119,
    "a": 0, "s": 1, "d": 2, "f": 3, "h": 4, "g": 5, "z": 6, "x": 7, "c": 8, "v": 9, "b": 11, "q": 12, "w": 13, "e": 14, "r": 15, "y": 16, "t": 17, "1": 18, "2": 19, "3": 20, "4": 21, "6": 22, "5": 23,
    "equal": 24, "9": 25, "7": 26, "minus": 27, "8": 28, "0": 29, "o": 31, "u": 32, "i": 34, "p": 35, "l": 37, "j": 38, "k": 40, "comma": 43, "slash": 44, "n": 45, "m": 46, "period": 47]
func key(_ name: String, _ mods: [String]) {
    guard let c = codes[name] else { fail("no key \(name)") }
    var f: CGEventFlags = []
    for m in mods { f.insert(["cmd": .maskCommand, "shift": .maskShift, "opt": .maskAlternate, "ctrl": .maskControl][m] ?? []) }
    for down in [true, false] {
        let e = CGEvent(keyboardEventSource: nil, virtualKey: c, keyDown: down); e?.flags = f; e?.post(tap: .cghidEventTap); usleep(40_000)
    }
    if !f.isEmpty { let up = CGEvent(source: nil); up?.type = .flagsChanged; up?.flags = []; up?.post(tap: .cghidEventTap); usleep(40_000) } // no key stays held
}
func type(_ text: String) {
    let u = Array(text.utf16)
    for i in stride(from: 0, to: u.count, by: 16) {
        let part = Array(u[i..<min(i + 16, u.count)])
        for down in [true, false] {
            let e = CGEvent(keyboardEventSource: nil, virtualKey: 0, keyDown: down); e?.flags = []
            e?.keyboardSetUnicodeString(stringLength: part.count, unicodeString: part); e?.post(tap: .cghidEventTap); usleep(30_000)
        }
    }
}
func windowList() -> [[String: Any]] { (CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]]) ?? [] }

let a = Array(CommandLine.arguments.dropFirst())
guard let cmd = a.first else { fail("usage: ax trusted|front|tree|windows|find|press|clickon|click|move|scroll|key|type|value|set|bounds|menu|winid|modes|setmode") }
func arg(_ i: Int) -> String { guard a.count > i else { fail("\(cmd): argument \(i) is missing") }; return a[i] }
func nth(_ i: Int) -> Int { a.count > i ? (Int(a[i]) ?? 0) : 0 }
switch cmd {
case "trusted": print(AXIsProcessTrusted())
case "front":
    let x = app(arg(1)); x.activate(options: [.activateAllWindows])
    for _ in 0..<30 { if NSWorkspace.shared.frontmostApplication?.processIdentifier == x.processIdentifier { break }; RunLoop.current.run(until: Date().addingTimeInterval(0.1)) }
    print("front:", NSWorkspace.shared.frontmostApplication?.localizedName ?? "none")
case "tree":
    let web = a.contains("--web")
    let w = wins(arg(1)); print("\(w.count) windows"); w.forEach { tree($0, 0, web) }
case "find": print(line(find(arg(1), arg(2), arg(3), nth(4))))
case "press":
    let e = find(arg(1), arg(2), arg(3), nth(4)); let l = line(e)
    print("press", AXUIElementPerformAction(e, "AXPress" as CFString) == .success ? "ok" : "refused", l)
case "clickon":
    let e = find(arg(1), arg(2), arg(3), nth(4)); let r = frame(e); click(CGPoint(x: r.midX, y: r.midY)); print("click", line(e))
case "click": click(CGPoint(x: Double(arg(1))!, y: Double(arg(2))!))
case "tickwatch": // clicks, then says when the app's window titles change and when the page named TITLE has loaded
    let e = find(arg(1), arg(2), arg(3), 0), r = frame(e), what = line(e)
    click(CGPoint(x: r.midX, y: r.midY)); let start = Date(); print("click", what)
    var last = ""
    while Date().timeIntervalSince(start) < 40 {
        let ms = Int(Date().timeIntervalSince(start) * 1000)
        let names = windowList().filter { ($0["kCGWindowOwnerName"] as? String) == arg(1) && ($0["kCGWindowLayer"] as? Int) == 0 }.map { ($0["kCGWindowName"] as? String) ?? "" }.joined(separator: " | ")
        if names != last { last = names; print("\(ms) ms: windows, front first: \(names)") }
        if names.contains(arg(4)), wins(arg(1)).contains(where: { w in s(w, "AXTitle").contains(arg(4)) && all(w, false).contains { s($0, "AXIdentifier").hasPrefix("BrowserView?IsPageLoaded=true") } }) { print("\(ms) ms: \(arg(4)) has loaded"); exit(0) }
        Thread.sleep(forTimeInterval: 0.05)
    }
    fail("no page named \(arg(4)) within 40 seconds")
case "held": print(CGEventSource.flagsState(.combinedSessionState).rawValue)
case "move": mouse(.mouseMoved, CGPoint(x: Double(arg(1))!, y: Double(arg(2))!))
case "scroll":
    mouse(.mouseMoved, CGPoint(x: Double(arg(1))!, y: Double(arg(2))!))
    CGEvent(scrollWheelEvent2Source: nil, units: .pixel, wheelCount: 1, wheel1: Int32(arg(3))!, wheel2: 0, wheel3: 0)?.post(tap: .cghidEventTap)
case "key": key(arg(1), Array(a.dropFirst(2)))
case "type": type(arg(1))
case "value": print(s(find(arg(1), arg(2), arg(3), nth(4)), "AXValue"))
case "set": print(AXUIElementSetAttributeValue(find(arg(1), arg(2), arg(3), 0), "AXValue" as CFString, arg(4) as CFString) == .success ? "set" : "not set")
case "bounds":
    guard let w = wins(arg(1)).first(where: { s($0, "AXTitle").contains(arg(2)) }) else { fail("no window with \(arg(2))") }
    var p = CGPoint(x: Double(arg(3))!, y: Double(arg(4))!), z = CGSize(width: Double(arg(5))!, height: Double(arg(6))!)
    AXUIElementSetAttributeValue(w, "AXPosition" as CFString, AXValueCreate(.cgPoint, &p)!)
    AXUIElementSetAttributeValue(w, "AXSize" as CFString, AXValueCreate(.cgSize, &z)!)
    print(line(w))
case "menu":
    guard let bar = attr(root(arg(1)), "AXMenuBar") else { fail("no menu bar") }
    var here = bar as! AXUIElement
    for name in a.dropFirst(2) {
        let level = kids(here).flatMap { s($0, "AXRole") == "AXMenu" ? kids($0) : [$0] }
        guard let next = level.first(where: { s($0, "AXTitle") == name || s($0, "AXTitle").hasPrefix(name) }) else { fail("no menu item \(name); there are: " + level.map { s($0, "AXTitle") }.joined(separator: " | ")) }
        here = next
    }
    print("menu", AXUIElementPerformAction(here, "AXPress" as CFString) == .success ? "ok" : "refused", line(here))
case "menus":
    guard let bar = attr(root(arg(1)), "AXMenuBar") else { fail("no menu bar") }
    tree(bar as! AXUIElement, 0, false)
case "windows":
    for w in windowList() {
        let b = w["kCGWindowBounds"] as? [String: Any] ?? [:]
        print("\(w["kCGWindowNumber"] ?? 0)\t\(w["kCGWindowOwnerName"] ?? "")\t\"\(w["kCGWindowName"] ?? "")\"\tlayer \(w["kCGWindowLayer"] ?? "")\t\(b["X"] ?? 0),\(b["Y"] ?? 0) \(b["Width"] ?? 0)x\(b["Height"] ?? 0)")
    }
case "winid":
    let want = a.count > 2 ? arg(2) : ""
    for w in windowList() where (w["kCGWindowOwnerName"] as? String) == arg(1) && (w["kCGWindowLayer"] as? Int) == 0 {
        if want.isEmpty || ((w["kCGWindowName"] as? String) ?? "").contains(want) { print(w["kCGWindowNumber"] ?? ""); exit(0) }
    }
    exit(1)
case "modes", "setmode":
    let d = CGMainDisplayID()
    let opt = [kCGDisplayShowDuplicateLowResolutionModes: kCFBooleanTrue] as CFDictionary
    let list = (CGDisplayCopyAllDisplayModes(d, opt) as? [CGDisplayMode]) ?? []
    if let now = CGDisplayCopyDisplayMode(d) { print("now \(now.width)x\(now.height) pixels \(now.pixelWidth)x\(now.pixelHeight)") }
    if cmd == "modes" { print(Set(list.map { "\($0.width)x\($0.height)@\($0.pixelWidth / max($0.width, 1))" }).sorted().joined(separator: " ")); break }
    guard let m = list.filter({ $0.width == nth(1) && $0.height == nth(2) }).max(by: { $0.pixelWidth < $1.pixelWidth }) else { fail("no such mode") }
    var c: CGDisplayConfigRef?
    CGBeginDisplayConfiguration(&c); CGConfigureDisplayWithDisplayMode(c, d, m, nil)
    print("set:", CGCompleteDisplayConfiguration(c, .forSession) == .success)
default: fail("unknown command \(cmd)")
}
