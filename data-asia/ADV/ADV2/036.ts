import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ソルロック" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "コスモドロー" },
			cost: ["Colorless"],
			effect: { ja: "相手の場に進化ポケモンがいるなら、自分の山札からカードを3枚引く。" },
		},
		{
			name: { ja: "ソルブラスト" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784410,
				tcgplayer: 613575,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784410,
				tcgplayer: 613575,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [338],
}

export default card
