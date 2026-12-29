import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "シェイミ",
		'zh-tw': "謝米"
	},

	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "おんがえし",
			'zh-tw': "報恩"
		},

		effect: {
			ja: "のぞむなら、自分の手札が6枚になるように、山札を引く。",
			'zh-tw': "若希望，從牌庫抽卡直到自己的手牌滿6張為止。"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "スカイリターン",
			'zh-tw': "天空迴旋"
		},

		effect: {
			ja: "このポケモンと、ついているすべてのカードを、手札にもどす。",
			'zh-tw': "將這隻寶可夢與附加的卡，全部放回手牌。"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "グラシデアの花が 咲く 季節 感謝の 心を 届けるために 飛び立つと 言われている。" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 588058 },
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595945 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [492]
}

export default card