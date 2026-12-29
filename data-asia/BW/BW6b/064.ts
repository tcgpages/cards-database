import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "テラキオン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かたきうち" },
			damage: "30+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "前の相手の番に、ワザのダメージで、自分のポケモンがきぜつしていたなら、60ダメージを追加。" },
		},
		{
			name: { ja: "ランドクラッシュ" },
			damage: 90,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 568524 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568524,
				tcgplayer: 601657,
			},
		},
	],
	rarity: "Secret Rare",
	dexId: [639],
}

export default card
