# Aurelia Software Compatibility Kit and CP/M Alliance

This reading uses foundation revision c716c1d. Dates and licensing arrangements belong to the story. The question concerns the internal product history.

## Two different tests

AION Software's version 1.0 is a manufacturer and integrator package for reproducing Aurelia application behaviour on an independently designed computer. The software edition describes what the engineer receives. The product wraps that edition. Basic published interfaces are accessible without the earlier developer registration. Optional engineering support and application certification are separate products. Their service specifications remain empty, as flagged by change.closeout_compatibility_services. The generic execution paragraph calls the kit an application suite and leaves workspace unspecified. The two preceding chapters supply the engineering purpose.

For example, an integrator could adapt display, keyboard, disk and printer calls to its own hardware using the supplied source. The engineer runs diagnostics, checks failure cases and memory limits, then calculates, prints, saves and reopens example work with the Abacus and Business Tools workloads. Versioned results define which combinations passed. Native hardware is permitted. Existing Z80 binaries still depend on instruction, memory and runtime behaviour. Application redistribution requires separate licences.

DRI's full CP/M Alliance platform test additionally requires a licensed CP/M build with the GlyphUI ABI, AION Video Link and working FlexiBUS on the tested host. AION's application checks can inform that work. The records specify no compulsory use of the AION kit or automatic transfer of results to DRI.

## Sequence

- 5 June 1978 — Aurelia introduces the Alliance commercially.
- 10 and 27 November 1978 — DRI opens external qualification, then the parties sign the Tandy agreement. AION funds and maintains a specific Abacus port.
- 5 May 1979 — DRI publishes the Alliance OEM qualification kit.
- 15 October 1979 — Tandy releases the 64 KB Model II configuration. Native video leaves the Video Link requirement unmet even with the qualified FlexiBUS option. DRI records partial compatibility.
- 3 December 1979 — AION releases the independent implementation kit alongside Berenice. The Tandy acceptance work is a plausible precedent. Neither the agreement nor the kit documents shared source code, a contractual deliverable or Tandy use of the December package.
- January–March 1980 — manufacturer porting workshops and configuration reports fit the kit's purpose. No participant or mandatory kit use is specified.
- 14 December 1981 and 18 January 1982 — DRI certifies passing eight-bit configurations ahead of the partner launch. The records establish no individual manufacturer's use of the AION kit.

## Foundation sources

[Software edition, chapters 1–3](https://github.com/venwry/aion_logix/blob/c716c1d/data_foundation/software_edition.json#L4549) · [Product](https://github.com/venwry/aion_logix/blob/c716c1d/data_foundation/product.json#L9592) · [Developer access](https://github.com/venwry/aion_logix/blob/c716c1d/data_foundation/assumption.json#L442) · [DRI and Tandy agreements](https://github.com/venwry/aion_logix/blob/c716c1d/data_foundation/agreement.json) · [CP/M Alliance requirements](https://github.com/venwry/aion_logix/blob/c716c1d/data_foundation/technology.json) · [Dated events](https://github.com/venwry/aion_logix/blob/c716c1d/data_foundation/event.json) · [Porting workshops](https://github.com/venwry/aion_logix/blob/c716c1d/data_foundation/process.json)

## Alliance launch and operating-system terminology

The [Aurelia premiere](https://github.com/venwry/aion_logix/blob/f2283d7/data_foundation/event.json#L825) explicitly introduces CP/M Alliance on 5 June 1978. This is the earliest recorded public introduction. A separate earlier announcement is unspecified. The [18 January 1982 launch](https://github.com/venwry/aion_logix/blob/f2283d7/data_foundation/event.json#L3720) introduces partner ranges internationally.

The [Alliance specification](https://github.com/venwry/aion_logix/blob/f2283d7/data_foundation/technology.json#L3211) requires a licensed DRI CP/M edition incorporating the GlyphUI application binary interface. GlyphOS CP/M supplies those services on Aurelia. The DRI agreement allows other host implementations. The specification leaves the operating-system brand, exact cartridge image and other Aurelia-specific extensions open.
