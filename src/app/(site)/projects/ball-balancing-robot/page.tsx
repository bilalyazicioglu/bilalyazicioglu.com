import type { Metadata } from "next";
import Image from "next/image";
import { ManPrompt, ManSection, ManTitle, manLink } from "@/components/Man";
import { HoldPlot } from "@/components/robot/HoldPlot";
import { LoopDiagram } from "@/components/robot/LoopDiagram";
import { siteConfig } from "@/site.config";

const title = "Vision-Based Ball Balancing Robot";
const description =
  "A three-servo platform that balances a ball using camera feedback. An ARM64 Linux board runs the control loop.";
const url = `${siteConfig.url}/projects/ball-balancing-robot`;
const media = "/ball-balancing-robot";
const originalDesign = "https://github.com/I-M-Robotics-Lab/Ball-Balancing-Robot";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: { index: false, follow: false, noimageindex: true, nosnippet: true },
  openGraph: null,
  twitter: null,
};

const hardware = [
  ["Board", "ARM64, quad-core Cortex-A53, Linux"],
  ["Camera", "OV5647 over MIPI CSI-2, RAW10 Bayer, 640×480"],
  ["Servo driver", "PCA9685 over I²C, 12-bit PWM at 50 Hz"],
  ["Actuators", "Three MG996R servos on their own 6 V supply"],
  ["Mechanics", "3D-printed PETG, 178 mm clear acrylic plate, 40 mm ball"],
] as const;

const results = [
  ["Mean position error", "5.0 mm", "44 s steady interval"],
  ["Median position error", "4.0 mm", "same interval"],
  ["95th percentile error", "11.4 mm", "same interval"],
  ["Push recovery", "~1.5 s", "one demonstration, outside the lab"],
  ["Camera rate", "~60 fps", "640×480"],
  ["Ball detection", "3.8 ms", "mean per frame, on the board"],
  ["Synthetic image test", "600/600", "detected, ~0.4 mm mean error"],
] as const;

function Topic({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-bold">{title}</h3>
      <div className="mt-1 max-w-[66ch] space-y-2 font-body leading-relaxed">{children}</div>
    </div>
  );
}

const caption = "mt-2 text-[13px] leading-normal text-muted";

