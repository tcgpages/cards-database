import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ピジョン" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "はったつした あしの ツメを エサに くいこませ うごけなくして 100キロさきの す まで はこぶ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポッポ" },

	attacks: [
		{
			name: { ja: "かぜおこし" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "たつまき" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数ぶんのエネルギーを、相手のバトルポケモンからトラッシュ。すべてウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 668844 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668844 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668844,
				tcgplayer: 608516,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668844 },
		},
	],
	rarity: "Common",
	dexId: [17],
}

export default card
