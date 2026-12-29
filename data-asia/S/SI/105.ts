import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "バスラオ",
		'zh-tw': "野蠻鱸魚"
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: {
		ja: "乱暴で 有名な ポケモン。 一番の ケンカ相手は 赤筋の バスラオの 群れ。",
		'zh-tw': "凶暴出了名的寶可夢。 牠們最常和紅條紋 野蠻鱸魚打群架。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "きずにむらがる",
			'zh-tw': "傷痕累累"
		},

		effect: {
			ja: "相手のバトルポケモンにのっているダメカンの数×10ダメージ追加。",
			'zh-tw': "增加對手的戰鬥寶可夢身上放置的傷害指示物的數量×10點傷害。"
		},

		damage: "30+",
		cost: ["Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 587815 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [550]
}

export default card