export default function BallBalancingRobotPage() {
  return (
    <div className="font-ui text-[15px] leading-[1.75]">
      <ManPrompt command="man ball-balancing-robot" />
      <ManTitle name="ball-balancing-robot" section={7} kind="Projects" />

      <ManSection title="NAME">
        <h1 className="font-bold">{title}</h1>
        <p className="text-muted">Embedded Linux · ARM64 · Computer Vision · Control Systems</p>
        <p className="mt-2 max-w-[66ch] font-body leading-relaxed">
          A three-servo platform that keeps a ball centred on a transparent plate. A camera under the plate tracks the
          ball, and an embedded Linux board runs the whole loop, from raw frames to servo commands, about 60 times a
          second.
        </p>
      </ManSection>

      <ManSection title="DEMONSTRATION">
        <div className="grid items-start gap-5 sm:grid-cols-2">
          <figure>
            <video
              src={`${media}/recovery.mp4`}
              poster={`${media}/recovery-poster.jpg`}
              width={576}
              height={768}
              className="block h-auto w-full"
              controls muted playsInline preload="none"
              aria-label="The platform brings the ball back to the centre after two pushes. A laptop shows the live camera view."
            />
            <figcaption className={caption}>
              The ball returned to the centre in about 1.5 seconds in this run. The laptop just displays the camera feed.
            </figcaption>
          </figure>
          <figure>
            <video
              src={`${media}/balance.mp4`}
              poster={`${media}/balance-poster.jpg`}
              width={464}
              height={618}
              className="block h-auto w-full"
              controls muted playsInline preload="none"
              aria-label="Close-up of the plate tilting slightly to keep the ball near the centre."
            />
            <figcaption className={caption}>
              Small adjustments keep the ball centred. The board and the camera’s CSI-2 ribbon cable are at the lower left.
            </figcaption>
          </figure>
        </div>
      </ManSection>

      <ManSection title="ARCHITECTURE">
        <LoopDiagram />
        <dl className="mt-5 grid grid-cols-1 gap-x-[3ch] sm:grid-cols-[max-content_minmax(0,1fr)] sm:gap-y-1">
          {hardware.map(([term, detail]) => (
            <div key={term} className="contents">
              <dt className="text-muted">{term}</dt>
              <dd className="mb-2 sm:mb-0">{detail}</dd>
            </div>
          ))}
        </dl>
      </ManSection>

      <ManSection title="IMPLEMENTATION">
        <div className="space-y-6">
          <Topic title="Hardware and software integration">
            <p>
              The original design targets a Raspberry Pi 4, and its software depends on Pi-specific libraries. We redrew
              the base plate for our ARM64 board and adapted the mounts and arm links to fit MG996R servos.
              We rewrote camera capture, image processing, servo output and control in Python.
            </p>
            <p>
              The board&apos;s system image is untouched. An existing OV5647 driver is loaded from the project directory
              by a setup script, which also configures the image format.
            </p>
          </Topic>
          <figure>
            {/* Serve the original URL so the photo gets the project's X-Robots-Tag. */}
            <Image
              unoptimized
              src={`${media}/board.jpg`}
              alt="The Linux board on a yellow workbench with I²C wires on its pin header and the servo base to its left."
              width={1800}
              height={1128}
              className="h-auto w-full"
            />
            <figcaption className={caption}>
              The I²C wires on the board’s pin header run to the PCA9685 servo driver.
            </figcaption>
          </figure>
          <Topic title="Camera and image processing">
            <p>
              Each RAW10 frame is debayered and gamma-corrected, then scaled down to 200 pixels wide and blurred. The ball
              is dark against a bright background, so detection thresholds dark pixels, cleans the mask with morphological
              operations and rejects shapes that are not round and solid enough. The largest remaining region is the ball.
            </p>
            <p>
              Fitting the plate&apos;s rim in the image gives the scale, 3.39 pixels per millimetre, so the controller
              works in millimetres.
            </p>
          </Topic>
          <Topic title="Control">
            <p>
              Tilt sets the ball&apos;s acceleration, so each axis behaves as a double integrator. A PID controller per
              axis turns position error into plate tilt, with a low-pass filter on velocity and the proportional and
              derivative terms limited to 3°. Small-angle inverse kinematics then maps the tilt to three arm angles.
            </p>
            <p>
              Camera and servo delay is about 0.1 to 0.15 s, much longer than the 3.8 ms spent finding the ball. The gains
              were chosen in a simulation that includes that delay.
            </p>
          </Topic>
          <Topic title="Servo output and calibration">
            <p>
              The board sets pulse widths on the PCA9685 over I²C. Each servo&apos;s level position and the
              pulse-to-angle slope, 13.5 µs per degree, were measured on the assembled platform. One PWM step is 4.88 µs,
              or about 0.36° at the servo arm.
            </p>
          </Topic>
          <Topic title="Monitoring and protection">
            <p>
              A page served by the board shows the live camera view, start and stop buttons, and sliders for the threshold
              and gains. Every run logs ball position, plate tilt and servo commands.
            </p>
            <ul className="list-[square] space-y-1 pl-5 marker:text-accent">
              <li>Servo outputs stay off until a run is started, then the arms move to level in small steps.</li>
              <li>Pulses are always clamped to 1000–2000 µs.</li>
              <li>If the ball is lost, the plate returns to level.</li>
              <li>After 400 ms without a camera frame, or on an application error, servo output is cut.</li>
            </ul>
          </Topic>
          <figure className="max-w-[464px]">
            <video
              src={`${media}/monitor.mp4`}
              poster={`${media}/monitor-poster.jpg`}
              width={464}
              height={320}
              className="block h-auto w-full"
              controls muted playsInline preload="none"
              aria-label="The camera view shows the ball and the requested direction of tilt above the PID controls."
            />
            <figcaption className={caption}>
              The green circle tracks the ball. The red arrow shows the commanded tilt direction.
            </figcaption>
          </figure>
        </div>
      </ManSection>

      <ManSection title="RESULTS">
        <dl className="grid grid-cols-[minmax(0,1fr)_max-content] gap-x-4 sm:grid-cols-[max-content_max-content_minmax(0,1fr)] sm:gap-x-[3ch]">
          {results.map(([metric, value, condition]) => (
            <div key={metric} className="contents">
              <dt>{metric}</dt>
              <dd className="text-right font-bold sm:text-left">{value}</dd>
              <dd className="col-span-2 mb-2 text-[13px] text-muted sm:col-span-1 sm:mb-0 sm:text-[15px]">{condition}</dd>
            </div>
          ))}
        </dl>
        <figure className="mt-7">
          <HoldPlot />
          <figcaption className={`${caption} max-w-[72ch]`}>
            The run behind the position figures. Early on, the ball strayed and was lost from view several times. The
            shaded 44 s are the steady interval. They include one excursion to about 45 mm, corrected in about 2 s.
          </figcaption>
        </figure>
        <p className="mt-5 max-w-[66ch] font-body leading-relaxed">
          These figures come from individual runs. Detection depends on lighting and
          background, which was the system&apos;s weakest point. The software runs in Linux user space and makes no hard
          real-time guarantees.
        </p>
      </ManSection>

      <ManSection title="CREDITS">
        <p className="max-w-[66ch] font-body leading-relaxed">
          Developed as a collaborative engineering project at Marmara University with Ali Talha Yurtseven and Yusuf Talha
          Sağırlı. The mechanical platform was adapted from the open-source{" "}
          <a href={originalDesign} target="_blank" rel="noopener noreferrer" className={manLink}>
            Ball-Balancing-Robot
          </a>{" "}
          project by I-M-Robotics-Lab (GPL-3.0), with the control software rewritten for embedded Linux.
        </p>
      </ManSection>
    </div>
  );
}
