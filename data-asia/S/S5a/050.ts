import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "フシデ",
		'zh-tw': "百足蜈蚣",
		th: "ฟูชิเดะ"
	},

	illustrator: "Oswaldo KATO",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: {
		ja: "かみついて 猛毒を 与える。 天敵の 大きな とりポケモンも 体が しびれて 動けなくなる。",
		'zh-tw': "會咬住對手後注入劇毒。即使是天敵的大型鳥寶可夢，也會身體麻痺，動彈不得。",
		th: "จะกัดแล้วปล่อยพิษร้ายแรงใส่ แม้แต่โปเกมอนนกขนาดใหญ่ที่เป็นศัตรูคู่ปรับก็ยังต้องชาจนขยับตัวไม่ได้"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "どくばり",
			'zh-tw': "毒針",
			th: "เหล็กในพิษ"
		},

		effect: {
			ja: "相手のバトルポケモンをどくにする。",
			'zh-tw': "將對手的戰鬥寶可夢【中毒】。",
			th: "ทำให้โปเกมอนบนตำแหน่งต่อสู้ฝ่ายตรงข้ามเป็นสภาวะ [พิษ]"
		},

		damage: 10,
		cost: ["Darkness"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570415 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [543]
}

export default card