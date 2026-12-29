import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "アクア団のノクタス" },
	illustrator: "K. Utsunomiya",
	category: "Pokemon",
	hp: 80,
	types: ["Grass", "Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "アクア団のサボネア" },

	attacks: [
		{
			name: { ja: "ダークバインド" },
			damage: 10,
			cost: ["Darkness"],
		},
		{
			name: { ja: "どくのトゲ" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784214,
				tcgplayer: 612843,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784214 },
		},
	],
	rarity: "Holo Rare",
	dexId: [332],
}

export default card
