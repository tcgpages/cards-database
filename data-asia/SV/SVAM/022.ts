import { Card } from "../../../interfaces"
import Set from "../SVAM"

const card: Card = {
	set: Set,

	name: {
		ja: "ネモ",
		'zh-tw': "妮莫",
		th: "เนโม",
		id: "Nemola"
	},

	illustrator: "Sanosuke Sakuma",
	category: "Trainer",

	effect: {
		ja: "自分の山札を3枚引く。",
		'zh-tw': "從自己的牌庫抽出3張卡。",
		th: "จั่วการ์ด 3 ใบจากสำรับการ์ดฝ่ายเรา",
		id: "Ambil 3 kartu dari atas Deck sendiri."
	},

	trainerType: "Supporter",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 692894,
				tcgplayer: 591265,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card