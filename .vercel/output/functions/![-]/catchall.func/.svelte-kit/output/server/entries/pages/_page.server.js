import { M as MARKETHYPE_API_KEY, g as getProduction, P as POSTMARK_API_TOKEN } from "../../chunks/tickster.js";
import { filter, NotFoundError } from "@prismicio/client";
import { f as fail, e as error } from "../../chunks/index.js";
import { c as createClient } from "../../chunks/prismic.js";
async function signup({ request }) {
  const { email, name, subscription, form } = (
    /** @type {{ [key: string]: string }}  */
    Object.fromEntries(await request.formData())
  );
  if (!name) return fail(400, { signup: { email, form } });
  if (!email) return fail(400, { signup: { name, form } });
  const names = name.split(" ");
  const lastName = names.length > 1 ? names.pop() : "";
  const firstName = names.join(" ");
  try {
    const res = await fetch(
      "https://api.markethype.io/ingestion/v1/imports/contacts",
      {
        method: "POST",
        headers: {
          accept: "application/json",
          "X-API-TOKEN": MARKETHYPE_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contacts: [
            {
              firstName,
              lastName,
              emails: [email],
              consent: {
                subscriptionType: [subscription],
                legalBasis: "freelyGiven",
                occurredAt: /* @__PURE__ */ new Date()
              }
            }
          ]
        })
      }
    );
    if (!res.ok) {
      throw new Error("Kunde inte spara uppgifter.");
    }
    return { signup: { success: true, form } };
  } catch (err) {
    return fail(500, { signup: { success: false, name, email, form } });
  }
}
const graphQuery = `
  {
    page {
      ...pageFields
      parent {
        ...on page {
          title
          shortname
        }
      }
      body {
        ...on link_blurb {
          non-repeat {
            ...non-repeatFields
            link {
              ...on page {
                theme
                title
                shortname
                parent
                description
                featured_image
                cta
              }
            }
          }
        }
        ...on file_blurb {
          non-repeat {
            ...non-repeatFields
          }
        }
        ...on any_blurb {
          non-repeat {
            ...non-repeatFields
          }
        }
        ...on heading {
          non-repeat {
            ...non-repeatFields
          }
        }
        ...on text {
          non-repeat {
            ...non-repeatFields
          }
          repeat {
            ...repeatFields
          }
        }
        ...on accordion {
          non-repeat {
            ...non-repeatFields
          }
          repeat {
            ...repeatFields
          }
        }
        ...on button {
          non-repeat {
            ...non-repeatFields
          }
        }
        ...on author {
          non-repeat {
            ...non-repeatFields
          }
        }
        ...on signup {
          non-repeat {
            ...non-repeatFields
          }
        }
        ...on quote {
          non-repeat {
            ...non-repeatFields
          }
        }
        ...on pjas_hypebild_ {
          non-repeat {
            ...non-repeatFields
          }
        }
        ...on team {
          non-repeat {
            ...non-repeatFields
          }
          repeat {
            ...repeatFields
          }
        }
        ...on instagram-bilder {
          non-repeat {
            ...non-repeatFields
          }
          repeat {
            ...repeatFields
          }
        }
        ...on video {
          non-repeat {
            ...non-repeatFields
          }
          repeat {
            ...repeatFields
          }
        }
        ...on image {
          non-repeat {
            ...non-repeatFields
          }
        }
        ...on resources {
          non-repeat {
            ...non-repeatFields
            event {
              ...on event {
                title
                theme
                description
                poster
              }
            }
          }
          repeat {
            ...repeatFields
          }
        }
        ...on branding {
          non-repeat {
            ...non-repeatFields
          }
        }
        ...on school_booking_form {
          non-repeat {
            ...non-repeatFields
          }
        }
        ...on upcoming_shows {
          non-repeat {
            ...non-repeatFields
            event {
              ...on event {
                ...eventFields
              }
            }
          }
        }
      }
    }
  }
`.replace(/\n\s+/g, "\n");
async function load(event) {
  const { fetch: fetch2, params, request } = event;
  const { slug = "start" } = params;
  try {
    const client = createClient({ fetch: fetch2, request });
    const page = await client.getByUID("page", slug, { graphQuery });
    const data = { page };
    await Promise.all(
      page.data.body.map(async (slice) => {
        if (slice.slice_type === "upcoming_shows") {
          const events = slice.primary.event?.id ? [slice.primary.event] : await client.get({
            filters: [
              filter.at("document.type", "event"),
              filter.dateAfter("my.event.archive_on", Date.now())
            ]
          }).then((response) => response.results);
          try {
            data[slice.id] = await Promise.all(
              events.map(async (_event) => {
                const production = await getProduction(
                  _event.data.buy_link.url,
                  event
                );
                return { ..._event, production };
              })
            );
          } catch {
          }
        }
      })
    );
    return data;
  } catch (err) {
    const status = err instanceof NotFoundError ? 404 : 500;
    const message = err instanceof Error ? err.message : String(err);
    error(status, message);
  }
}
const actions = {
  signup,
  async booking({ fetch: fetch2, request }) {
    const data = await request.formData();
    const groups = {};
    for (const [key, value] of data.entries()) {
      const [group, name] = key.split(":");
      if (!groups[group]) groups[group] = {};
      groups[group][name] = value;
    }
    const res = await fetch2("https://api.postmarkapp.com/email", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Postmark-Server-Token": POSTMARK_API_TOKEN
      },
      body: JSON.stringify({
        MessageStream: "outbound",
        To: "bokning@ungaklara.se",
        From: "ungaklara.se <bokning@ungaklara.se>",
        Subject: "Bokningsförfrågan",
        TextBody: Object.entries(groups).reduce((acc, [key, value]) => {
          acc += `
${key}
`;
          acc += Object.entries(value).reduce((acc2, [key2, value2]) => {
            acc2 += `${key2}: ${value2}
`;
            return acc2;
          }, "");
          return acc;
        }, ""),
        HtmlBody: `
          <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
          <html
            xmlns="http://www.w3.org/1999/xhtml"
            xmlns:v="urn:schemas-microsoft-com:vml"
            xmlns:o="urn:schemas-microsoft-com:office:office">
            <head>
              <meta
                http-equiv="Content-Type"
                content="text/html charset=UTF-8" />
              <meta
                name="viewport"
                content="width=device-width, initial-scale=1" />
              <meta http-equiv="X-UA-Compatible" content="IE=edge" />
              <meta name="format-detection" content="telephone=no" />
              <meta name="x-apple-disable-message-reformatting" />
              <title></title>
              <!--[if gte mso 9]>
                <xml>
                  <o:OfficeDocumentSettings>
                    <o:AllowPNG />
                    <o:PixelsPerInch>96</o:PixelsPerInch>
                  </o:OfficeDocumentSettings>
                </xml>
              <![endif]-->
              <style>
                @media only screen and (max-width: 480px) {
                  @-ms-viewport {
                    width: 320px;
                  }
                  @viewport {
                    width: 320px;
                  }
                }

                /* CLIENT-SPECIFIC STYLES */
                body,
                table,
                td,
                a {
                  -webkit-text-size-adjust: 100%;
                  -ms-text-size-adjust: 100%;
                }

                /* Prevent WebKit and Windows mobile changing default text sizes */
                table,
                td {
                  mso-table-lspace: 0pt;
                  mso-table-rspace: 0pt;
                }

                table,
                tr,
                td {
                  border-collapse: collapse !important;
                }

                /* Remove spacing between tables in Outlook 2007 and up */
                img {
                  -ms-interpolation-mode: bicubic;
                }

                /* RESET STYLES */
                img {
                  border: 0;
                  height: auto;
                  line-height: 100%;
                  outline: none;
                  text-decoration: none;
                  -ms-interpolation-mode: bicubic;
                }

                body {
                  height: 100% !important;
                  margin: 0 !important;
                  padding: 0 !important;
                  width: 100% !important;
                }

                /* iOS BLUE LINKS */
                a[x-apple-data-detectors] {
                  color: inherit !important;
                  text-decoration: none !important;
                  font-size: inherit !important;
                  font-family: inherit !important;
                  font-weight: inherit !important;
                  line-height: inherit !important;
                }

                a[x-apple-data-detectors] {
                  color: inherit !important;
                  text-decoration: none !important;
                }

                #outlook a {
                  padding: 0;
                }
              </style>
            </head>
            <body
              style="width: 100% !important; margin: 0 !important; padding: 0 !important; mso-line-height-rule: exactly; -webkit-font-smoothing: antialiased; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
              <div
                style="display: none !important; visibility: hidden; opacity: 0; overflow: hidden; mso-hide: all; height: 0; width: 0; max-height: 0; max-width: 0; font-size: 1px; line-height: 1px; color: #1F1F22;">
                Skickat via bokningsformulär på ungaklara.se
              </div>
              <div
                style="display: none !important; visibility: hidden; opacity: 0; overflow: hidden; mso-hide: all; height: 0; width: 0; max-height: 0; max-width: 0;">
                ‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;
              </div>
              <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;">
                <tbody>
                  <tr>
                    <td align="center" style="padding: 50px 40px;">
                      <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%; max-width: 400px; text-aling: left;">
                        <tbody>
                          ${Object.entries(groups).map(
          ([key, value]) => `
                              <tr>
                                <th colspan="2" align="left" style="padding: 10px 0;">${key}</th>
                              </tr>
                              <tr>
                                ${Object.entries(value).map(
            ([key2, value2]) => `
                                    <tr>
                                      <th align="left">${key2}</th>
                                      <td>${value2}</td>
                                  `
          ).join("\n")}
                              </tr>
                            `
        ).join("\n")}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </body>
          </html>
        `
      })
    });
    if (res.status !== 200) {
      return fail(500, { booking: { success: false } });
    }
    return { booking: { success: true } };
  }
};
export {
  actions,
  load
};
