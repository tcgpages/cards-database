import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "ヤドン" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "いつも ボーッとしていて なにを 考えているか わからない。 尻尾で エサを 釣るのが 得意。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぼーっとする" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、このポケモンのHPを「10」回復する。" },
		},
		{
			name: { ja: "ゴミあさり" },
			cost: ["Psychic", "Psychic"],
			effect: { ja: "このポケモンについている超エネルギーを1個選び、トラッシュする。その後、自分のトラッシュからグッズを1枚選び、相手に見せてから、手札に加える。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563054,
				tcgplayer: 605257,
			},
		},
	],
	rarity: "None",
	dexId: [79],
}

export default card
