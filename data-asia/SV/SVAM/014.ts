import { Card } from "../../../interfaces"
import Set from "../SVAM"

const card: Card = {
	set: Set,

	name: {
		ja: "きずぐすり",
		'zh-tw': "傷藥",
		th: "ยารักษาแผล",
		id: "Obat Luka"
	},

	illustrator: "Ayaka Yoshida",
	category: "Trainer",

	effect: {
		ja: "自分のポケモン1匹のHPを「30」回復する。",
		'zh-tw': "將自己的1隻寶可夢恢復「30」HP。",
		th: "ฟื้นฟู HP ของโปเกมอนฝ่ายเรา 1 ตัว [30]",
		id: "Pulihkan HP 1 Pokémon sendiri sejumlah 30."
	},

	trainerType: "Item",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 692885,
				tcgplayer: 591257,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card