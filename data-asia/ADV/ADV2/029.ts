import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ルナトーン" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "コスモドロー" },
			cost: ["Colorless"],
			effect: { ja: "相手の場に進化ポケモンがいるなら、自分の山札からカードを3枚引く。" },
		},
		{
			name: { ja: "ルナブラスト" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784403,
				tcgplayer: 613556,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784403,
				tcgplayer: 613556,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [337],
}

export default card
