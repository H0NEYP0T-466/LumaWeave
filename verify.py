import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,subprocess
fixture=tempfile.TemporaryDirectory()
clip=fixture.name+'/hands.y4m'
subprocess.run(['ffmpeg','-loglevel','error','-loop','1','-i','test-hands.jpg','-vf','scale=320:480,pad=640:480:160:0,format=yuv420p','-t','2',clip],check=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=next((str(p) for p in Path.home().glob('.cache/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell')),None),args=['--use-file-for-fake-video-capture='+clip,'--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
 p=b.new_page()
 p.on("requestfinished",lambda r:print("Loaded",r.url,flush=True))
 p.on("requestfailed",lambda r:print(r.url,r.failure,flush=True))
 p.on('pageerror',lambda e: print(e.stack,flush=True))
 url=__import__('os').environ.get('LUMA_URL','http://127.0.0.1:8741/')
 assert p.goto(url).ok, "Site failed to load"
 p.wait_for_function("cam.textContent==='Stop camera'||statusText.textContent.includes('unavailable')",timeout=360000)
 print(p.locator('output').inner_text(),flush=True)
 p.wait_for_timeout(900)
 p.wait_for_function("statusText.textContent.includes('2 tracked')",timeout=12000)
 p.screenshot(path='/tmp/lumaweavetest.jpg')
 print(p.locator('output').inner_text(),flush=True)
 p.click('#demo');p.click('#sound');p.click('#rec');p.wait_for_timeout(850)
 with p.expect_download() as d:p.click('#rec')
 d.value.save_as('/tmp/record.webm')
 assert d.value.path().stat().st_size>1000
 if '--test' in __import__('sys').argv:quit()
 p.goto(url+'?render')
 p.wait_for_function('!!window.render')
 proc=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','30','-i','-','-i','light.ogg','-pix_fmt','yuv420p','-c:v','libx264','-preset','veryfast','-crf','17','-c:a','aac','-movflags','+faststart','LumaWeave.mp4'],stdin=subprocess.PIPE)
 for i in range(353):
  frame=base64.b64decode(p.evaluate('t=>render(t)',i/30))
  if i==1:open('/tmp/preview.jpg','wb').write(frame)
  proc.stdin.write(frame)
 proc.stdin.close()
 assert proc.wait()==0
