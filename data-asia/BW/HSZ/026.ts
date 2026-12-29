import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "カモネギ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "クキが なくなると 生きていけない。 だから クキを ねらう 相手とは 命がけで 戦うのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶんまわす" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568915 },
		},
	],
	rarity: "None",
	dexId: [83],
}

export default card
