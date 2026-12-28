import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "グランブル",
		'zh-tw': "布魯皇"
	},

	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: {
		ja: "若い 女性に 大人気だが 臆病な上に 繊細なので 番犬 としては 無能だ。",
		'zh-tw': "雖然很受年輕女性歡迎，但牠不但膽小而且個性纖細， 以看門狗來說一點用都沒有。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "がちんこ",
			'zh-tw': "正面對決"
		},

		damage: 50,
		cost: ["Psychic", "Colorless"]
	}, {
		name: {
			ja: "ワイルドタックル",
			'zh-tw': "狂野衝撞"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。",
			'zh-tw': "這隻寶可夢也受到30點傷害。"
		},

		damage: 160,
		cost: ["Psychic", "Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "ブルー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721069,
				tcgplayer: 588928,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [210]
}

export default card