import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ヤンヤンマ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "顔を 動かさずに ３６０度 すべてを 見渡す 目を 持つので 真後ろの 獲物も 見逃さない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エアスラッシュ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563961,
				tcgplayer: 603638,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563961 },
		},
	],
	rarity: "Common",
	dexId: [193],
}

export default card
