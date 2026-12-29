import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ブースターV",
		'zh-tw': "火伊布V"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "もえるいぶき",
			'zh-tw': "燃燒氣息"
		},

		effect: {
			ja: "自分の山札から炎エネルギーを1枚選び、このポケモンにつける。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇1張【火】能量卡，附於這隻寶可夢身上。並且重洗牌庫。"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "しゃくねつのはしら",
			'zh-tw': "灼熱之柱"
		},

		effect: {
			ja: "相手のバトルポケモンをやけどにする。",
			'zh-tw': "將對手的戰鬥寶可夢【灼傷】。"
		},

		damage: 120,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587761,
				tcgplayer: 595579,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 595579 },
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [136]
}

export default card