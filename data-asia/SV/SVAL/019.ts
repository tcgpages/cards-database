import { Card } from "../../../interfaces"
import Set from "../SVAL"

const card: Card = {
	set: Set,

	name: {
		ja: "たんぱんこぞう",
		'zh-tw': "短褲小子",
		th: "เจ้าหนูกางเกงขาสั้น",
		id: "Bocah Bercelana Pendek"
	},

	illustrator: "Hitoshi Ariga",
	category: "Trainer",

	effect: {
		ja: "自分の手札をすべて山札にもどして切る。その後、山札を5枚引く。",
		'zh-tw': "將自己的手牌全部放回牌庫並重洗。然後，從牌庫抽出5張卡。",
		th: "นำการ์ดบนมือฝ่ายเราทั้งหมดใส่กลับไปในสำรับการ์ดแล้วสับ หลังจากนั้น จั่วการ์ด 5 ใบจากสำรับการ์ด",
		id: "Kocok kembali semua Kartu Pegangan sendiri ke Deck. Setelah itu, ambil 5 kartu dari atas Deck."
	},

	trainerType: "Supporter",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 692938,
				tcgplayer: 591294,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card