import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "メガニウム" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "ベイリーフ" },

	attacks: [
		{
			name: { ja: "ねむりごな" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "相手を「ねむり」状態にする。" },
		},
		{
			name: { ja: "ソーラービーム" },
			damage: 50,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613715,
				cardmarket: 571198,
			},
		},
	],
	rarity: "Promo",
	dexId: [154],
}

export default card
