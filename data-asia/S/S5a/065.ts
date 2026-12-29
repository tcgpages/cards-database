import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラルのむねあて",
		'zh-tw': "伽勒爾的胸甲",
		th: "เกราะหุ้มหน้าอกแห่งกาลาร์"
	},

	illustrator: "inose yukie",
	category: "Trainer",

	effect: {
		ja: "このカードをつけている、名前に「ガラル」とつくポケモンが、相手のポケモンから受けるワザのダメージは「-30」される。",
		'zh-tw': "寶可夢道具卡，附於自己的寶可夢使用。1隻寶可夢只可附上1張寶可夢道具卡，並且保持附加狀態。",
		th: "การ์ดไอเท็มติดโปเกมอน ใช้ติดโปเกมอนฝ่ายเรา 1 ตัวติดได้ 1 ใบ และติดไปตลอด"
	},

	trainerType: "Tool",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570430 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card