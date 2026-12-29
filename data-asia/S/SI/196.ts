import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "シロデスナ",
		'zh-tw': "噬沙堡爺"
	},

	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 140,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "サンドホロウ",
			'zh-tw': "沙之陰森"
		},

		damage: 120,
		cost: ["Psychic", "Psychic", "Colorless"]
	}, {
		name: {
			ja: "さじんあっぱく",
			'zh-tw': "沙塵壓迫"
		},

		effect: {
			ja: "相手のバトルポケモンがたねポケモンなら、そのポケモンをきぜつさせる。",
			'zh-tw': "若對手的戰鬥寶可夢為【基礎】寶可夢，則將那隻寶可夢【氣絕】。"
		},

		cost: ["Psychic", "Psychic", "Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 4,
	regulationMark: "E",
	description: { ja: "砂嵐を 巻き起こし 相手の 身動きを 封じてから 生気を 奪う 恐ろしい ポケモンだ。" },
	evolveFrom: { ja: "スナバァ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587906,
				tcgplayer: 595756,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [770]
}

export default card