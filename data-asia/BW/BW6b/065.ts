import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "チルタリス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Dragon"],
	stage: "Stage1",
	evolveFrom: { ja: "チルット" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "たたかいのうた" },
			effect: { ja: "このポケモンがいるかぎり、自分の竜ポケモンが使うワザの、バトルポケモンへのダメージは「+20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "かっくう" },
			damage: 40,
			cost: ["Water", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 568525 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 568525 },
		},
	],
	rarity: "Secret Rare",
	dexId: [334],
}

export default card
