import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "マグマラシ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "ほのおの ねつで あいてを いかく。 たたかう たいせいになると ほのおの いきおいが ます。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒノアラシ" },
	level: 25,

	attacks: [
		{
			name: { ja: "ひばな" },
			damage: 40,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分の炎エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699018,
				tcgplayer: 605862,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699018,
				tcgplayer: 605862,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [156],
}

export default card
