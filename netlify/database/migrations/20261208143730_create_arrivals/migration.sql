CREATE TABLE "arrivals" (
	"name_key" text PRIMARY KEY,
	"name" text NOT NULL,
	"at" timestamp with time zone NOT NULL,
	"walkin" boolean NOT NULL
);
