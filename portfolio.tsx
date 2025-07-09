import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, Calendar, MapPin, Facebook, Twitter, Instagram } from "lucide-react"
import Image from "next/image"

export default function Component() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="flex max-w-7xl mx-auto">
        {/* Left Sidebar */}
        <div className="w-80 p-6">
          <Card className="bg-gray-800 border-gray-700 rounded-3xl overflow-hidden">
            <CardContent className="p-8 text-center">
              {/* Profile Image */}
              <div className="mb-6">
                <Avatar className="w-32 h-32 mx-auto mb-4 rounded-3xl">
                  <AvatarImage src="/placeholder.svg?height=128&width=128" alt="Farhan Ullah" />
                  <AvatarFallback className="text-2xl bg-gray-700 rounded-3xl">FU</AvatarFallback>
                </Avatar>
                <h2 className="text-2xl font-bold mb-2">Farhan Ullah</h2>
                <Badge className="bg-gray-700 text-gray-300 hover:bg-gray-700 rounded-lg px-4 py-1">
                  Graphic Designer
                </Badge>
              </div>

              {/* Contact Info */}
              <div className="space-y-4 text-left">
                <div className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-xl">
                  <Mail className="w-5 h-5 text-yellow-500" />
                  <div>
                    <p className="text-xs text-gray-400 uppercase">EMAIL</p>
                    <p className="text-sm">fk40273@gmail.co...</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-xl">
                  <Phone className="w-5 h-5 text-yellow-500" />
                  <div>
                    <p className="text-xs text-gray-400 uppercase">PHONE</p>
                    <p className="text-sm">+92 3140394255</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-xl">
                  <Calendar className="w-5 h-5 text-yellow-500" />
                  <div>
                    <p className="text-xs text-gray-400 uppercase">BIRTHDAY</p>
                    <p className="text-sm">01, 01, 2001</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-xl">
                  <MapPin className="w-5 h-5 text-yellow-500" />
                  <div>
                    <p className="text-xs text-gray-400 uppercase">LOCATION</p>
                    <p className="text-sm">Mardan, KPK, Pakistan</p>
                  </div>
                </div>
              </div>

              {/* Social Icons */}
              <div className="flex justify-center gap-4 mt-8">
                <Facebook className="w-5 h-5 text-gray-400 hover:text-yellow-500 cursor-pointer" />
                <Twitter className="w-5 h-5 text-gray-400 hover:text-yellow-500 cursor-pointer" />
                <Instagram className="w-5 h-5 text-gray-400 hover:text-yellow-500 cursor-pointer" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <Card className="bg-gray-800 border-gray-700 rounded-3xl min-h-full">
            <CardContent className="p-8">
              {/* Navigation */}
              <nav className="flex justify-end gap-8 mb-12">
                <a href="#" className="text-yellow-500 font-medium">
                  About
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  Resume
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  Portfolio
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  Blog
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  Contact
                </a>
              </nav>

              {/* About Me Section */}
              <section className="mb-12">
                <h1 className="text-4xl font-bold mb-6">
                  About Me
                  <div className="w-12 h-1 bg-yellow-500 mt-2"></div>
                </h1>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    I'm a Graphic Designer from Pakistan, specializing in branding, digital design, and visual content.
                    I love transforming ideas into clean, creative, and impactful designs that speak for themselves.
                  </p>
                  <p>
                    My job is to create visually compelling designs that are not only attractive but also communicate
                    your message clearly. I combine creativity with strategy to design graphics that connect with your
                    audience. From branding to social media, I make sure every design reflects your identity with a
                    modern and professional touch. I've worked with a variety of clients to help their ideas come to
                    life through impactful visuals.
                  </p>
                </div>
              </section>

              {/* What I'm Doing Section */}
              <section className="mb-12">
                <h2 className="text-3xl font-bold mb-8">What I'm Doing</h2>
                <div className="grid grid-cols-2 gap-6">
                  <Card className="bg-gray-700/50 border-gray-600 rounded-2xl p-6">
                    <CardContent className="p-0">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                          <div className="w-6 h-6 bg-yellow-500 rounded"></div>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold mb-2">Logo Design</h3>
                          <p className="text-gray-400 text-sm">
                            Clean, memorable, and brand-focused logos crafted at a professional level.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-700/50 border-gray-600 rounded-2xl p-6">
                    <CardContent className="p-0">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                          <div className="w-6 h-6 bg-yellow-500 rounded"></div>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold mb-2">Social Media Design</h3>
                          <p className="text-gray-400 text-sm">
                            Eye-catching posts, stories, and banners optimized for every platform.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-700/50 border-gray-600 rounded-2xl p-6">
                    <CardContent className="p-0">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                          <div className="w-6 h-6 bg-yellow-500 rounded"></div>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold mb-2">Banner Design</h3>
                          <p className="text-gray-400 text-sm">
                            Visually impactful banner designs for web, social media, and print crafted to grab attention
                            and deliver your message clearly.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-700/50 border-gray-600 rounded-2xl p-6">
                    <CardContent className="p-0">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                          <div className="w-6 h-6 bg-yellow-500 rounded"></div>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold mb-2">Photo Editing</h3>
                          <p className="text-gray-400 text-sm">
                            Professional photo retouching and manipulation using advanced editing techniques.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </section>

              {/* Testimonials Section */}
              <section className="mb-12">
                <h2 className="text-3xl font-bold mb-8">Testimonials</h2>
                <div className="grid grid-cols-2 gap-6">
                  <Card className="bg-gray-700/50 border-gray-600 rounded-2xl p-6">
                    <CardContent className="p-0">
                      <div className="flex items-start gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src="/placeholder.svg?height=48&width=48" alt="Ahmed Raza" />
                          <AvatarFallback className="bg-gray-600">AR</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold mb-1">Ahmed Raza</h4>
                          <p className="text-gray-400 text-sm">
                            Farhan did an amazing job with our brand logo. He quickly understood what we needed...
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-700/50 border-gray-600 rounded-2xl p-6">
                    <CardContent className="p-0">
                      <div className="flex items-start gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src="/placeholder.svg?height=48&width=48" alt="Hina Gul, Swat" />
                          <AvatarFallback className="bg-gray-600">HG</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold mb-1">Hina Gul, Swat</h4>
                          <p className="text-gray-400 text-sm">
                            I hired Farhan for a series of social media posts, and the results were excellent. He...
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </section>

              {/* Clients Section */}
              <section>
                <h2 className="text-3xl font-bold mb-8">
                  Clients
                  <div className="w-12 h-1 bg-yellow-500 mt-2"></div>
                </h2>
                <div className="grid grid-cols-4 gap-8 items-center">
                  <div className="flex justify-center">
                    <Image
                      src="/placeholder.svg?height=60&width=120"
                      alt="Ransom & Wilder"
                      width={120}
                      height={60}
                      className="opacity-60 hover:opacity-100 transition-opacity"
                    />
                  </div>
                  <div className="flex justify-center">
                    <Image
                      src="/placeholder.svg?height=60&width=120"
                      alt="Big Enough"
                      width={120}
                      height={60}
                      className="opacity-60 hover:opacity-100 transition-opacity"
                    />
                  </div>
                  <div className="flex justify-center">
                    <Image
                      src="/placeholder.svg?height=60&width=120"
                      alt="Cara Indoors"
                      width={120}
                      height={60}
                      className="opacity-60 hover:opacity-100 transition-opacity"
                    />
                  </div>
                  <div className="flex justify-center">
                    <Image
                      src="/placeholder.svg?height=60&width=120"
                      alt="Authentic Collection"
                      width={120}
                      height={60}
                      className="opacity-60 hover:opacity-100 transition-opacity"
                    />
                  </div>
                </div>
                <div className="w-full h-1 bg-yellow-500 mt-8"></div>
              </section>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
