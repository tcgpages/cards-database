import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "テブリム" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "強い 感情を もつ ものは それが 誰であれ 黙らせる。 その手段は じつに 乱暴。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミブリム" },

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 20,
			cost: ["Psychic"],
		},
		{
			name: { ja: "ちょうねんりき" },
			damage: 40,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481919,
				tcgplayer: 594952,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [857],
}

export default card
