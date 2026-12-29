import { Card } from "../../../interfaces"
import Set from "../SVAM"

const card: Card = {
	set: Set,

	name: {
		ja: "キノガッサ",
		'zh-tw': "斗笠菇",
		th: "คิโนกัซซา",
		id: "Breloom"
	},

	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: {
		ja: "毒の 胞子を ばらまき 吸いこんで 苦しむ 相手に 強烈な パンチを くらわせる。",
		'zh-tw': "會撒出毒孢子，然後再讓因吸入孢子而痛苦不堪的 對手吃上一記重拳。",
		th: "จะโปรยสปอร์พิษแล้วปล่อยหมัดรุนแรงชกฝ่ายตรงข้ามที่เจ็บปวดจากการสูดดมสปอร์พิษเข้าไป",
		id: "Breloom menyebarkan spora racun dan menyarangkan pukulan kuat pada lawan yang menderita karena menghirup spora tersebut."
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "マッハストレート",
			'zh-tw': "音速直擊",
			th: "มัคสเตรท",
			id: "Mach Straight"
		},

		damage: 60,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	evolveFrom: { ja: "キノココ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 692873,
				tcgplayer: 591245,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [286]
}

export default card