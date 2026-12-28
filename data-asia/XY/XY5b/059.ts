import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ビーダル" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "川を 木の幹や 泥の ダムで せき止めて 住処を 作る。 働き者として 知られている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビッパ" },

	attacks: [
		{
			name: { ja: "あくび" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "れんぞくずつき" },
			damage: "80×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563813,
				tcgplayer: 603731,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563813,
				tcgplayer: 603731,
			},
		},
	],
	rarity: "Common",
	dexId: [400],
}

export default card
