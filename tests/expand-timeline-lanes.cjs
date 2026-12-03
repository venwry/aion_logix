// Capture IDs because toggling a lane rebuilds the controls.
async function expandTimelineLanes(page) {
 const ids=await page.locator('.lane-toggle[aria-expanded="false"]').evaluateAll(buttons=>buttons.map(button=>button.dataset.lane));
 for(const id of ids)await page.locator('.lane-toggle[data-lane="'+id+'"]').click();
}
module.exports={expandTimelineLanes};
