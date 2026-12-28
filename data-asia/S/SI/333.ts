import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ハピナス",
		'zh-tw': "幸福蛋"
	},

	illustrator: "Mizue",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "まんまるじょうず",
			'zh-tw': "渾圓高手"
		},

		effect: {
			ja: "このポケモンがいるかぎり、自分の場にいるワザ「みんなでころがる」を持つポケモン全員は、相手の「ポケモンVMAX」からワザのダメージを受けない。",
			'zh-tw': "只要這隻寶可夢在場上，自己的場上所有持有「一同滾動」招式的寶可夢，不會受到對手的「寶可夢【VMAX】」招式的傷害。"
		}
	}],

	attacks: [{
		name: {
			ja: "みんなでころがる",
			'zh-tw': "一同滾動"
		},

		effect: {
			ja: "自分のベンチの、ワザ「みんなでころがる」を持つポケモンの数×20ダメージ。",
			'zh-tw': "造成自己的備戰區的，持有「一同滾動」招式的寶可夢的數量×20點傷害。"
		},

		damage: "20×",
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "愛情に 満ちあふれた ポケモン。 トレーナーと 心を 通わせた ラッキーだけが 進化できるという。" },
	evolveFrom: { ja: "ラッキー" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 588043 },
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595925 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [242]
}

export default card