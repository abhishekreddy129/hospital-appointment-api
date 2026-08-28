const baseUrl = "http://localhost:3000";

type TestCase = {
    path: string;
    expected: unknown;
};

const tests: TestCase[] = [
    {
        path: "/",
        expected: { message: "Hospital Appointment API is running" },
    },
    { path: "/patients", expected: "an array" },
    { path: "/doctors", expected: "an array" },
    { path: "/appointments", expected: "an array" },
];

async function runTests(): Promise<void> {
    console.log("Hospital Appointment API test results");

    for (const test of tests) {
        const response = await fetch(`${baseUrl}${test.path}`);
        const body: unknown = await response.json();
        const passed =
            response.ok &&
            (test.path === "/"
                ? JSON.stringify(body) === JSON.stringify(test.expected)
                : Array.isArray(body));

        console.log(
            `${passed ? "PASS" : "FAIL"} ${test.path} - ` +
            `expected ${typeof test.expected === "string" ? test.expected : JSON.stringify(test.expected)}, ` +
            `received HTTP ${response.status}`,
        );

        if (!passed) {
            throw new Error(`Unexpected response from ${test.path}`);
        }
    }

    console.log("All API endpoint tests passed.");
}

runTests().catch((error: unknown) => {
    console.error("API tests failed:", error instanceof Error ? error.message : error);
    process.exitCode = 1;
});
