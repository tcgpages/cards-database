import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "コバルオン",
		'zh-tw': "勾帕路翁"
	},

	illustrator: "Kazuma Koda",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ヘッドバング",
			'zh-tw': "鐵頭碰"
		},

		damage: 40,
		cost: ["Metal", "Colorless"]
	}, {
		name: {
			ja: "メタルスラッシュ",
			'zh-tw': "金屬斬"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用招式。"
		},

		damage: 130,
		cost: ["Metal", "Metal", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "鋼の 心と 体を 持つ。 人が ポケモンを 傷つけたとき 仲間とともに 人を こらしめた。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588016,
				tcgplayer: 595890,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595891 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [638]
}

export default card