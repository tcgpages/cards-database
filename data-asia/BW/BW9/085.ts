import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ヨノワール" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "サマヨール" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "くろいて" },
			effect: { ja: "相手のポケモンにのっているダメカンを1個選び、相手の別のポケモンにのせ替える。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "シャドーパンチ" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567597,
				tcgplayer: 602721,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 567597 },
		},
	],
	rarity: "Secret Rare",
	dexId: [477],
}

export default card
