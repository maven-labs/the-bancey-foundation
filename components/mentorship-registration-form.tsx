import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

function MentorshipRegistrationForm() {
  return (
    <section className="">
      <div className="py-12 lg:py-20 xl:py-28">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-14">
            <div className="flex flex-1 flex-col gap-y-4 md:gap-y-5">
              <h2 className="text-3xl lg:text-6xl font-semibold font-heading tracking-wide">
                Join the Programme
              </h2>
              <div className="text-lg xl:text-xl whitespace-pre-wrap">
                Interested in joining this programme as a participant or mentor?
                Send us a message and a member of our team will be in touch
                with next steps and eligibility details.
              </div>
            </div>
            <div className="flex flex-1 gap-6">
              <form className="w-full flex flex-col gap-6">
                <div className="grid gap-5 w-full flex-wrap">
                  <div className="grid gap-2 w-full">
                    <Label htmlFor="firstName">First name</Label>
                    <Input
                      required
                      name="firstName"
                      id="firstName"
                      type="text"
                      className="block"
                      inputSize="lg"
                      placeholder=""
                    />
                  </div>
                  <div className="grid gap-2 w-full">
                    <Label htmlFor="lastName">Last name</Label>
                    <Input
                      required
                      name="lastName"
                      id="lastName"
                      type="text"
                      className="block"
                      inputSize="lg"
                      placeholder=""
                    />
                  </div>
                  <div className="grid gap-2 w-full">
                    <Label htmlFor="email">Email address</Label>
                    <Input
                      required
                      name="email"
                      id="email"
                      type="email"
                      className="block"
                      inputSize="lg"
                      placeholder=""
                    />
                  </div>
                  <div className="grid gap-2 w-full">
                    <Label htmlFor="phone">Phone number</Label>
                    <Input
                      required
                      name="phone"
                      id="phone"
                      type="tel"
                      className="block"
                      inputSize="lg"
                      placeholder="+233"
                    />
                  </div>
                  <div className="grid gap-2 w-full">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      required
                      name="message"
                      id="message"
                      className="block"
                      placeholder=""
                      rows={6}
                    />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    By submitting this form, you agree to be contacted by The
                    Bancey Foundation regarding your enquiry. Your information
                    will be handled in accordance with our Privacy Policy and
                    will not be shared with third parties. Message and data
                    rates may apply for SMS correspondence.
                  </p>
                </div>
                <div className="flex items-center justify-end">
                  <Button
                    type="submit"
                    role="button"
                    variant="outline"
                    size="lg"
                    className="hover:bg-foreground hover:text-background"
                  >
                    <span>Submit</span>
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MentorshipRegistrationForm;
