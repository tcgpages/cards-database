import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "プリン",
		'zh-tw': "胖丁"
	},

	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "はたく",
			'zh-tw': "拍擊"
		},

		damage: 20,
		cost: ["Psychic"]
	}, {
		name: {
			ja: "みんなでころがる",
			'zh-tw': "一同滾動"
		},

		effect: {
			ja: "自分のベンチの、ワザ「みんなでころがる」を持つポケモンの数×20ダメージ。",
			'zh-tw': "造成自己的備戰區的，持有「一同滾動」招式的寶可夢的數量×20點傷害。"
		},

		damage: "20×",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "歌う 歌は 棲む 地方によって 全然 違っている。 中には シャウトするような ものまで あるぞ。" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 587872 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [39]
}

export default card