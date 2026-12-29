import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ウツドン" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "葉っぱの 部分は カッターになって 相手を 切り裂く。 口からは なんでも 溶かす 液体を 吐く。" },
	stage: "Stage1",
	evolveFrom: { ja: "マダツボミ" },

	attacks: [
		{
			name: { ja: "つるのムチ" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
		{
			name: { ja: "どくえき" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564057,
				tcgplayer: 603543,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564057 },
		},
	],
	rarity: "Common",
	dexId: [70],
}

export default card
