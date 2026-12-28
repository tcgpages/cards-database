import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "ルチャブル" },
	illustrator: "Taira Akitsu",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "とどめの 大技を 出す 前は かならず ポーズを 決める。 その 隙に 反撃される こともある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "フライングストンプ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンについている特殊エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564267,
				tcgplayer: 593941,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [701],
}

export default card
