import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "スリーパー",
		'zh-tw': "引夢貘人"
	},

	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "さいみんじゅつ",
			'zh-tw': "催眠術"
		},

		effect: {
			ja: "相手のバトルポケモンをねむりにする。",
			'zh-tw': "將對手的戰鬥寶可夢【睡眠】。"
		},

		cost: ["Psychic"]
	}, {
		name: {
			ja: "めざましビンタ",
			'zh-tw': "喚醒巴掌"
		},

		effect: {
			ja: "相手のバトルポケモンが特殊状態なら、90ダメージ追加。その後、相手のバトルポケモンの特殊状態をすべて回復する。",
			'zh-tw': "若對手的戰鬥寶可夢處於特殊狀態，則增加90點傷害。然後，將對手的戰鬥寶可夢的特殊狀態全部恢復。"
		},

		damage: "30+",
		cost: ["Psychic"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "夜に 眠れない 人の ために 病院で お医者さんの 手伝いをする スリーパーも いる。" },
	evolveFrom: { ja: "スリープ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587876,
				tcgplayer: 595723,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [97]
}

export default card