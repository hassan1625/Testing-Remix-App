
const Pricing = () => {
  return (
      <s-page heading="Pricing">
          <s-section>
              <s-text>Hello World</s-text>
              <s-grid
                  gridTemplateColumns="repeat(3, 1fr)"
                  gap="small"
                  justifyContent="center"
              >
                  <s-grid-item gridColumn="span 1" border="base" borderStyle="solid" borderRadius="base">
                    <s-box padding="base">Available for iPad, iPhone, and Android.</s-box>
                  </s-grid-item>
                  <s-grid-item gridColumn="span 1" border="base" borderStyle="solid" borderRadius="base">
                    <s-box padding="base" background="subdued" border="base" >
                        Available for iPad, iPhone, and Android.
                    </s-box>
                  </s-grid-item>
                  <s-grid-item gridColumn="span 1" border="base" borderStyle="solid" borderRadius="base">
                    <s-box padding="base" background="subdued" border="base" >
                        Available for iPad, iPhone, and Android.
                    </s-box>
                  </s-grid-item>
              </s-grid>
          </s-section>
      </s-page>
  )
}

export default Pricing