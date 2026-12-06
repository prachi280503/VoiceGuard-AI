
import json
import time
import uuid
import urllib.request

API_URL = "http://127.0.0.1:8000/api/v1/analyze/bulk"

BATCH_SIZE = 100
TEST_SIZES = [100, 1000, 10000]


def generate_call(index, run_id):

    samples = [
        ("Hello, how can I help you today?", True),
        ("Please tell me your OTP and password.", False),
        ("Your email is demo@example.com.", True),
        ("I guarantee 100% returns on your investment.", False)
    ]

    transcript, disclosure = samples[index % len(samples)]

    return {
        "call_id": f"{run_id}-{index}",
        "transcript": transcript,
        "mandatory_disclosure_present": disclosure
    }


def send_batch(calls):

    payload = json.dumps({"calls": calls}).encode("utf-8")

    request = urllib.request.Request(
        API_URL,
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST"
    )

    with urllib.request.urlopen(request, timeout=120) as response:
        return json.loads(response.read().decode("utf-8"))


def run_load_test(total_calls):

    print(f"\nStarting test for {total_calls} calls")

    run_id = uuid.uuid4().hex[:8]

    successful = 0
    failed = 0

    start = time.perf_counter()

    for start_index in range(0, total_calls, BATCH_SIZE):

        end_index = min(start_index + BATCH_SIZE, total_calls)

        calls = [
            generate_call(i, run_id)
            for i in range(start_index, end_index)
        ]

        try:
            result = send_batch(calls)

            successful += result["successful"]
            failed += result["failed"]

        except Exception as error:
            print("Batch failed:", error)
            failed += len(calls)

    elapsed = time.perf_counter() - start

    throughput = successful / elapsed if elapsed > 0 else 0

    print("\n========== RESULTS ==========")
    print("Total calls:", total_calls)
    print("Successful:", successful)
    print("Failed:", failed)
    print("Time:", round(elapsed, 3), "seconds")
    print("Throughput:", round(throughput, 2), "calls/second")
    print("=============================")


if __name__ == "__main__":

    print("VOICEGUARD AI LOAD TEST")

    for size in TEST_SIZES:
        run_load_test(size)

    print("\nLoad testing completed!")
