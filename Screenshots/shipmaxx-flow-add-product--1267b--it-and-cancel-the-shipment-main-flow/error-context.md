# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: shipmaxx-flow.spec.ts >> add product, create a prepaid order, ship it, and cancel the shipment
- Location: tests\shipmaxx-flow.spec.ts:6:5

# Error details

```
TimeoutError: locator.innerText: Timeout 1000ms exceeded.
Call log:
  - waiting for getByText('PW-ORDER-1797246811536', { exact: true }).first().locator('xpath=ancestor::*[.//button[normalize-space(.)="View Order"]][1]')

```

# Page snapshot

```yaml
- generic [ref=f2e3]:
  - complementary [ref=f2e4]:
    - generic [ref=f2e5]: "360"
    - navigation [ref=f2e10]:
      - button "Home" [ref=f2e11]
      - button "Orders" [ref=f2e16]
      - button "Returns" [ref=f2e23]
      - button "Products" [ref=f2e30]
      - button "Wallet" [ref=f2e36]
      - button "Channels" [ref=f2e41]
      - button "NDR" [ref=f2e47]
      - button "Weight Reconciliation" [ref=f2e51]
      - button "COD Remittance" [ref=f2e57]
      - button "VAS" [ref=f2e62]
      - button "Pulse" [ref=f2e67]
      - button "Settings" [ref=f2e72]
      - button "Escalations" [ref=f2e78]
  - generic [ref=f2e81]:
    - banner [ref=f2e82]:
      - button "ShipMaxx ShipMaxx" [ref=f2e84]:
        - img "ShipMaxx" [ref=f2e85]
        - generic [ref=f2e86]: ShipMaxx
      - generic [ref=f2e88]:
        - textbox "Search items, AWB, Order No, Phone No,," [ref=f2e89]
        - button "Search" [ref=f2e90]
      - generic [ref=f2e91]:
        - button "Add an order" [ref=f2e92]
        - button "Track Order" [ref=f2e93]
        - button "Rate Calculator" [ref=f2e94]
        - button "₹133333328253.80" [ref=f2e95]
        - button "Refresh wallet balance" [ref=f2e102]
        - button "0" [ref=f2e106]
        - button "AY" [ref=f2e111]
    - main [ref=f2e113]:
      - generic [ref=f2e114]:
        - generic [ref=f2e116]:
          - generic [ref=f2e117]:
            - heading "ShipMaxx Orders" [level=1] [ref=f2e118]
            - paragraph [ref=f2e119]: Track, manage, and ship all your orders from one place.
          - generic [ref=f2e120]:
            - button "Import Orders" [ref=f2e121]
            - button "Sync" [ref=f2e122]
            - link "Create Order" [ref=f2e123] [cursor=pointer]:
              - /url: /orders/create
        - generic [ref=f2e124]:
          - tablist [ref=f2e127]:
            - tab "All" [ref=f2e128]
            - tab "New 28" [selected] [ref=f2e129]:
              - text: New
              - generic [ref=f2e130]: "28"
            - tab "Packed" [ref=f2e131]
            - tab "Manifested" [ref=f2e132]
            - tab "Dispatch" [ref=f2e133]
            - tab "Delivered" [ref=f2e134]
            - tab "RTO" [ref=f2e135]
          - generic [ref=f2e136]:
            - generic [ref=f2e139]:
              - button "14 Nov 26 - 14 Dec 26" [ref=f2e141]
              - button "More Filters" [ref=f2e145]
              - button "Apply" [ref=f2e146]
              - button "Reset" [ref=f2e147]
            - generic [ref=f2e148]:
              - button [ref=f2e149]
              - button "Select Bulk Action" [disabled]
        - generic [ref=f2e151]:
          - generic [ref=f2e153]:
            - checkbox [ref=f2e155]
            - generic [ref=f2e156]:
              - text: Order Snapshot
              - generic [ref=f2e157]:
                - button "Sort ascending" [ref=f2e158]
                - button "Sort descending" [ref=f2e161]
            - generic [ref=f2e164]: Payment Summary
            - generic [ref=f2e165]: Products
            - generic [ref=f2e166]: Customer Information
            - generic [ref=f2e167]: Package Information
            - generic [ref=f2e168]: Shipping Information
            - generic [ref=f2e169]: Action
          - generic [ref=f2e171]:
            - checkbox [ref=f2e173]
            - generic [ref=f2e174]:
              - generic [ref=f2e175]:
                - paragraph [ref=f2e176]: Order Number
                - generic [ref=f2e177]:
                  - generic [ref=f2e178] [cursor=pointer]: PW-ORDER-1796201773996
                  - button [ref=f2e179]
              - generic [ref=f2e183]:
                - paragraph [ref=f2e184]: Creation Date
                - paragraph [ref=f2e185]: 02-12-2026 08:57 AM
              - generic [ref=f2e186]:
                - paragraph [ref=f2e187]: Channel
                - generic [ref=f2e188]: Test11
            - generic [ref=f2e190]:
              - generic [ref=f2e191]: prepaid
              - generic [ref=f2e192]:
                - paragraph [ref=f2e193]: Total Amount
                - paragraph [ref=f2e194]: ₹588.82
            - generic [ref=f2e195]:
              - paragraph [ref=f2e196]: Products
              - generic [ref=f2e197]:
                - paragraph [ref=f2e198]: Playwright Complete Detail Product
                - paragraph [ref=f2e199]: "Qty: 1"
            - generic [ref=f2e200]:
              - paragraph [ref=f2e201]: Playwright Order Customer
              - generic [ref=f2e202]:
                - paragraph [ref=f2e203]: "9876543210"
                - button [ref=f2e204]
              - paragraph [ref=f2e208]: 123 Test Street
              - paragraph [ref=f2e209]: Delhi - 110001
              - paragraph [ref=f2e210]: Zone - A
            - generic [ref=f2e211]:
              - generic [ref=f2e212]:
                - generic [ref=f2e213]:
                  - paragraph [ref=f2e214]: Box Size (L × W × H)
                  - generic [ref=f2e215]: "|"
                  - button [ref=f2e216]
                - paragraph [ref=f2e220]: 10x12x14
              - generic [ref=f2e221]:
                - paragraph [ref=f2e222]: Dead Weight
                - paragraph [ref=f2e223]: 0.20 kg
              - generic [ref=f2e224]:
                - paragraph [ref=f2e225]: Volumetric Weight
                - paragraph [ref=f2e226]: 0.34 kg
            - generic [ref=f2e227]:
              - generic [ref=f2e228]:
                - generic [ref=f2e229]:
                  - paragraph [ref=f2e230]: Order Status
                  - generic [ref=f2e231]: New
                - generic [ref=f2e232]:
                  - paragraph [ref=f2e233]: Tracking (AWB)
                  - paragraph [ref=f2e234]: NA
              - generic [ref=f2e235]:
                - generic [ref=f2e236]:
                  - paragraph [ref=f2e237]: Courier Partner
                  - paragraph [ref=f2e238]: —
                - generic [ref=f2e239]:
                  - paragraph [ref=f2e240]: Assigned On
                  - paragraph [ref=f2e241]: NA
            - generic [ref=f2e242]:
              - button "Ship" [ref=f2e243]
              - button "View Order" [ref=f2e244] [cursor=pointer]
          - generic [ref=f2e246]:
            - checkbox [ref=f2e248]
            - generic [ref=f2e249]:
              - generic [ref=f2e250]:
                - paragraph [ref=f2e251]: Order Number
                - generic [ref=f2e252]:
                  - generic [ref=f2e253] [cursor=pointer]: hcgvjk
                  - button [ref=f2e254]
              - generic [ref=f2e258]:
                - paragraph [ref=f2e259]: Creation Date
                - paragraph [ref=f2e260]: 20-11-2026 07:39 AM
              - generic [ref=f2e261]:
                - paragraph [ref=f2e262]: Channel
                - generic [ref=f2e263]: Test11
            - generic [ref=f2e265]:
              - generic [ref=f2e266]: cod
              - generic [ref=f2e267]:
                - paragraph [ref=f2e268]: Total Amount
                - paragraph [ref=f2e269]: ₹800.00
              - generic [ref=f2e270]:
                - paragraph [ref=f2e271]: COD Amount
                - paragraph [ref=f2e272]: ₹800.00
            - generic [ref=f2e273]:
              - paragraph [ref=f2e274]: Products
              - generic [ref=f2e275]:
                - paragraph [ref=f2e276]: fcghvjbk
                - paragraph [ref=f2e277]: "Qty: 1"
            - generic [ref=f2e278]:
              - paragraph [ref=f2e279]: dfbskjv
              - generic [ref=f2e280]:
                - paragraph [ref=f2e281]: "6357839784"
                - button [ref=f2e282]
              - paragraph [ref=f2e286]: ufgkdjs
              - paragraph [ref=f2e287]: Gurgaon - 122001
              - paragraph [ref=f2e288]: Zone - B
            - generic [ref=f2e289]:
              - generic [ref=f2e290]:
                - generic [ref=f2e291]:
                  - paragraph [ref=f2e292]: Box Size (L × W × H)
                  - generic [ref=f2e293]: "|"
                  - button [ref=f2e294]
                - paragraph [ref=f2e298]: 10x10x10
              - generic [ref=f2e299]:
                - paragraph [ref=f2e300]: Dead Weight
                - paragraph [ref=f2e301]: 0.20 kg
              - generic [ref=f2e302]:
                - paragraph [ref=f2e303]: Volumetric Weight
                - paragraph [ref=f2e304]: 0.20 kg
            - generic [ref=f2e305]:
              - generic [ref=f2e306]:
                - generic [ref=f2e307]:
                  - paragraph [ref=f2e308]: Order Status
                  - generic [ref=f2e309]: New
                - generic [ref=f2e310]:
                  - paragraph [ref=f2e311]: Tracking (AWB)
                  - paragraph [ref=f2e312]: NA
              - generic [ref=f2e313]:
                - generic [ref=f2e314]:
                  - paragraph [ref=f2e315]: Courier Partner
                  - paragraph [ref=f2e316]: —
                - generic [ref=f2e317]:
                  - paragraph [ref=f2e318]: Assigned On
                  - paragraph [ref=f2e319]: NA
            - generic [ref=f2e320]:
              - button "Ship" [ref=f2e321]
              - button "View Order" [ref=f2e322] [cursor=pointer]
          - generic [ref=f2e324]:
            - checkbox [ref=f2e326]
            - generic [ref=f2e327]:
              - generic [ref=f2e328]:
                - paragraph [ref=f2e329]: Order Number
                - generic [ref=f2e330]:
                  - generic [ref=f2e331] [cursor=pointer]: PW-ORDER-1795001190856
                  - button [ref=f2e332]
              - generic [ref=f2e336]:
                - paragraph [ref=f2e337]: Creation Date
                - paragraph [ref=f2e338]: 18-11-2026 11:26 AM
              - generic [ref=f2e339]:
                - paragraph [ref=f2e340]: Channel
                - generic [ref=f2e341]: Test11
            - generic [ref=f2e343]:
              - generic [ref=f2e344]: cod
              - generic [ref=f2e345]:
                - paragraph [ref=f2e346]: Total Amount
                - paragraph [ref=f2e347]: ₹1768.82
              - generic [ref=f2e348]:
                - paragraph [ref=f2e349]: COD Amount
                - paragraph [ref=f2e350]: ₹1768.82
            - generic [ref=f2e351]:
              - paragraph [ref=f2e352]: Products
              - generic [ref=f2e353]:
                - paragraph [ref=f2e354]: Playwright Complete Detail Product
                - paragraph [ref=f2e355]: "Qty: 1"
            - generic [ref=f2e356]:
              - paragraph [ref=f2e357]: Playwright Order Customer
              - generic [ref=f2e358]:
                - paragraph [ref=f2e359]: "9876543210"
                - button [ref=f2e360]
              - paragraph [ref=f2e364]: 123 Test Street
              - paragraph [ref=f2e365]: Delhi - 110001
              - paragraph [ref=f2e366]: Zone - A
            - generic [ref=f2e367]:
              - generic [ref=f2e368]:
                - generic [ref=f2e369]:
                  - paragraph [ref=f2e370]: Box Size (L × W × H)
                  - generic [ref=f2e371]: "|"
                  - button [ref=f2e372]
                - paragraph [ref=f2e376]: 10x12x14
              - generic [ref=f2e377]:
                - paragraph [ref=f2e378]: Dead Weight
                - paragraph [ref=f2e379]: 0.20 kg
              - generic [ref=f2e380]:
                - paragraph [ref=f2e381]: Volumetric Weight
                - paragraph [ref=f2e382]: 0.34 kg
            - generic [ref=f2e383]:
              - generic [ref=f2e384]:
                - generic [ref=f2e385]:
                  - paragraph [ref=f2e386]: Order Status
                  - generic [ref=f2e387]: New
                - generic [ref=f2e388]:
                  - paragraph [ref=f2e389]: Tracking (AWB)
                  - paragraph [ref=f2e390]: NA
              - generic [ref=f2e391]:
                - generic [ref=f2e392]:
                  - paragraph [ref=f2e393]: Courier Partner
                  - paragraph [ref=f2e394]: —
                - generic [ref=f2e395]:
                  - paragraph [ref=f2e396]: Assigned On
                  - paragraph [ref=f2e397]: NA
            - generic [ref=f2e398]:
              - button "Ship" [ref=f2e399]
              - button "View Order" [ref=f2e400] [cursor=pointer]
          - generic [ref=f2e402]:
            - checkbox [ref=f2e404]
            - generic [ref=f2e405]:
              - generic [ref=f2e406]:
                - paragraph [ref=f2e407]: Order Number
                - generic [ref=f2e408]:
                  - generic [ref=f2e409] [cursor=pointer]: PW-ORDER-1795001132171
                  - button [ref=f2e410]
              - generic [ref=f2e414]:
                - paragraph [ref=f2e415]: Creation Date
                - paragraph [ref=f2e416]: 18-11-2026 11:25 AM
              - generic [ref=f2e417]:
                - paragraph [ref=f2e418]: Channel
                - generic [ref=f2e419]: Test11
            - generic [ref=f2e421]:
              - generic [ref=f2e422]: cod
              - generic [ref=f2e423]:
                - paragraph [ref=f2e424]: Total Amount
                - paragraph [ref=f2e425]: ₹1768.82
              - generic [ref=f2e426]:
                - paragraph [ref=f2e427]: COD Amount
                - paragraph [ref=f2e428]: ₹1768.82
            - generic [ref=f2e429]:
              - paragraph [ref=f2e430]: Products
              - generic [ref=f2e431]:
                - paragraph [ref=f2e432]: Playwright Complete Detail Product
                - paragraph [ref=f2e433]: "Qty: 1"
            - generic [ref=f2e434]:
              - paragraph [ref=f2e435]: Playwright Order Customer
              - generic [ref=f2e436]:
                - paragraph [ref=f2e437]: "9876543210"
                - button [ref=f2e438]
              - paragraph [ref=f2e442]: 123 Test Street
              - paragraph [ref=f2e443]: Delhi - 110001
              - paragraph [ref=f2e444]: Zone - A
            - generic [ref=f2e445]:
              - generic [ref=f2e446]:
                - generic [ref=f2e447]:
                  - paragraph [ref=f2e448]: Box Size (L × W × H)
                  - generic [ref=f2e449]: "|"
                  - button [ref=f2e450]
                - paragraph [ref=f2e454]: 10x12x14
              - generic [ref=f2e455]:
                - paragraph [ref=f2e456]: Dead Weight
                - paragraph [ref=f2e457]: 0.20 kg
              - generic [ref=f2e458]:
                - paragraph [ref=f2e459]: Volumetric Weight
                - paragraph [ref=f2e460]: 0.34 kg
            - generic [ref=f2e461]:
              - generic [ref=f2e462]:
                - generic [ref=f2e463]:
                  - paragraph [ref=f2e464]: Order Status
                  - generic [ref=f2e465]: New
                - generic [ref=f2e466]:
                  - paragraph [ref=f2e467]: Tracking (AWB)
                  - paragraph [ref=f2e468]: NA
              - generic [ref=f2e469]:
                - generic [ref=f2e470]:
                  - paragraph [ref=f2e471]: Courier Partner
                  - paragraph [ref=f2e472]: —
                - generic [ref=f2e473]:
                  - paragraph [ref=f2e474]: Assigned On
                  - paragraph [ref=f2e475]: NA
            - generic [ref=f2e476]:
              - button "Ship" [ref=f2e477]
              - button "View Order" [ref=f2e478] [cursor=pointer]
          - generic [ref=f2e480]:
            - checkbox [ref=f2e482]
            - generic [ref=f2e483]:
              - generic [ref=f2e484]:
                - paragraph [ref=f2e485]: Order Number
                - generic [ref=f2e486]:
                  - generic [ref=f2e487] [cursor=pointer]: PW-ORDER-1795001078672
                  - button [ref=f2e488]
              - generic [ref=f2e492]:
                - paragraph [ref=f2e493]: Creation Date
                - paragraph [ref=f2e494]: 18-11-2026 11:24 AM
              - generic [ref=f2e495]:
                - paragraph [ref=f2e496]: Channel
                - generic [ref=f2e497]: Test11
            - generic [ref=f2e499]:
              - generic [ref=f2e500]: cod
              - generic [ref=f2e501]:
                - paragraph [ref=f2e502]: Total Amount
                - paragraph [ref=f2e503]: ₹1768.82
              - generic [ref=f2e504]:
                - paragraph [ref=f2e505]: COD Amount
                - paragraph [ref=f2e506]: ₹1768.82
            - generic [ref=f2e507]:
              - paragraph [ref=f2e508]: Products
              - generic [ref=f2e509]:
                - paragraph [ref=f2e510]: Playwright Complete Detail Product
                - paragraph [ref=f2e511]: "Qty: 1"
            - generic [ref=f2e512]:
              - paragraph [ref=f2e513]: Playwright Order Customer
              - generic [ref=f2e514]:
                - paragraph [ref=f2e515]: "9876543210"
                - button [ref=f2e516]
              - paragraph [ref=f2e520]: 123 Test Street
              - paragraph [ref=f2e521]: Delhi - 110001
              - paragraph [ref=f2e522]: Zone - A
            - generic [ref=f2e523]:
              - generic [ref=f2e524]:
                - generic [ref=f2e525]:
                  - paragraph [ref=f2e526]: Box Size (L × W × H)
                  - generic [ref=f2e527]: "|"
                  - button [ref=f2e528]
                - paragraph [ref=f2e532]: 10x12x14
              - generic [ref=f2e533]:
                - paragraph [ref=f2e534]: Dead Weight
                - paragraph [ref=f2e535]: 0.20 kg
              - generic [ref=f2e536]:
                - paragraph [ref=f2e537]: Volumetric Weight
                - paragraph [ref=f2e538]: 0.34 kg
            - generic [ref=f2e539]:
              - generic [ref=f2e540]:
                - generic [ref=f2e541]:
                  - paragraph [ref=f2e542]: Order Status
                  - generic [ref=f2e543]: New
                - generic [ref=f2e544]:
                  - paragraph [ref=f2e545]: Tracking (AWB)
                  - paragraph [ref=f2e546]: NA
              - generic [ref=f2e547]:
                - generic [ref=f2e548]:
                  - paragraph [ref=f2e549]: Courier Partner
                  - paragraph [ref=f2e550]: —
                - generic [ref=f2e551]:
                  - paragraph [ref=f2e552]: Assigned On
                  - paragraph [ref=f2e553]: NA
            - generic [ref=f2e554]:
              - button "Ship" [ref=f2e555]
              - button "View Order" [ref=f2e556] [cursor=pointer]
          - generic [ref=f2e558]:
            - checkbox [ref=f2e560]
            - generic [ref=f2e561]:
              - generic [ref=f2e562]:
                - paragraph [ref=f2e563]: Order Number
                - generic [ref=f2e564]:
                  - generic [ref=f2e565] [cursor=pointer]: PW-ORDER-1795001009550
                  - button [ref=f2e566]
              - generic [ref=f2e570]:
                - paragraph [ref=f2e571]: Creation Date
                - paragraph [ref=f2e572]: 18-11-2026 11:23 AM
              - generic [ref=f2e573]:
                - paragraph [ref=f2e574]: Channel
                - generic [ref=f2e575]: Test11
            - generic [ref=f2e577]:
              - generic [ref=f2e578]: cod
              - generic [ref=f2e579]:
                - paragraph [ref=f2e580]: Total Amount
                - paragraph [ref=f2e581]: ₹1768.82
              - generic [ref=f2e582]:
                - paragraph [ref=f2e583]: COD Amount
                - paragraph [ref=f2e584]: ₹1768.82
            - generic [ref=f2e585]:
              - paragraph [ref=f2e586]: Products
              - generic [ref=f2e587]:
                - paragraph [ref=f2e588]: Playwright Complete Detail Product
                - paragraph [ref=f2e589]: "Qty: 1"
            - generic [ref=f2e590]:
              - paragraph [ref=f2e591]: Playwright Order Customer
              - generic [ref=f2e592]:
                - paragraph [ref=f2e593]: "9876543210"
                - button [ref=f2e594]
              - paragraph [ref=f2e598]: 123 Test Street
              - paragraph [ref=f2e599]: Delhi - 110001
              - paragraph [ref=f2e600]: Zone - A
            - generic [ref=f2e601]:
              - generic [ref=f2e602]:
                - generic [ref=f2e603]:
                  - paragraph [ref=f2e604]: Box Size (L × W × H)
                  - generic [ref=f2e605]: "|"
                  - button [ref=f2e606]
                - paragraph [ref=f2e610]: 10x12x14
              - generic [ref=f2e611]:
                - paragraph [ref=f2e612]: Dead Weight
                - paragraph [ref=f2e613]: 0.20 kg
              - generic [ref=f2e614]:
                - paragraph [ref=f2e615]: Volumetric Weight
                - paragraph [ref=f2e616]: 0.34 kg
            - generic [ref=f2e617]:
              - generic [ref=f2e618]:
                - generic [ref=f2e619]:
                  - paragraph [ref=f2e620]: Order Status
                  - generic [ref=f2e621]: New
                - generic [ref=f2e622]:
                  - paragraph [ref=f2e623]: Tracking (AWB)
                  - paragraph [ref=f2e624]: NA
              - generic [ref=f2e625]:
                - generic [ref=f2e626]:
                  - paragraph [ref=f2e627]: Courier Partner
                  - paragraph [ref=f2e628]: —
                - generic [ref=f2e629]:
                  - paragraph [ref=f2e630]: Assigned On
                  - paragraph [ref=f2e631]: NA
            - generic [ref=f2e632]:
              - button "Ship" [ref=f2e633]
              - button "View Order" [ref=f2e634] [cursor=pointer]
          - generic [ref=f2e636]:
            - checkbox [ref=f2e638]
            - generic [ref=f2e639]:
              - generic [ref=f2e640]:
                - paragraph [ref=f2e641]: Order Number
                - generic [ref=f2e642]:
                  - generic [ref=f2e643] [cursor=pointer]: PW-ORDER-1795000947084
                  - button [ref=f2e644]
              - generic [ref=f2e648]:
                - paragraph [ref=f2e649]: Creation Date
                - paragraph [ref=f2e650]: 18-11-2026 11:22 AM
              - generic [ref=f2e651]:
                - paragraph [ref=f2e652]: Channel
                - generic [ref=f2e653]: Test11
            - generic [ref=f2e655]:
              - generic [ref=f2e656]: cod
              - generic [ref=f2e657]:
                - paragraph [ref=f2e658]: Total Amount
                - paragraph [ref=f2e659]: ₹1768.82
              - generic [ref=f2e660]:
                - paragraph [ref=f2e661]: COD Amount
                - paragraph [ref=f2e662]: ₹1768.82
            - generic [ref=f2e663]:
              - paragraph [ref=f2e664]: Products
              - generic [ref=f2e665]:
                - paragraph [ref=f2e666]: Playwright Complete Detail Product
                - paragraph [ref=f2e667]: "Qty: 1"
            - generic [ref=f2e668]:
              - paragraph [ref=f2e669]: Playwright Order Customer
              - generic [ref=f2e670]:
                - paragraph [ref=f2e671]: "9876543210"
                - button [ref=f2e672]
              - paragraph [ref=f2e676]: 123 Test Street
              - paragraph [ref=f2e677]: Delhi - 110001
              - paragraph [ref=f2e678]: Zone - A
            - generic [ref=f2e679]:
              - generic [ref=f2e680]:
                - generic [ref=f2e681]:
                  - paragraph [ref=f2e682]: Box Size (L × W × H)
                  - generic [ref=f2e683]: "|"
                  - button [ref=f2e684]
                - paragraph [ref=f2e688]: 10x12x14
              - generic [ref=f2e689]:
                - paragraph [ref=f2e690]: Dead Weight
                - paragraph [ref=f2e691]: 0.20 kg
              - generic [ref=f2e692]:
                - paragraph [ref=f2e693]: Volumetric Weight
                - paragraph [ref=f2e694]: 0.34 kg
            - generic [ref=f2e695]:
              - generic [ref=f2e696]:
                - generic [ref=f2e697]:
                  - paragraph [ref=f2e698]: Order Status
                  - generic [ref=f2e699]: New
                - generic [ref=f2e700]:
                  - paragraph [ref=f2e701]: Tracking (AWB)
                  - paragraph [ref=f2e702]: NA
              - generic [ref=f2e703]:
                - generic [ref=f2e704]:
                  - paragraph [ref=f2e705]: Courier Partner
                  - paragraph [ref=f2e706]: —
                - generic [ref=f2e707]:
                  - paragraph [ref=f2e708]: Assigned On
                  - paragraph [ref=f2e709]: NA
            - generic [ref=f2e710]:
              - button "Ship" [ref=f2e711]
              - button "View Order" [ref=f2e712] [cursor=pointer]
          - generic [ref=f2e714]:
            - checkbox [ref=f2e716]
            - generic [ref=f2e717]:
              - generic [ref=f2e718]:
                - paragraph [ref=f2e719]: Order Number
                - generic [ref=f2e720]:
                  - generic [ref=f2e721] [cursor=pointer]: PW-ORDER-1795000870644
                  - button [ref=f2e722]
              - generic [ref=f2e726]:
                - paragraph [ref=f2e727]: Creation Date
                - paragraph [ref=f2e728]: 18-11-2026 11:21 AM
              - generic [ref=f2e729]:
                - paragraph [ref=f2e730]: Channel
                - generic [ref=f2e731]: Test11
            - generic [ref=f2e733]:
              - generic [ref=f2e734]: cod
              - generic [ref=f2e735]:
                - paragraph [ref=f2e736]: Total Amount
                - paragraph [ref=f2e737]: ₹1768.82
              - generic [ref=f2e738]:
                - paragraph [ref=f2e739]: COD Amount
                - paragraph [ref=f2e740]: ₹1768.82
            - generic [ref=f2e741]:
              - paragraph [ref=f2e742]: Products
              - generic [ref=f2e743]:
                - paragraph [ref=f2e744]: Playwright Complete Detail Product
                - paragraph [ref=f2e745]: "Qty: 1"
            - generic [ref=f2e746]:
              - paragraph [ref=f2e747]: Playwright Order Customer
              - generic [ref=f2e748]:
                - paragraph [ref=f2e749]: "9876543210"
                - button [ref=f2e750]
              - paragraph [ref=f2e754]: 123 Test Street
              - paragraph [ref=f2e755]: Delhi - 110001
              - paragraph [ref=f2e756]: Zone - A
            - generic [ref=f2e757]:
              - generic [ref=f2e758]:
                - generic [ref=f2e759]:
                  - paragraph [ref=f2e760]: Box Size (L × W × H)
                  - generic [ref=f2e761]: "|"
                  - button [ref=f2e762]
                - paragraph [ref=f2e766]: 10x12x14
              - generic [ref=f2e767]:
                - paragraph [ref=f2e768]: Dead Weight
                - paragraph [ref=f2e769]: 0.20 kg
              - generic [ref=f2e770]:
                - paragraph [ref=f2e771]: Volumetric Weight
                - paragraph [ref=f2e772]: 0.34 kg
            - generic [ref=f2e773]:
              - generic [ref=f2e774]:
                - generic [ref=f2e775]:
                  - paragraph [ref=f2e776]: Order Status
                  - generic [ref=f2e777]: New
                - generic [ref=f2e778]:
                  - paragraph [ref=f2e779]: Tracking (AWB)
                  - paragraph [ref=f2e780]: NA
              - generic [ref=f2e781]:
                - generic [ref=f2e782]:
                  - paragraph [ref=f2e783]: Courier Partner
                  - paragraph [ref=f2e784]: —
                - generic [ref=f2e785]:
                  - paragraph [ref=f2e786]: Assigned On
                  - paragraph [ref=f2e787]: NA
            - generic [ref=f2e788]:
              - button "Ship" [ref=f2e789]
              - button "View Order" [ref=f2e790] [cursor=pointer]
          - generic [ref=f2e792]:
            - checkbox [ref=f2e794]
            - generic [ref=f2e795]:
              - generic [ref=f2e796]:
                - paragraph [ref=f2e797]: Order Number
                - generic [ref=f2e798]:
                  - generic [ref=f2e799] [cursor=pointer]: PW-ORDER-1795000829976
                  - button [ref=f2e800]
              - generic [ref=f2e804]:
                - paragraph [ref=f2e805]: Creation Date
                - paragraph [ref=f2e806]: 18-11-2026 11:20 AM
              - generic [ref=f2e807]:
                - paragraph [ref=f2e808]: Channel
                - generic [ref=f2e809]: Test11
            - generic [ref=f2e811]:
              - generic [ref=f2e812]: cod
              - generic [ref=f2e813]:
                - paragraph [ref=f2e814]: Total Amount
                - paragraph [ref=f2e815]: ₹1768.82
              - generic [ref=f2e816]:
                - paragraph [ref=f2e817]: COD Amount
                - paragraph [ref=f2e818]: ₹1768.82
            - generic [ref=f2e819]:
              - paragraph [ref=f2e820]: Products
              - generic [ref=f2e821]:
                - paragraph [ref=f2e822]: Playwright Complete Detail Product
                - paragraph [ref=f2e823]: "Qty: 1"
            - generic [ref=f2e824]:
              - paragraph [ref=f2e825]: Playwright Order Customer
              - generic [ref=f2e826]:
                - paragraph [ref=f2e827]: "9876543210"
                - button [ref=f2e828]
              - paragraph [ref=f2e832]: 123 Test Street
              - paragraph [ref=f2e833]: Delhi - 110001
              - paragraph [ref=f2e834]: Zone - A
            - generic [ref=f2e835]:
              - generic [ref=f2e836]:
                - generic [ref=f2e837]:
                  - paragraph [ref=f2e838]: Box Size (L × W × H)
                  - generic [ref=f2e839]: "|"
                  - button [ref=f2e840]
                - paragraph [ref=f2e844]: 10x12x14
              - generic [ref=f2e845]:
                - paragraph [ref=f2e846]: Dead Weight
                - paragraph [ref=f2e847]: 0.20 kg
              - generic [ref=f2e848]:
                - paragraph [ref=f2e849]: Volumetric Weight
                - paragraph [ref=f2e850]: 0.34 kg
            - generic [ref=f2e851]:
              - generic [ref=f2e852]:
                - generic [ref=f2e853]:
                  - paragraph [ref=f2e854]: Order Status
                  - generic [ref=f2e855]: New
                - generic [ref=f2e856]:
                  - paragraph [ref=f2e857]: Tracking (AWB)
                  - paragraph [ref=f2e858]: NA
              - generic [ref=f2e859]:
                - generic [ref=f2e860]:
                  - paragraph [ref=f2e861]: Courier Partner
                  - paragraph [ref=f2e862]: —
                - generic [ref=f2e863]:
                  - paragraph [ref=f2e864]: Assigned On
                  - paragraph [ref=f2e865]: NA
            - generic [ref=f2e866]:
              - button "Ship" [ref=f2e867]
              - button "View Order" [ref=f2e868] [cursor=pointer]
          - generic [ref=f2e870]:
            - checkbox [ref=f2e872]
            - generic [ref=f2e873]:
              - generic [ref=f2e874]:
                - paragraph [ref=f2e875]: Order Number
                - generic [ref=f2e876]:
                  - generic [ref=f2e877] [cursor=pointer]: PW-ORDER-1795000769295
                  - button [ref=f2e878]
              - generic [ref=f2e882]:
                - paragraph [ref=f2e883]: Creation Date
                - paragraph [ref=f2e884]: 18-11-2026 11:19 AM
              - generic [ref=f2e885]:
                - paragraph [ref=f2e886]: Channel
                - generic [ref=f2e887]: Test11
            - generic [ref=f2e889]:
              - generic [ref=f2e890]: cod
              - generic [ref=f2e891]:
                - paragraph [ref=f2e892]: Total Amount
                - paragraph [ref=f2e893]: ₹1768.82
              - generic [ref=f2e894]:
                - paragraph [ref=f2e895]: COD Amount
                - paragraph [ref=f2e896]: ₹1768.82
            - generic [ref=f2e897]:
              - paragraph [ref=f2e898]: Products
              - generic [ref=f2e899]:
                - paragraph [ref=f2e900]: Playwright Complete Detail Product
                - paragraph [ref=f2e901]: "Qty: 1"
            - generic [ref=f2e902]:
              - paragraph [ref=f2e903]: Playwright Order Customer
              - generic [ref=f2e904]:
                - paragraph [ref=f2e905]: "9876543210"
                - button [ref=f2e906]
              - paragraph [ref=f2e910]: 123 Test Street
              - paragraph [ref=f2e911]: Delhi - 110001
              - paragraph [ref=f2e912]: Zone - A
            - generic [ref=f2e913]:
              - generic [ref=f2e914]:
                - generic [ref=f2e915]:
                  - paragraph [ref=f2e916]: Box Size (L × W × H)
                  - generic [ref=f2e917]: "|"
                  - button [ref=f2e918]
                - paragraph [ref=f2e922]: 10x12x14
              - generic [ref=f2e923]:
                - paragraph [ref=f2e924]: Dead Weight
                - paragraph [ref=f2e925]: 0.20 kg
              - generic [ref=f2e926]:
                - paragraph [ref=f2e927]: Volumetric Weight
                - paragraph [ref=f2e928]: 0.34 kg
            - generic [ref=f2e929]:
              - generic [ref=f2e930]:
                - generic [ref=f2e931]:
                  - paragraph [ref=f2e932]: Order Status
                  - generic [ref=f2e933]: New
                - generic [ref=f2e934]:
                  - paragraph [ref=f2e935]: Tracking (AWB)
                  - paragraph [ref=f2e936]: NA
              - generic [ref=f2e937]:
                - generic [ref=f2e938]:
                  - paragraph [ref=f2e939]: Courier Partner
                  - paragraph [ref=f2e940]: —
                - generic [ref=f2e941]:
                  - paragraph [ref=f2e942]: Assigned On
                  - paragraph [ref=f2e943]: NA
            - generic [ref=f2e944]:
              - button "Ship" [ref=f2e945]
              - button "View Order" [ref=f2e946] [cursor=pointer]
          - generic [ref=f2e948]:
            - checkbox [ref=f2e950]
            - generic [ref=f2e951]:
              - generic [ref=f2e952]:
                - paragraph [ref=f2e953]: Order Number
                - generic [ref=f2e954]:
                  - generic [ref=f2e955] [cursor=pointer]: PW-ORDER-1795000684322
                  - button [ref=f2e956]
              - generic [ref=f2e960]:
                - paragraph [ref=f2e961]: Creation Date
                - paragraph [ref=f2e962]: 18-11-2026 11:18 AM
              - generic [ref=f2e963]:
                - paragraph [ref=f2e964]: Channel
                - generic [ref=f2e965]: Test11
            - generic [ref=f2e967]:
              - generic [ref=f2e968]: cod
              - generic [ref=f2e969]:
                - paragraph [ref=f2e970]: Total Amount
                - paragraph [ref=f2e971]: ₹1768.82
              - generic [ref=f2e972]:
                - paragraph [ref=f2e973]: COD Amount
                - paragraph [ref=f2e974]: ₹1768.82
            - generic [ref=f2e975]:
              - paragraph [ref=f2e976]: Products
              - generic [ref=f2e977]:
                - paragraph [ref=f2e978]: Playwright Complete Detail Product
                - paragraph [ref=f2e979]: "Qty: 1"
            - generic [ref=f2e980]:
              - paragraph [ref=f2e981]: Playwright Order Customer
              - generic [ref=f2e982]:
                - paragraph [ref=f2e983]: "9876543210"
                - button [ref=f2e984]
              - paragraph [ref=f2e988]: 123 Test Street
              - paragraph [ref=f2e989]: Delhi - 110001
              - paragraph [ref=f2e990]: Zone - A
            - generic [ref=f2e991]:
              - generic [ref=f2e992]:
                - generic [ref=f2e993]:
                  - paragraph [ref=f2e994]: Box Size (L × W × H)
                  - generic [ref=f2e995]: "|"
                  - button [ref=f2e996]
                - paragraph [ref=f2e1000]: 10x12x14
              - generic [ref=f2e1001]:
                - paragraph [ref=f2e1002]: Dead Weight
                - paragraph [ref=f2e1003]: 0.20 kg
              - generic [ref=f2e1004]:
                - paragraph [ref=f2e1005]: Volumetric Weight
                - paragraph [ref=f2e1006]: 0.34 kg
            - generic [ref=f2e1007]:
              - generic [ref=f2e1008]:
                - generic [ref=f2e1009]:
                  - paragraph [ref=f2e1010]: Order Status
                  - generic [ref=f2e1011]: New
                - generic [ref=f2e1012]:
                  - paragraph [ref=f2e1013]: Tracking (AWB)
                  - paragraph [ref=f2e1014]: NA
              - generic [ref=f2e1015]:
                - generic [ref=f2e1016]:
                  - paragraph [ref=f2e1017]: Courier Partner
                  - paragraph [ref=f2e1018]: —
                - generic [ref=f2e1019]:
                  - paragraph [ref=f2e1020]: Assigned On
                  - paragraph [ref=f2e1021]: NA
            - generic [ref=f2e1022]:
              - button "Ship" [ref=f2e1023]
              - button "View Order" [ref=f2e1024] [cursor=pointer]
          - generic [ref=f2e1026]:
            - checkbox [ref=f2e1028]
            - generic [ref=f2e1029]:
              - generic [ref=f2e1030]:
                - paragraph [ref=f2e1031]: Order Number
                - generic [ref=f2e1032]:
                  - generic [ref=f2e1033] [cursor=pointer]: PW-ORDER-1795000618342
                  - button [ref=f2e1034]
              - generic [ref=f2e1038]:
                - paragraph [ref=f2e1039]: Creation Date
                - paragraph [ref=f2e1040]: 18-11-2026 11:17 AM
              - generic [ref=f2e1041]:
                - paragraph [ref=f2e1042]: Channel
                - generic [ref=f2e1043]: Test11
            - generic [ref=f2e1045]:
              - generic [ref=f2e1046]: cod
              - generic [ref=f2e1047]:
                - paragraph [ref=f2e1048]: Total Amount
                - paragraph [ref=f2e1049]: ₹1768.82
              - generic [ref=f2e1050]:
                - paragraph [ref=f2e1051]: COD Amount
                - paragraph [ref=f2e1052]: ₹1768.82
            - generic [ref=f2e1053]:
              - paragraph [ref=f2e1054]: Products
              - generic [ref=f2e1055]:
                - paragraph [ref=f2e1056]: Playwright Complete Detail Product
                - paragraph [ref=f2e1057]: "Qty: 1"
            - generic [ref=f2e1058]:
              - paragraph [ref=f2e1059]: Playwright Order Customer
              - generic [ref=f2e1060]:
                - paragraph [ref=f2e1061]: "9876543210"
                - button [ref=f2e1062]
              - paragraph [ref=f2e1066]: 123 Test Street
              - paragraph [ref=f2e1067]: Delhi - 110001
              - paragraph [ref=f2e1068]: Zone - A
            - generic [ref=f2e1069]:
              - generic [ref=f2e1070]:
                - generic [ref=f2e1071]:
                  - paragraph [ref=f2e1072]: Box Size (L × W × H)
                  - generic [ref=f2e1073]: "|"
                  - button [ref=f2e1074]
                - paragraph [ref=f2e1078]: 10x12x14
              - generic [ref=f2e1079]:
                - paragraph [ref=f2e1080]: Dead Weight
                - paragraph [ref=f2e1081]: 0.20 kg
              - generic [ref=f2e1082]:
                - paragraph [ref=f2e1083]: Volumetric Weight
                - paragraph [ref=f2e1084]: 0.34 kg
            - generic [ref=f2e1085]:
              - generic [ref=f2e1086]:
                - generic [ref=f2e1087]:
                  - paragraph [ref=f2e1088]: Order Status
                  - generic [ref=f2e1089]: New
                - generic [ref=f2e1090]:
                  - paragraph [ref=f2e1091]: Tracking (AWB)
                  - paragraph [ref=f2e1092]: NA
              - generic [ref=f2e1093]:
                - generic [ref=f2e1094]:
                  - paragraph [ref=f2e1095]: Courier Partner
                  - paragraph [ref=f2e1096]: —
                - generic [ref=f2e1097]:
                  - paragraph [ref=f2e1098]: Assigned On
                  - paragraph [ref=f2e1099]: NA
            - generic [ref=f2e1100]:
              - button "Ship" [ref=f2e1101]
              - button "View Order" [ref=f2e1102] [cursor=pointer]
          - generic [ref=f2e1104]:
            - checkbox [ref=f2e1106]
            - generic [ref=f2e1107]:
              - generic [ref=f2e1108]:
                - paragraph [ref=f2e1109]: Order Number
                - generic [ref=f2e1110]:
                  - generic [ref=f2e1111] [cursor=pointer]: PW-ORDER-1795000554546
                  - button [ref=f2e1112]
              - generic [ref=f2e1116]:
                - paragraph [ref=f2e1117]: Creation Date
                - paragraph [ref=f2e1118]: 18-11-2026 11:16 AM
              - generic [ref=f2e1119]:
                - paragraph [ref=f2e1120]: Channel
                - generic [ref=f2e1121]: Test11
            - generic [ref=f2e1123]:
              - generic [ref=f2e1124]: cod
              - generic [ref=f2e1125]:
                - paragraph [ref=f2e1126]: Total Amount
                - paragraph [ref=f2e1127]: ₹1768.82
              - generic [ref=f2e1128]:
                - paragraph [ref=f2e1129]: COD Amount
                - paragraph [ref=f2e1130]: ₹1768.82
            - generic [ref=f2e1131]:
              - paragraph [ref=f2e1132]: Products
              - generic [ref=f2e1133]:
                - paragraph [ref=f2e1134]: Playwright Complete Detail Product
                - paragraph [ref=f2e1135]: "Qty: 1"
            - generic [ref=f2e1136]:
              - paragraph [ref=f2e1137]: Playwright Order Customer
              - generic [ref=f2e1138]:
                - paragraph [ref=f2e1139]: "9876543210"
                - button [ref=f2e1140]
              - paragraph [ref=f2e1144]: 123 Test Street
              - paragraph [ref=f2e1145]: Delhi - 110001
              - paragraph [ref=f2e1146]: Zone - A
            - generic [ref=f2e1147]:
              - generic [ref=f2e1148]:
                - generic [ref=f2e1149]:
                  - paragraph [ref=f2e1150]: Box Size (L × W × H)
                  - generic [ref=f2e1151]: "|"
                  - button [ref=f2e1152]
                - paragraph [ref=f2e1156]: 10x12x14
              - generic [ref=f2e1157]:
                - paragraph [ref=f2e1158]: Dead Weight
                - paragraph [ref=f2e1159]: 0.20 kg
              - generic [ref=f2e1160]:
                - paragraph [ref=f2e1161]: Volumetric Weight
                - paragraph [ref=f2e1162]: 0.34 kg
            - generic [ref=f2e1163]:
              - generic [ref=f2e1164]:
                - generic [ref=f2e1165]:
                  - paragraph [ref=f2e1166]: Order Status
                  - generic [ref=f2e1167]: New
                - generic [ref=f2e1168]:
                  - paragraph [ref=f2e1169]: Tracking (AWB)
                  - paragraph [ref=f2e1170]: NA
              - generic [ref=f2e1171]:
                - generic [ref=f2e1172]:
                  - paragraph [ref=f2e1173]: Courier Partner
                  - paragraph [ref=f2e1174]: —
                - generic [ref=f2e1175]:
                  - paragraph [ref=f2e1176]: Assigned On
                  - paragraph [ref=f2e1177]: NA
            - generic [ref=f2e1178]:
              - button "Ship" [ref=f2e1179]
              - button "View Order" [ref=f2e1180] [cursor=pointer]
          - generic [ref=f2e1182]:
            - checkbox [ref=f2e1184]
            - generic [ref=f2e1185]:
              - generic [ref=f2e1186]:
                - paragraph [ref=f2e1187]: Order Number
                - generic [ref=f2e1188]:
                  - generic [ref=f2e1189] [cursor=pointer]: PW-ORDER-1795000509293
                  - button [ref=f2e1190]
              - generic [ref=f2e1194]:
                - paragraph [ref=f2e1195]: Creation Date
                - paragraph [ref=f2e1196]: 18-11-2026 11:15 AM
              - generic [ref=f2e1197]:
                - paragraph [ref=f2e1198]: Channel
                - generic [ref=f2e1199]: Test11
            - generic [ref=f2e1201]:
              - generic [ref=f2e1202]: cod
              - generic [ref=f2e1203]:
                - paragraph [ref=f2e1204]: Total Amount
                - paragraph [ref=f2e1205]: ₹1768.82
              - generic [ref=f2e1206]:
                - paragraph [ref=f2e1207]: COD Amount
                - paragraph [ref=f2e1208]: ₹1768.82
            - generic [ref=f2e1209]:
              - paragraph [ref=f2e1210]: Products
              - generic [ref=f2e1211]:
                - paragraph [ref=f2e1212]: Playwright Complete Detail Product
                - paragraph [ref=f2e1213]: "Qty: 1"
            - generic [ref=f2e1214]:
              - paragraph [ref=f2e1215]: Playwright Order Customer
              - generic [ref=f2e1216]:
                - paragraph [ref=f2e1217]: "9876543210"
                - button [ref=f2e1218]
              - paragraph [ref=f2e1222]: 123 Test Street
              - paragraph [ref=f2e1223]: Delhi - 110001
              - paragraph [ref=f2e1224]: Zone - A
            - generic [ref=f2e1225]:
              - generic [ref=f2e1226]:
                - generic [ref=f2e1227]:
                  - paragraph [ref=f2e1228]: Box Size (L × W × H)
                  - generic [ref=f2e1229]: "|"
                  - button [ref=f2e1230]
                - paragraph [ref=f2e1234]: 10x12x14
              - generic [ref=f2e1235]:
                - paragraph [ref=f2e1236]: Dead Weight
                - paragraph [ref=f2e1237]: 0.20 kg
              - generic [ref=f2e1238]:
                - paragraph [ref=f2e1239]: Volumetric Weight
                - paragraph [ref=f2e1240]: 0.34 kg
            - generic [ref=f2e1241]:
              - generic [ref=f2e1242]:
                - generic [ref=f2e1243]:
                  - paragraph [ref=f2e1244]: Order Status
                  - generic [ref=f2e1245]: New
                - generic [ref=f2e1246]:
                  - paragraph [ref=f2e1247]: Tracking (AWB)
                  - paragraph [ref=f2e1248]: NA
              - generic [ref=f2e1249]:
                - generic [ref=f2e1250]:
                  - paragraph [ref=f2e1251]: Courier Partner
                  - paragraph [ref=f2e1252]: —
                - generic [ref=f2e1253]:
                  - paragraph [ref=f2e1254]: Assigned On
                  - paragraph [ref=f2e1255]: NA
            - generic [ref=f2e1256]:
              - button "Ship" [ref=f2e1257]
              - button "View Order" [ref=f2e1258] [cursor=pointer]
          - generic [ref=f2e1260]:
            - checkbox [ref=f2e1262]
            - generic [ref=f2e1263]:
              - generic [ref=f2e1264]:
                - paragraph [ref=f2e1265]: Order Number
                - generic [ref=f2e1266]:
                  - generic [ref=f2e1267] [cursor=pointer]: PW-ORDER-1795000457298
                  - button [ref=f2e1268]
              - generic [ref=f2e1272]:
                - paragraph [ref=f2e1273]: Creation Date
                - paragraph [ref=f2e1274]: 18-11-2026 11:14 AM
              - generic [ref=f2e1275]:
                - paragraph [ref=f2e1276]: Channel
                - generic [ref=f2e1277]: Test11
            - generic [ref=f2e1279]:
              - generic [ref=f2e1280]: cod
              - generic [ref=f2e1281]:
                - paragraph [ref=f2e1282]: Total Amount
                - paragraph [ref=f2e1283]: ₹1768.82
              - generic [ref=f2e1284]:
                - paragraph [ref=f2e1285]: COD Amount
                - paragraph [ref=f2e1286]: ₹1768.82
            - generic [ref=f2e1287]:
              - paragraph [ref=f2e1288]: Products
              - generic [ref=f2e1289]:
                - paragraph [ref=f2e1290]: Playwright Complete Detail Product
                - paragraph [ref=f2e1291]: "Qty: 1"
            - generic [ref=f2e1292]:
              - paragraph [ref=f2e1293]: Playwright Order Customer
              - generic [ref=f2e1294]:
                - paragraph [ref=f2e1295]: "9876543210"
                - button [ref=f2e1296]
              - paragraph [ref=f2e1300]: 123 Test Street
              - paragraph [ref=f2e1301]: Delhi - 110001
              - paragraph [ref=f2e1302]: Zone - A
            - generic [ref=f2e1303]:
              - generic [ref=f2e1304]:
                - generic [ref=f2e1305]:
                  - paragraph [ref=f2e1306]: Box Size (L × W × H)
                  - generic [ref=f2e1307]: "|"
                  - button [ref=f2e1308]
                - paragraph [ref=f2e1312]: 10x12x14
              - generic [ref=f2e1313]:
                - paragraph [ref=f2e1314]: Dead Weight
                - paragraph [ref=f2e1315]: 0.20 kg
              - generic [ref=f2e1316]:
                - paragraph [ref=f2e1317]: Volumetric Weight
                - paragraph [ref=f2e1318]: 0.34 kg
            - generic [ref=f2e1319]:
              - generic [ref=f2e1320]:
                - generic [ref=f2e1321]:
                  - paragraph [ref=f2e1322]: Order Status
                  - generic [ref=f2e1323]: New
                - generic [ref=f2e1324]:
                  - paragraph [ref=f2e1325]: Tracking (AWB)
                  - paragraph [ref=f2e1326]: NA
              - generic [ref=f2e1327]:
                - generic [ref=f2e1328]:
                  - paragraph [ref=f2e1329]: Courier Partner
                  - paragraph [ref=f2e1330]: —
                - generic [ref=f2e1331]:
                  - paragraph [ref=f2e1332]: Assigned On
                  - paragraph [ref=f2e1333]: NA
            - generic [ref=f2e1334]:
              - button "Ship" [ref=f2e1335]
              - button "View Order" [ref=f2e1336] [cursor=pointer]
          - generic [ref=f2e1338]:
            - checkbox [ref=f2e1340]
            - generic [ref=f2e1341]:
              - generic [ref=f2e1342]:
                - paragraph [ref=f2e1343]: Order Number
                - generic [ref=f2e1344]:
                  - generic [ref=f2e1345] [cursor=pointer]: PW-ORDER-1795000388946
                  - button [ref=f2e1346]
              - generic [ref=f2e1350]:
                - paragraph [ref=f2e1351]: Creation Date
                - paragraph [ref=f2e1352]: 18-11-2026 11:13 AM
              - generic [ref=f2e1353]:
                - paragraph [ref=f2e1354]: Channel
                - generic [ref=f2e1355]: Test11
            - generic [ref=f2e1357]:
              - generic [ref=f2e1358]: cod
              - generic [ref=f2e1359]:
                - paragraph [ref=f2e1360]: Total Amount
                - paragraph [ref=f2e1361]: ₹1768.82
              - generic [ref=f2e1362]:
                - paragraph [ref=f2e1363]: COD Amount
                - paragraph [ref=f2e1364]: ₹1768.82
            - generic [ref=f2e1365]:
              - paragraph [ref=f2e1366]: Products
              - generic [ref=f2e1367]:
                - paragraph [ref=f2e1368]: Playwright Complete Detail Product
                - paragraph [ref=f2e1369]: "Qty: 1"
            - generic [ref=f2e1370]:
              - paragraph [ref=f2e1371]: Playwright Order Customer
              - generic [ref=f2e1372]:
                - paragraph [ref=f2e1373]: "9876543210"
                - button [ref=f2e1374]
              - paragraph [ref=f2e1378]: 123 Test Street
              - paragraph [ref=f2e1379]: Delhi - 110001
              - paragraph [ref=f2e1380]: Zone - A
            - generic [ref=f2e1381]:
              - generic [ref=f2e1382]:
                - generic [ref=f2e1383]:
                  - paragraph [ref=f2e1384]: Box Size (L × W × H)
                  - generic [ref=f2e1385]: "|"
                  - button [ref=f2e1386]
                - paragraph [ref=f2e1390]: 10x12x14
              - generic [ref=f2e1391]:
                - paragraph [ref=f2e1392]: Dead Weight
                - paragraph [ref=f2e1393]: 0.20 kg
              - generic [ref=f2e1394]:
                - paragraph [ref=f2e1395]: Volumetric Weight
                - paragraph [ref=f2e1396]: 0.34 kg
            - generic [ref=f2e1397]:
              - generic [ref=f2e1398]:
                - generic [ref=f2e1399]:
                  - paragraph [ref=f2e1400]: Order Status
                  - generic [ref=f2e1401]: New
                - generic [ref=f2e1402]:
                  - paragraph [ref=f2e1403]: Tracking (AWB)
                  - paragraph [ref=f2e1404]: NA
              - generic [ref=f2e1405]:
                - generic [ref=f2e1406]:
                  - paragraph [ref=f2e1407]: Courier Partner
                  - paragraph [ref=f2e1408]: —
                - generic [ref=f2e1409]:
                  - paragraph [ref=f2e1410]: Assigned On
                  - paragraph [ref=f2e1411]: NA
            - generic [ref=f2e1412]:
              - button "Ship" [ref=f2e1413]
              - button "View Order" [ref=f2e1414] [cursor=pointer]
          - generic [ref=f2e1416]:
            - checkbox [ref=f2e1418]
            - generic [ref=f2e1419]:
              - generic [ref=f2e1420]:
                - paragraph [ref=f2e1421]: Order Number
                - generic [ref=f2e1422]:
                  - generic [ref=f2e1423] [cursor=pointer]: PW-ORDER-1795000320413
                  - button [ref=f2e1424]
              - generic [ref=f2e1428]:
                - paragraph [ref=f2e1429]: Creation Date
                - paragraph [ref=f2e1430]: 18-11-2026 11:12 AM
              - generic [ref=f2e1431]:
                - paragraph [ref=f2e1432]: Channel
                - generic [ref=f2e1433]: Test11
            - generic [ref=f2e1435]:
              - generic [ref=f2e1436]: cod
              - generic [ref=f2e1437]:
                - paragraph [ref=f2e1438]: Total Amount
                - paragraph [ref=f2e1439]: ₹1768.82
              - generic [ref=f2e1440]:
                - paragraph [ref=f2e1441]: COD Amount
                - paragraph [ref=f2e1442]: ₹1768.82
            - generic [ref=f2e1443]:
              - paragraph [ref=f2e1444]: Products
              - generic [ref=f2e1445]:
                - paragraph [ref=f2e1446]: Playwright Complete Detail Product
                - paragraph [ref=f2e1447]: "Qty: 1"
            - generic [ref=f2e1448]:
              - paragraph [ref=f2e1449]: Playwright Order Customer
              - generic [ref=f2e1450]:
                - paragraph [ref=f2e1451]: "9876543210"
                - button [ref=f2e1452]
              - paragraph [ref=f2e1456]: 123 Test Street
              - paragraph [ref=f2e1457]: Delhi - 110001
              - paragraph [ref=f2e1458]: Zone - A
            - generic [ref=f2e1459]:
              - generic [ref=f2e1460]:
                - generic [ref=f2e1461]:
                  - paragraph [ref=f2e1462]: Box Size (L × W × H)
                  - generic [ref=f2e1463]: "|"
                  - button [ref=f2e1464]
                - paragraph [ref=f2e1468]: 10x12x14
              - generic [ref=f2e1469]:
                - paragraph [ref=f2e1470]: Dead Weight
                - paragraph [ref=f2e1471]: 0.20 kg
              - generic [ref=f2e1472]:
                - paragraph [ref=f2e1473]: Volumetric Weight
                - paragraph [ref=f2e1474]: 0.34 kg
            - generic [ref=f2e1475]:
              - generic [ref=f2e1476]:
                - generic [ref=f2e1477]:
                  - paragraph [ref=f2e1478]: Order Status
                  - generic [ref=f2e1479]: New
                - generic [ref=f2e1480]:
                  - paragraph [ref=f2e1481]: Tracking (AWB)
                  - paragraph [ref=f2e1482]: NA
              - generic [ref=f2e1483]:
                - generic [ref=f2e1484]:
                  - paragraph [ref=f2e1485]: Courier Partner
                  - paragraph [ref=f2e1486]: —
                - generic [ref=f2e1487]:
                  - paragraph [ref=f2e1488]: Assigned On
                  - paragraph [ref=f2e1489]: NA
            - generic [ref=f2e1490]:
              - button "Ship" [ref=f2e1491]
              - button "View Order" [ref=f2e1492] [cursor=pointer]
          - generic [ref=f2e1494]:
            - checkbox [ref=f2e1496]
            - generic [ref=f2e1497]:
              - generic [ref=f2e1498]:
                - paragraph [ref=f2e1499]: Order Number
                - generic [ref=f2e1500]:
                  - generic [ref=f2e1501] [cursor=pointer]: PW-ORDER-1794932450634
                  - button [ref=f2e1502]
              - generic [ref=f2e1506]:
                - paragraph [ref=f2e1507]: Creation Date
                - paragraph [ref=f2e1508]: 17-11-2026 04:21 PM
              - generic [ref=f2e1509]:
                - paragraph [ref=f2e1510]: Channel
                - generic [ref=f2e1511]: Test11
            - generic [ref=f2e1513]:
              - generic [ref=f2e1514]: cod
              - generic [ref=f2e1515]:
                - paragraph [ref=f2e1516]: Total Amount
                - paragraph [ref=f2e1517]: ₹59.00
              - generic [ref=f2e1518]:
                - paragraph [ref=f2e1519]: COD Amount
                - paragraph [ref=f2e1520]: ₹59.00
            - generic [ref=f2e1521]:
              - paragraph [ref=f2e1522]: Products
              - generic [ref=f2e1523]:
                - paragraph [ref=f2e1524]: polo
                - paragraph [ref=f2e1525]: "Qty: 1"
            - generic [ref=f2e1526]:
              - paragraph [ref=f2e1527]: Playwright Order Customer
              - generic [ref=f2e1528]:
                - paragraph [ref=f2e1529]: "9876543210"
                - button [ref=f2e1530]
              - paragraph [ref=f2e1534]: 123 Test Street
              - paragraph [ref=f2e1535]: Delhi - 110001
              - paragraph [ref=f2e1536]: Zone - A
            - generic [ref=f2e1537]:
              - generic [ref=f2e1538]:
                - generic [ref=f2e1539]:
                  - paragraph [ref=f2e1540]: Box Size (L × W × H)
                  - generic [ref=f2e1541]: "|"
                  - button [ref=f2e1542]
                - paragraph [ref=f2e1546]: 10x12x14
              - generic [ref=f2e1547]:
                - paragraph [ref=f2e1548]: Dead Weight
                - paragraph [ref=f2e1549]: 0.20 kg
              - generic [ref=f2e1550]:
                - paragraph [ref=f2e1551]: Volumetric Weight
                - paragraph [ref=f2e1552]: 0.34 kg
            - generic [ref=f2e1553]:
              - generic [ref=f2e1554]:
                - generic [ref=f2e1555]:
                  - paragraph [ref=f2e1556]: Order Status
                  - generic [ref=f2e1557]: New
                - generic [ref=f2e1558]:
                  - paragraph [ref=f2e1559]: Tracking (AWB)
                  - paragraph [ref=f2e1560]: NA
              - generic [ref=f2e1561]:
                - generic [ref=f2e1562]:
                  - paragraph [ref=f2e1563]: Courier Partner
                  - paragraph [ref=f2e1564]: —
                - generic [ref=f2e1565]:
                  - paragraph [ref=f2e1566]: Assigned On
                  - paragraph [ref=f2e1567]: NA
            - generic [ref=f2e1568]:
              - button "Ship" [ref=f2e1569]
              - button "View Order" [ref=f2e1570] [cursor=pointer]
          - generic [ref=f2e1572]:
            - checkbox [ref=f2e1574]
            - generic [ref=f2e1575]:
              - generic [ref=f2e1576]:
                - paragraph [ref=f2e1577]: Order Number
                - generic [ref=f2e1578]:
                  - generic [ref=f2e1579] [cursor=pointer]: PW-ORDER-1794932305262
                  - button [ref=f2e1580]
              - generic [ref=f2e1584]:
                - paragraph [ref=f2e1585]: Creation Date
                - paragraph [ref=f2e1586]: 17-11-2026 04:19 PM
              - generic [ref=f2e1587]:
                - paragraph [ref=f2e1588]: Channel
                - generic [ref=f2e1589]: Test11
            - generic [ref=f2e1591]:
              - generic [ref=f2e1592]: cod
              - generic [ref=f2e1593]:
                - paragraph [ref=f2e1594]: Total Amount
                - paragraph [ref=f2e1595]: ₹1768.82
              - generic [ref=f2e1596]:
                - paragraph [ref=f2e1597]: COD Amount
                - paragraph [ref=f2e1598]: ₹1768.82
            - generic [ref=f2e1599]:
              - paragraph [ref=f2e1600]: Products
              - generic [ref=f2e1601]:
                - paragraph [ref=f2e1602]: Playwright Complete Detail Product
                - paragraph [ref=f2e1603]: "Qty: 1"
            - generic [ref=f2e1604]:
              - paragraph [ref=f2e1605]: Playwright Order Customer
              - generic [ref=f2e1606]:
                - paragraph [ref=f2e1607]: "9876543210"
                - button [ref=f2e1608]
              - paragraph [ref=f2e1612]: 123 Test Street
              - paragraph [ref=f2e1613]: Delhi - 110001
              - paragraph [ref=f2e1614]: Zone - A
            - generic [ref=f2e1615]:
              - generic [ref=f2e1616]:
                - generic [ref=f2e1617]:
                  - paragraph [ref=f2e1618]: Box Size (L × W × H)
                  - generic [ref=f2e1619]: "|"
                  - button [ref=f2e1620]
                - paragraph [ref=f2e1624]: 10x12x14
              - generic [ref=f2e1625]:
                - paragraph [ref=f2e1626]: Dead Weight
                - paragraph [ref=f2e1627]: 0.20 kg
              - generic [ref=f2e1628]:
                - paragraph [ref=f2e1629]: Volumetric Weight
                - paragraph [ref=f2e1630]: 0.34 kg
            - generic [ref=f2e1631]:
              - generic [ref=f2e1632]:
                - generic [ref=f2e1633]:
                  - paragraph [ref=f2e1634]: Order Status
                  - generic [ref=f2e1635]: New
                - generic [ref=f2e1636]:
                  - paragraph [ref=f2e1637]: Tracking (AWB)
                  - paragraph [ref=f2e1638]: NA
              - generic [ref=f2e1639]:
                - generic [ref=f2e1640]:
                  - paragraph [ref=f2e1641]: Courier Partner
                  - paragraph [ref=f2e1642]: —
                - generic [ref=f2e1643]:
                  - paragraph [ref=f2e1644]: Assigned On
                  - paragraph [ref=f2e1645]: NA
            - generic [ref=f2e1646]:
              - button "Ship" [ref=f2e1647]
              - button "View Order" [ref=f2e1648] [cursor=pointer]
          - generic [ref=f2e1650]:
            - checkbox [ref=f2e1652]
            - generic [ref=f2e1653]:
              - generic [ref=f2e1654]:
                - paragraph [ref=f2e1655]: Order Number
                - generic [ref=f2e1656]:
                  - generic [ref=f2e1657] [cursor=pointer]: PW-ORDER-1794902455725
                  - button [ref=f2e1658]
              - generic [ref=f2e1662]:
                - paragraph [ref=f2e1663]: Creation Date
                - paragraph [ref=f2e1664]: 17-11-2026 08:01 AM
              - generic [ref=f2e1665]:
                - paragraph [ref=f2e1666]: Channel
                - generic [ref=f2e1667]: Test11
            - generic [ref=f2e1669]:
              - generic [ref=f2e1670]: cod
              - generic [ref=f2e1671]:
                - paragraph [ref=f2e1672]: Total Amount
                - paragraph [ref=f2e1673]: ₹59.00
              - generic [ref=f2e1674]:
                - paragraph [ref=f2e1675]: COD Amount
                - paragraph [ref=f2e1676]: ₹59.00
            - generic [ref=f2e1677]:
              - paragraph [ref=f2e1678]: Products
              - generic [ref=f2e1679]:
                - paragraph [ref=f2e1680]: polo
                - paragraph [ref=f2e1681]: "Qty: 1"
            - generic [ref=f2e1682]:
              - paragraph [ref=f2e1683]: Playwright Order Customer
              - generic [ref=f2e1684]:
                - paragraph [ref=f2e1685]: "9876543210"
                - button [ref=f2e1686]
              - paragraph [ref=f2e1690]: 123 Test Street
              - paragraph [ref=f2e1691]: Delhi - 110001
              - paragraph [ref=f2e1692]: Zone - A
            - generic [ref=f2e1693]:
              - generic [ref=f2e1694]:
                - generic [ref=f2e1695]:
                  - paragraph [ref=f2e1696]: Box Size (L × W × H)
                  - generic [ref=f2e1697]: "|"
                  - button [ref=f2e1698]
                - paragraph [ref=f2e1702]: 10x12x14
              - generic [ref=f2e1703]:
                - paragraph [ref=f2e1704]: Dead Weight
                - paragraph [ref=f2e1705]: 0.20 kg
              - generic [ref=f2e1706]:
                - paragraph [ref=f2e1707]: Volumetric Weight
                - paragraph [ref=f2e1708]: 0.34 kg
            - generic [ref=f2e1709]:
              - generic [ref=f2e1710]:
                - generic [ref=f2e1711]:
                  - paragraph [ref=f2e1712]: Order Status
                  - generic [ref=f2e1713]: New
                - generic [ref=f2e1714]:
                  - paragraph [ref=f2e1715]: Tracking (AWB)
                  - paragraph [ref=f2e1716]: NA
              - generic [ref=f2e1717]:
                - generic [ref=f2e1718]:
                  - paragraph [ref=f2e1719]: Courier Partner
                  - paragraph [ref=f2e1720]: —
                - generic [ref=f2e1721]:
                  - paragraph [ref=f2e1722]: Assigned On
                  - paragraph [ref=f2e1723]: NA
            - generic [ref=f2e1724]:
              - button "Ship" [ref=f2e1725]
              - button "View Order" [ref=f2e1726] [cursor=pointer]
        - generic [ref=f2e1727]:
          - generic [ref=f2e1728]:
            - generic [ref=f2e1729]: Showing 1–20 of 28 orders
            - generic [ref=f2e1730]:
              - generic [ref=f2e1731]: "Rows per page:"
              - combobox [ref=f2e1732]:
                - option "20" [selected]
                - option "50"
                - option "100"
          - generic [ref=f2e1733]:
            - button "«" [disabled] [ref=f2e1734]
            - button "Prev" [disabled] [ref=f2e1735]
            - button "1" [ref=f2e1736]
            - button "2" [ref=f2e1737]
            - button "Next" [ref=f2e1738]
            - button "»" [ref=f2e1739]
  - region "Notifications alt+T":
    - list:
      - listitem [ref=f2e1740]:
        - button "Close toast" [ref=f2e1741] [cursor=pointer]
        - generic [ref=f2e1749]: "Waybill Generation Successful | Pickup scheduled (token: 14083828). AWB: 77356402852"
```

