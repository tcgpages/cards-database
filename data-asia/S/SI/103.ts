import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "グレイシアV",
		'zh-tw': "冰伊布V"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "ひょうけつかくせい",
			'zh-tw': "結冰覺醒"
		},

		effect: {
			ja: "このポケモンから進化するカードを、自分の山札から1枚選び、このポケモンにのせて進化させる。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇1張從這隻寶可夢進化而來的卡，放置於這隻寶可夢身上完成進化。並且重洗牌庫。"
		},

		cost: ["Water"]
	}, {
		name: {
			ja: "ホワイトアウト",
			'zh-tw': "全白"
		},

		effect: {
			ja: "場に出ているスタジアムをトラッシュする。",
			'zh-tw': "將場上的競技場卡丟棄。"
		},

		damage: 120,
		cost: ["Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 587813,
				tcgplayer: 595642,
			},
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [471]
}

export default card