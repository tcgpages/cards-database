import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "メタグロス" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: { ja: "4ほん あしを おりたたんで とぶ。 4つの のうは スーパーコンピュータ よりも すぐれていると いわれる。" },
	stage: "Stage2",
	evolveFrom: { ja: "メタング" },

	attacks: [
		{
			name: { ja: "かいりき" },
			damage: 70,
			cost: ["Metal", "Metal", "Colorless"],
		},
		{
			name: { ja: "グランドスマッシュ" },
			damage: "50×",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテ×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669055,
				tcgplayer: 608847,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669055 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669055 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669055 },
		},
	],
	rarity: "Rare",
	dexId: [376],
}

export default card
