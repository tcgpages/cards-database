import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ダイ木の丘",
		'zh-tw': "巨樹丘陵",
		th: "ไดทรีฮิลล์"
	},

	illustrator: "Oswaldo KATO",
	category: "Trainer",

	effect: {
		ja: "おたがいのポケモン全員のHPは、回復しない。",
		'zh-tw': "雙方的所有寶可夢的HP無法恢復。",
		th: "ฟื้นฟู HP ของโปเกมอนทุกตัวของทั้งสองฝ่ายไม่ได้"
	},

	trainerType: "Stadium",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570435 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card