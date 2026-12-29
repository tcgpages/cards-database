import { Card } from "../../../interfaces"
import Set from "../DPt4-Slp"

const card: Card = {
	set: Set,
	name: { ja: "ゴースト" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "くらやみにまぎれ ガスのてを のばし ひとのかたを たたくのが すき。 さわられると ふるえが とまらない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴース" },
	level: 37,

	attacks: [
		{
			name: { ja: "サイコショット" },
			damage: 20,
			cost: ["Psychic"],
		},
		{
			name: { ja: "かげしばり" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675969 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675969,
				tcgplayer: 609407,
			},
		},
	],
	rarity: "None",
	dexId: [93],
}

export default card
