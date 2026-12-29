import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ヤナッキー",
		'zh-tw': "花椰猿"
	},

	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "おんがえし",
			'zh-tw': "報恩"
		},

		effect: {
			ja: "のぞむなら、自分の手札が6枚になるように、山札を引く。",
			'zh-tw': "若希望，從牌庫抽卡直到自己的手牌滿6張為止。"
		},

		damage: 30,
		cost: ["Grass"]
	}, {
		name: {
			ja: "ウィップスマッシュ",
			'zh-tw': "鞭打粉碎"
		},

		damage: 70,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "気性が 激しく トゲの ついた 尻尾を 振り回して 戦う。 頭の 葉っぱは とても 苦い。" },
	evolveFrom: { ja: "ヤナップ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587730,
				tcgplayer: 595545,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [512]
}

export default card