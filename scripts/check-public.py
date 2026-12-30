"""Read-only public smoke checks. Requires Python Playwright and Chromium."""
from playwright.sync_api import sync_playwright
from shutil import which
import re

url = "https://sunday-and-ink.starswifey614.chatgpt.site/"
with sync_playwright() as runtime:
    browser = runtime.chromium.launch(executable_path=which("chromium"))
    page = browser.new_page(reduced_motion="reduce")
    page.set_default_timeout(15000)
    page.on("pageerror", lambda error: print("Browser error", error))
    response = page.goto(url, wait_until="domcontentloaded", timeout=30000)
    print(response.status, page.title(),flush=True)
    print(page.locator("h1").first.inner_text(),flush=True)
    page.get_by_role("heading",name=re.compile("Missed calls")).wait_for()
    page.evaluate("document.fonts.ready")
    for width in [320,375,430,768,1024,1440,390]:
        page.set_viewport_size({"width":width,"height":844})
        page.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))")
        page.evaluate("Promise.all(document.getAnimations().filter(a=>a.playState==='running' && a.effect.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{})))")
        result = page.evaluate("""() => ({
            overflow: document.documentElement.scrollWidth-innerWidth,
            controls: [...document.querySelectorAll('button, input, select, textarea, .actions a')]
                .filter(e=> e.offsetWidth && !e.closest('[inert]') && (e.getBoundingClientRect().right > innerWidth+1 || e.getBoundingClientRect().left < -1)).map(e=>[e.innerText.slice(0,10),Math.round(e.getBoundingClientRect().x),Math.round(e.getBoundingClientRect().right)]),
            unlabeled: [...document.querySelectorAll('input:not([hidden]), select, textarea')].filter(el=>!el.labels?.length).length
        })""")
        print(width,result,flush=True)
        assert not any(result.values())
        if width==390:
            menu=page.get_by_role("button", name="Toggle navigation")
            menu.click()
            assert menu.get_attribute("aria-expanded")=="true"
            page.get_by_role("link",name="Pricing",exact=True).first.click()
            assert menu.get_attribute("aria-expanded")=="false"
            page.get_by_role("button",name="Talk to June.").click()
            dialog=page.get_by_role("dialog")
            for industry in ["Med spa","Dental","Home services"]:
                dialog.get_by_role("button",name=industry,exact=True).click()
                for _ in range(2):
                    dialog.get_by_role("button",name=re.compile("→")).click()
                assert dialog.get_by_text("Restart sample",exact=False).is_visible()
            page.keyboard.press("Escape")
            assert not dialog.is_visible()
            page.get_by_role("link",name="Calculate your missed revenue.").click()
            for slider in page.get_by_role("slider").all():
                slider.press("End")
            assert "$26,000,000" in page.locator(".forecast").inner_text()
            page.get_by_role("slider").first.press("Home")
            assert "$0" in page.locator(".forecast").inner_text()
            page.get_by_role("link",name="Book a consultation").nth(1).click()
            assert page.locator("#need").input_value()=="AI Receptionist Pro"
            page.get_by_role("button",name="Request a consultation").click()
            assert page.locator("input[name=name]").evaluate("(e)=>e.validity.valueMissing")
            print("Mobile menu, conversations, Escape, sliders, plan, validation passed",flush=True)
    page.set_viewport_size({"width":375,"height":812})
    for path in ["privacy","terms","work","preview"]:
        res=page.goto(url+path,wait_until="domcontentloaded",timeout=30000)
        print(path,res.status,page.evaluate("document.documentElement.scrollWidth-innerWidth"),flush=True)
        assert res.ok
    browser.close()
