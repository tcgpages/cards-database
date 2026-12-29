import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ネンドール" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ヤジロン" },
	level: 51,

	attacks: [
		{
			name: { ja: "いにしえのまじない" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ダメージカウンター3個を、おたがいの場のポケモンに好きなようにのせる。" },
		},
		{
			name: { ja: "シンクロダメージ" },
			damage: 30,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "自分と相手の残りHPが同じなら、このワザのダメージは「90」になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677597,
				tcgplayer: 607415,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677597 },
		},
	],
	rarity: "Rare",
	dexId: [344],
}

export default card
