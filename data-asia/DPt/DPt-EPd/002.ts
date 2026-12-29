import { Card } from "../../../interfaces"
import Set from "../DPt-EPd"

const card: Card = {
	set: Set,
	name: { ja: "ヒコザル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],

	description: { ja: "とても みがるな ポケモン。 まわりが もえないように おしりの ほのおを けしてから ねむる。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ほのおパンチ" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678486,
				tcgplayer: 609030,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678486,
				tcgplayer: 609030,
			},
		},
	],
	rarity: "None",
	dexId: [390],
}

export default card
