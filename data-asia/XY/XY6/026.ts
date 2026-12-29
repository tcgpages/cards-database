import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "カゲボウズ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "恨みの 感情が 大好き。 恨みを 持つ 人が 住む 家の 軒下に ずらりと ぶらさがる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あっかんべー" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモンについている特殊エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563635,
				tcgplayer: 603864,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563635 },
		},
	],
	rarity: "Common",
	dexId: [353],
}

export default card
