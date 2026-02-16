import { Check, Crown, Gem, Award, Medal } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MEMBERSHIP_TIERS } from "@/mock/membership.mock"

const TIER_ICONS = {
  "super-vip": Crown,
  "diamond": Gem,
  "gold": Award,
  "silver": Medal,
};

const TIER_COLORS = {
  "super-vip": "bg-gradient-to-br from-purple-500 to-pink-500",
  "diamond": "bg-gradient-to-br from-blue-400 to-cyan-400",
  "gold": "bg-gradient-to-br from-yellow-400 to-orange-400",
  "silver": "bg-gradient-to-br from-gray-300 to-gray-400",
};

export function MembershipTiers() {
  return (
    <section className="mb-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">Đăng ký gói hội viên để mua khóa học với giá rẻ nhất</h2>
        <p className="text-gray-600">Chọn gói phù hợp với nhu cầu học tập của bạn</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MEMBERSHIP_TIERS.map((tier) => {
          const Icon = TIER_ICONS[tier.id as keyof typeof TIER_ICONS] || Crown;
          const colorClass = TIER_COLORS[tier.id as keyof typeof TIER_COLORS];
          
          return (
            <Card key={tier.id} className="rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-200 overflow-hidden">
              <CardHeader className={`${colorClass} text-white p-6 pb-8`}>
                <div className="flex items-center justify-center mb-3">
                  <Icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-center">{tier.name}</h3>
              </CardHeader>
              
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-brand mb-1">
                    {tier.price.toLocaleString('vi-VN')}₫
                  </div>
                  <div className="text-sm text-gray-500">{tier.duration}</div>
                </div>
                
                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-gray-600 mb-1">Trung bình</div>
                  <div className="text-lg font-bold text-brand">
                    {tier.avgCost.toLocaleString('vi-VN')}₫/khóa học
                  </div>
                </div>
              </CardContent>
              
              <CardFooter className="p-6 pt-0">
                <Button className="w-full bg-brand hover:bg-brand/90 text-white rounded-full font-bold">
                  ĐĂNG KÝ NGAY
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
