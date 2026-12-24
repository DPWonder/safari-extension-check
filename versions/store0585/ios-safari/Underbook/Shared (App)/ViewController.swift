import WebKit
import StoreKit

#if os(iOS)
import UIKit
typealias PlatformViewController = UIViewController
#elseif os(macOS)
import Cocoa
import SafariServices
typealias PlatformViewController = NSViewController
#endif

let extensionBundleIdentifier = "co.underbook.safari.Extension"

enum RatingPrompt {
    static let minOpens = 3
    static let opensKey = "opens"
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

    static func countOpening() {
        var state = read()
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

    private var ratingCheckedOnLoad = false
    private var wentToBackground = false

    override func viewDidLoad() {
        super.viewDidLoad()

        RatingPrompt.countOpening()
#if os(iOS)
        NotificationCenter.default.addObserver(self, selector: #selector(sceneDidEnterBackground(_:)), name: UIScene.didEnterBackgroundNotification, object: nil)
        NotificationCenter.default.addObserver(self, selector: #selector(sceneDidActivate(_:)), name: UIScene.didActivateNotification, object: nil)
#endif

        self.webView.navigationDelegate = self

#if os(iOS)

        self.webView.scrollView.isScrollEnabled = true
#endif

        self.webView.configuration.userContentController.add(self, name: "controller")

        self.webView.loadFileURL(Bundle.main.url(forResource: "Main", withExtension: "html")!, allowingReadAccessTo: Bundle.main.resourceURL!)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        if !ratingCheckedOnLoad {
            ratingCheckedOnLoad = true
            scheduleRatingPrompt()
        }
#if os(iOS)
        webView.evaluateJavaScript("show('ios')")
#elseif os(macOS)
        webView.evaluateJavaScript("show('mac')")

        SFSafariExtensionManager.getStateOfSafariExtension(withIdentifier: extensionBundleIdentifier) { (state, error) in
            guard let state = state, error == nil else {

                return
            }

            DispatchQueue.main.async {
                if #available(macOS 13, *) {
                    webView.evaluateJavaScript("show('mac', \(state.isEnabled), true)")
                } else {
                    webView.evaluateJavaScript("show('mac', \(state.isEnabled), false)")
                }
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
#if os(macOS)
        if (message.body as? String != "open-preferences") {
            return
        }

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

#if os(iOS)
    @objc private func sceneDidEnterBackground(_ note: Notification) {
        guard isOwnScene(note) else { return }
        wentToBackground = true
    }

    @objc private func sceneDidActivate(_ note: Notification) {
        guard isOwnScene(note), wentToBackground else { return }
        wentToBackground = false
        RatingPrompt.countOpening()
        scheduleRatingPrompt()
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
