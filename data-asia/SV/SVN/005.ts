import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "ピジョン" },
	illustrator: "Oswaldo KATO",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "広い 縄張りを 持っており  侵入する 邪魔者は  徹底的に つつかれてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポッポ" },

	attacks: [
		{
			name: { ja: "はばたく" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807547,
				tcgplayer: 632763,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [17],
}

export default card
