import { Card } from "../../../interfaces"
import Set from "../BKZ"

const card: Card = {
	set: Set,
	name: { ja: "ストライク" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "両手の 鋭い カマは 硬いものを 切れば切るほど さらに 切れ味を 増していく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エアスラッシュ" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604701,
				cardmarket: 569363,
			},
		},
	],
	rarity: "None",
	dexId: [123],
}

export default card
