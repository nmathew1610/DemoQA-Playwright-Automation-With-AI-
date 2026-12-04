/**
 * Probes for the parts of the site that are missing on this deployment.
 *
 * Known-bug tests use them as `test.fail(await isMissing(request, path), ...)`:
 * the test is expected to fail only while the endpoint really returns 404.
 * Once the backend is deployed, the probe returns false and the test must pass for real.
 */

/** True when `path` returns 404 Not Found. */
async function isMissing(request, path) {
  return (await request.get(path)).status() === 404;
}

/** True when /swagger does not contain the Swagger UI. */
async function isSwaggerMissing(request) {
  return !(await (await request.get('/swagger')).text()).includes('swagger-ui');
}

module.exports = { isMissing, isSwaggerMissing };
