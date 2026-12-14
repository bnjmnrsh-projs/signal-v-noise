/**
 * Collate responses into a single object.
 *
 * @param {Object} obj
 * @returns {Object} - The API response collated into one object.
 */
function fCollateResponses(obj, aToFetch) {
  const oCollated = {}
  obj.forEach(function (el, i) {
    try {
      JSON.parse(el)
    } catch (oError) {
      console.error('fCollateResponses error', oError)
      return (oCollated[aToFetch[i][0]] = {
        error: `Error collating: ${oError}`
      })
    }
    oCollated[aToFetch[i][0]] = JSON.parse(el)
  })
  return oCollated
}

export { fCollateResponses }