# Test source

```ts
  66  | 		this.productNameInput = page.getByRole('textbox', { name: 'Product Name' }).first();
  67  | 		this.productSpinbuttons = page.locator('input[name*="unitPrice" i], input[name*="quantity" i], input[name*="discount" i], input[name*="taxRate" i]');
  68  | 		this.unitPriceInput = page.locator('input[name*="unitPrice" i]').first();
  69  | 		this.quantityInput = page.locator('input[name*="quantity" i]').first();
  70  | 		this.discountInput = page.locator('input[name*="discount" i]').first();
  71  | 		this.taxRateInput = page.locator('input[name*="taxRate" i]').first();
  72  | 		this.packageWeightInput = page.getByRole('textbox', { name: 'Kg' }).first();
  73  | 		this.packageDimensionInputs = page.getByRole('textbox', { name: 'Cm' });
  74  | 		this.orderNumberInput = page.getByRole('textbox', { name: 'Order Number' });
  75  | 		this.createOrderButton = page.getByRole('button', { name: /^Create Order$/i });
  76  | 	}
  77  | 
  78  | 	async open() {
  79  | 		await this.page.goto('/manage-orders', { waitUntil: 'domcontentloaded' });
  80  | 		await this.waitForLoad();
  81  | 	}
  82  | 
  83  | 	async openCreateOrder() {
  84  | 		await this.addOrderButton.waitFor({ state: 'visible', timeout: 15000 });
  85  | 		await this.addOrderButton.click();
  86  | 		await expect(this.createOrderHeading).toBeVisible({ timeout: 30000 });
  87  | 	}
  88  | 
  89  | 	async createOrder(details: OrderDetails) {
  90  | 		await this.openCreateOrder();
  91  | 
  92  | 		await this.mobileInputs.first().fill(details.customerMobile);
  93  | 		await this.fullNameInputs.first().fill(details.customerName);
  94  | 		await this.addressInputs.first().fill(details.address);
  95  | 		await this.pincodeInputs.first().fill(details.pincode);
  96  | 		if (details.email) {
  97  | 			await this.emailInputs.first().fill(details.email);
  98  | 		}
  99  | 		await this.selectPaymentMethod(details.paymentMethod ?? 'COD');
  100 | 		await this.billingSameAsDeliveryCheckbox.check();
  101 | 
  102 | 		await this.skuInput.fill(details.sku);
  103 | 		await this.productNameInput.fill(details.productName);
  104 | 		await this.unitPriceInput.fill(details.unitPrice);
  105 | 		await this.quantityInput.fill(details.quantity);
  106 | 		await this.discountInput.fill(details.discount ?? '0');
  107 | 		await this.taxRateInput.fill(details.taxRate ?? '18');
  108 | 
  109 | 		await this.packageWeightInput.fill(details.deadWeight);
  110 | 		await this.packageDimensionInputs.nth(0).fill(details.length);
  111 | 		await this.packageDimensionInputs.nth(1).fill(details.breadth);
  112 | 		await this.packageDimensionInputs.nth(2).fill(details.height);
  113 | 		await this.orderNumberInput.fill(details.orderNumber);
  114 | 
  115 | 		await this.createOrderButton.click();
  116 | 		const orderNumberText = this.page.getByText(details.orderNumber, { exact: true }).first();
  117 | 		await expect(orderNumberText, `Expected created order ${details.orderNumber} to appear in the orders list.`)
  118 | 			.toBeVisible({ timeout: 30000 });
  119 | 
  120 | 		const orderCard = orderNumberText.locator('xpath=ancestor::*[.//button[normalize-space(.)="View Order"]][1]');
  121 | 		await expect(orderCard.getByText(new RegExp(`^${details.paymentMethod ?? 'COD'}$`, 'i')))
  122 | 			.toBeVisible();
  123 | 	}
  124 | 
  125 | 	async selectPaymentMethod(paymentMethod: 'COD' | 'Prepaid') {
  126 | 		const paymentOption = this.page.getByText(paymentMethod, { exact: true }).last();
  127 | 
  128 | 		await paymentOption.waitFor({ state: 'visible', timeout: 15000 });
  129 | 		await paymentOption.click();
  130 | 		await expect(this.page.getByText('Please select a payment method', { exact: true })).toBeHidden({ timeout: 5000 });
  131 | 	}
  132 | 
  133 | 	async createShipment(orderNumber: string) {
  134 | 		const orderNumberText = this.page.getByText(orderNumber, { exact: true }).first();
  135 | 		await expect(orderNumberText, `Expected the newly created order ${orderNumber} to be visible.`)
  136 | 			.toBeVisible({ timeout: 30000 });
  137 | 
  138 | 		const orderCard = orderNumberText.locator('xpath=ancestor::*[.//button[normalize-space(.)="View Order"]][1]');
  139 | 		const openShipmentButton = orderCard.getByRole('button', { name: /^Ship$/i });
  140 | 		await openShipmentButton.waitFor({ state: 'visible', timeout: 15000 });
  141 | 		await openShipmentButton.click();
  142 | 
  143 | 		await expect(this.page.getByRole('heading', { name: /^Order Details$/i })).toBeVisible({ timeout: 15000 });
  144 | 
  145 | 		await this.page.locator('.flex.flex-col.items-center.justify-center.py-12')
  146 | 			.waitFor({ state: 'hidden', timeout: 30000 });
  147 | 
  148 | 		const drawer = this.page.locator('.fixed.right-0').first();
  149 | 		const courierShipButtons = drawer.getByRole('button', { name: /^SHIP\s*(>>)?$/i });
  150 | 		await expect(courierShipButtons.first()).toBeVisible({ timeout: 15000 });
  151 | 		const courierCount = await courierShipButtons.count();
  152 | 		const failedCouriers: string[] = [];
  153 | 
  154 | 		for (let index = 0; index < courierCount; index++) {
  155 | 			const shipButton = courierShipButtons.nth(index);
  156 | 			const courierOption = shipButton.locator('xpath=ancestor::div[.//button[normalize-space(.)="SHIP"]][1]');
  157 | 			const courierName = (await courierOption.innerText()).replace(/\s+/g, ' ').trim();
  158 | 
  159 | 			await shipButton.scrollIntoViewIfNeeded();
  160 | 			await shipButton.click();
  161 | 
  162 | 			let attemptResult: 'shipped' | 'failed' | 'pending' = 'pending';
  163 | 			let errorMessage = '';
  164 | 			for (let poll = 0; poll < 30; poll++) {
  165 | 				const rowText = await orderCard.isVisible()
> 166 | 					? await orderCard.innerText({ timeout: 1000 })
      |                        ^ TimeoutError: locator.innerText: Timeout 1000ms exceeded.
  167 | 					: '';
  168 | 				const hasShipmentStatus = /Order Status\s+(?:Packed|Manifested|Dispatch(?:ed)?|Shipped|In Transit)\b/i.test(rowText);
  169 | 				const hasAwb = /Tracking \(AWB\)\s+(?!NA\b)[A-Z0-9-]+/i.test(rowText);
  170 | 
  171 | 				if (hasShipmentStatus || hasAwb) {
  172 | 					attemptResult = 'shipped';
  173 | 					break;
  174 | 				}
  175 | 
  176 | 				const errorToast = this.page
  177 | 					.locator('[role="alert"], [role="status"], [data-sonner-toast]')
  178 | 					.filter({ hasText: /unauthorized|failed|error|unable|not available|try again|suspicious/i })
  179 | 					.last();
  180 | 				if (await errorToast.isVisible().catch(() => false)) {
  181 | 					attemptResult = 'failed';
  182 | 					errorMessage = (await errorToast.innerText()).replace(/\s+/g, ' ').trim();
  183 | 					const closeToast = errorToast.getByRole('button', { name: /close/i });
  184 | 					if (await closeToast.isVisible().catch(() => false)) {
  185 | 						await closeToast.click();
  186 | 					}
  187 | 					break;
  188 | 				}
  189 | 
  190 | 				await this.page.waitForTimeout(500);
  191 | 			}
  192 | 
  193 | 			if (attemptResult === 'shipped') {
  194 | 				return;
  195 | 			}
  196 | 
  197 | 			if (attemptResult === 'failed') {
  198 | 				failedCouriers.push(`${courierName}: ${errorMessage}`);
  199 | 				continue;
  200 | 			}
  201 | 
  202 | 			throw new Error(
  203 | 				`Shipment attempt with courier "${courierName}" did not show a success status or an explicit failure. ` +
  204 | 				`Stopped to avoid creating a duplicate shipment for order ${orderNumber}.`,
  205 | 			);
  206 | 		}
  207 | 
  208 | 		throw new Error(
  209 | 			`Could not ship order ${orderNumber}; all ${courierCount} courier options failed. ` +
  210 | 			failedCouriers.join(' | '),
  211 | 		);
  212 | 	}
  213 | 
  214 | 	async cancelShipment(orderNumber: string) {
  215 | 		const drawer = this.page.locator('.fixed.right-0').first();
  216 | 		if (await drawer.isVisible()) {
  217 | 			await drawer.getByRole('button').first().click();
  218 | 			await expect(drawer).toBeHidden({ timeout: 10000 });
  219 | 		}
  220 | 
  221 | 		const packedTab = this.page.getByRole('tab', { name: /^Packed(?:\s+\d+)?$/i });
  222 | 		await packedTab.click();
  223 | 
  224 | 		const orderNumberText = this.page.getByText(orderNumber, { exact: true }).first();
  225 | 		await expect(orderNumberText, `Expected shipped order ${orderNumber} in the Packed tab.`)
  226 | 			.toBeVisible({ timeout: 30000 });
  227 | 
  228 | 		const orderRow = orderNumberText.locator('xpath=ancestor::*[.//button[normalize-space(.)="View Order"]][1]');
  229 | 		await orderRow.waitFor({ state: 'visible', timeout: 15000 });
  230 | 
  231 | 		const orderActionsButton = orderNumberText.locator('xpath=..').getByRole('button');
  232 | 		await orderActionsButton.click();
  233 | 
  234 | 		const viewOrderMenuItem = this.page.getByRole('menuitem', { name: /View Order/i });
  235 | 		await viewOrderMenuItem.waitFor({ state: 'visible', timeout: 10000 });
  236 | 		await viewOrderMenuItem.click();
  237 | 
  238 | 		const cancelShipmentButton = this.page.getByRole('button', { name: /^Cancel Shipment$/i });
  239 | 		await cancelShipmentButton.waitFor({ state: 'visible', timeout: 15000 });
  240 | 		await cancelShipmentButton.scrollIntoViewIfNeeded();
  241 | 		await cancelShipmentButton.click();
  242 | 
  243 | 		const confirmation = this.page.getByRole('dialog');
  244 | 		if (await confirmation.isVisible()) {
  245 | 			const confirmCancellation = confirmation.getByRole('button', {
  246 | 				name: /^(Confirm|Yes|Cancel Shipment)$/i,
  247 | 			});
  248 | 			await confirmCancellation.click();
  249 | 		}
  250 | 
  251 | 		await expect(this.page.getByText(/shipment cancelled|shipment canceled/i).first())
  252 | 			.toBeVisible({ timeout: 30000 });
  253 | 	}
  254 | 
  255 | 	async waitForLoad() {
  256 | 		await expect(this.ordersHeading).toBeVisible({ timeout: 30000 });
  257 | 	}
  258 | 
  259 | 	async searchByAwb(awb: string) {
  260 | 		await this.searchInput.fill(awb);
  261 | 	}
  262 | }
  263 | 
```