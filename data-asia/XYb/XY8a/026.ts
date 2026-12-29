import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "メガミュウツーEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 230,
	types: ["Psychic"],
	stage: "MEGA",
	evolveFrom: { ja: "ミュウツーEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "バニシングストライク" },
			damage: "150+",
			cost: ["Psychic", "Fighting", "Fighting", "Colorless"],
			effect: { ja: "場にスタジアムが出ているなら、50ダメージを追加。その場合、このワザのダメージは、相手のバトルポケモンの抵抗力とかかっている効果の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563344,
				tcgplayer: 604024,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563344 },
		},
	],
	rarity: "Double rare",
	dexId: [150],
}

export default card
