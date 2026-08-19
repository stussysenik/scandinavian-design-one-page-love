import { Config } from "@remotion/cli/config";

Config.setEntryPoint("./showcase/index.ts");
Config.setPublicDir("./demos");
Config.setOverwriteOutput(true);
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(90);
Config.setConcurrency("50%");
