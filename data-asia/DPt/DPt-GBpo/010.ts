import { Card } from "../../../interfaces"
import Set from "../DPt-GBpo"

const card: Card = {
	set: Set,
	name: { ja: "ムクバード" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "じぶんの よわさを わきまえており いつも むれで くらしている。 いっぴきになると やかましく なく。" },
	stage: "Stage1",
	evolveFrom: { ja: "ムックル" },
	level: 16,

	attacks: [
		{
			name: { ja: "にどつつき" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
		{
			name: { ja: "エアクラッシュ" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678438,
				tcgplayer: 608989,
			},
		},
	],
	rarity: "None",
	dexId: [397],
}

export default card
