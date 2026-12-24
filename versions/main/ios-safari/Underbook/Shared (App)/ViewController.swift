import WebKit
import StoreKit
import SafariServices

#if os(iOS)
import UIKit
typealias PlatformViewController = UIViewController
#elseif os(macOS)
import Cocoa
typealias PlatformViewController = NSViewController
#endif

let extensionBundleIdentifier = "co.underbook.safari.Extension"

enum RatingPrompt {
    static let minOpens = 3
    static let opensKey = "opens"
    static let lastDayKey = "lastDay"
    static let askedVersionKey = "askedVersion"

    static let delay: TimeInterval = 2

    static var version: String {
        return Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? ""
    }

    private static var fileURL: URL? {
        guard let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first else { return nil }
        return dir.appendingPathComponent("ub-rating.plist")
    }

    private static func read() -> [String: Any] {
        guard let url = fileURL, let data = try? Data(contentsOf: url),
              let state = (try? PropertyListSerialization.propertyList(from: data, options: [], format: nil)) as? [String: Any] else { return [:] }
        return state
    }

    private static func write(_ state: [String: Any]) {
        guard let url = fileURL else { return }
        do {
            try FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
            let data = try PropertyListSerialization.data(fromPropertyList: state, format: .binary, options: 0)
            try data.write(to: url, options: .atomic)
        } catch {

        }
    }

    private static func day(_ date: Date) -> String {
        let d = Calendar(identifier: .gregorian).dateComponents([.year, .month, .day], from: date)
        return String(format: "%04d-%02d-%02d", d.year ?? 0, d.month ?? 0, d.day ?? 0)
    }

    static func countOpening(at now: Date = Date()) {
        var state = read()
        let today = day(now)
        guard (state[lastDayKey] as? String) != today else { return }
        state[lastDayKey] = today
        state[opensKey] = ((state[opensKey] as? Int) ?? 0) + 1
        write(state)
    }

    static var isDue: Bool {
        let state = read()
        return ((state[opensKey] as? Int) ?? 0) >= minOpens && !version.isEmpty
            && (state[askedVersionKey] as? String) != version
    }

    static func markAsked() {
        var state = read()
        state[askedVersionKey] = version
        write(state)
    }
}

class ViewController: PlatformViewController, WKNavigationDelegate, WKScriptMessageHandler {

    @IBOutlet var webView: WKWebView!

    private var newOpening = true
    private var wentToBackground = false

    private var pageLoaded = false

    private var settingsCallFailed = false

    override func viewDidLoad() {
        super.viewDidLoad()

#if os(iOS)
        NotificationCenter.default.addObserver(self, selector: #selector(sceneDidEnterBackground(_:)), name: UIScene.didEnterBackgroundNotification, object: nil)
        NotificationCenter.default.addObserver(self, selector: #selector(sceneDidActivate(_:)), name: UIScene.didActivateNotification, object: nil)
#elseif os(macOS)
        NotificationCenter.default.addObserver(self, selector: #selector(appDidBecomeActive(_:)), name: NSApplication.didBecomeActiveNotification, object: nil)
#endif

        self.webView.navigationDelegate = self

#if os(iOS)

        self.webView.scrollView.isScrollEnabled = true
#endif

        self.webView.configuration.userContentController.add(self, name: "controller")

        self.webView.loadFileURL(Bundle.main.url(forResource: "Main", withExtension: "html")!, allowingReadAccessTo: Bundle.main.resourceURL!)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        pageLoaded = true
        show(nil)
        refreshState()
    }

    private var way: String {
#if os(iOS)
        if #available(iOS 26.2, *), !settingsCallFailed { return "button" }
        if #available(iOS 18, *) { return "apps" }
        return "safari"
#elseif os(macOS)
        if #available(macOS 13, *) { return "settings" }
        return "preferences"
#endif
    }

    private func show(_ enabled: Bool?) {
#if os(iOS)
        let platform = "ios"
#elseif os(macOS)
        let platform = "mac"
#endif
        let state = enabled.map { $0 ? "true" : "false" } ?? "null"
        webView.evaluateJavaScript("show('\(platform)', \(state), '\(way)')")
    }

    private func refreshState() {
        guard pageLoaded else { return }
#if os(iOS)
        guard #available(iOS 26.2, *) else { return known(nil) }
        SFSafariExtensionManager.getStateOfExtension(withIdentifier: extensionBundleIdentifier) { [weak self] state, error in
            let enabled = error == nil ? state?.isEnabled : nil
            DispatchQueue.main.async { self?.known(enabled) }
        }
#elseif os(macOS)
        SFSafariExtensionManager.getStateOfSafariExtension(withIdentifier: extensionBundleIdentifier) { [weak self] state, error in
            let enabled = error == nil ? state?.isEnabled : nil
            DispatchQueue.main.async { self?.known(enabled) }
        }
#endif
    }

    private func known(_ enabled: Bool?) {
        show(enabled)
        guard newOpening else { return }
        newOpening = false
        guard enabled != false else { return }
        RatingPrompt.countOpening()
        scheduleRatingPrompt()
    }

    private func openExtensionSettings() {
#if os(iOS)
        guard #available(iOS 26.2, *) else { return }
        SFSafariSettings.openExtensionsSettings(forIdentifiers: [extensionBundleIdentifier]) { [weak self] error in
            guard error != nil, let self = self else { return }
            self.settingsCallFailed = true
            self.show(nil)
            self.refreshState()
        }
#elseif os(macOS)
        SFSafariApplication.showPreferencesForExtension(withIdentifier: extensionBundleIdentifier) { error in
            guard error == nil else {

                return
            }

            DispatchQueue.main.async {
                NSApp.terminate(self)
            }
        }
#endif
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard navigationAction.navigationType == .linkActivated, let url = navigationAction.request.url,
              url.scheme == "https" else {
            decisionHandler(.allow)
            return
        }
        decisionHandler(.cancel)
#if os(iOS)
        UIApplication.shared.open(url)
#elseif os(macOS)
        NSWorkspace.shared.open(url)
#endif
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        if (message.body as? String != "open-preferences") {
            return
        }
        openExtensionSettings()
    }

#if os(macOS)
    @objc private func appDidBecomeActive(_ note: Notification) {
        refreshState()
    }
#endif

#if os(iOS)
    @objc private func sceneDidEnterBackground(_ note: Notification) {
        guard isOwnScene(note) else { return }
        wentToBackground = true
    }

    @objc private func sceneDidActivate(_ note: Notification) {
        guard isOwnScene(note) else { return }
        if wentToBackground { newOpening = true }
        wentToBackground = false
        refreshState()
    }

    private func isOwnScene(_ note: Notification) -> Bool {
        guard let scene = note.object as? UIScene else { return false }
        guard let own = view.window?.windowScene else { return true }
        return scene === own
    }
#endif

    private func scheduleRatingPrompt() {
        guard RatingPrompt.isDue else { return }
        DispatchQueue.main.asyncAfter(deadline: .now() + RatingPrompt.delay) { [weak self] in
            self?.askForRatingIfDue()
        }
    }

    private func askForRatingIfDue() {
        guard RatingPrompt.isDue else { return }
#if os(iOS)
        guard let scene = view.window?.windowScene, scene.activationState == .foregroundActive else { return }
        RatingPrompt.markAsked()
        SKStoreReviewController.requestReview(in: scene)
#elseif os(macOS)
        guard view.window != nil, NSApp.isActive else { return }
        RatingPrompt.markAsked()
        SKStoreReviewController.requestReview()
#endif
    }

}
