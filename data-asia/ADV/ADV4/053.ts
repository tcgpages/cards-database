import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "マグマ団のサイドン" },
	illustrator: "T. Honda",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting", "Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "マグマ団のサイホーン" },

	attacks: [
		{
			name: { ja: "マグマづき" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力に関係なく、ダメージを与える。" },
		},
		{
			name: { ja: "ねらっておとす" },
			damage: 50,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "相手が「アクア団のポケモン」なら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784255 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784255,
				tcgplayer: 612851,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [112],
}

export default card
