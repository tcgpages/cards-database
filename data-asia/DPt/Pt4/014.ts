import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "チェリム" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "チェリンボ" },
	level: 33,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "くもりぞら" },
			effect: { ja: "自分の草ポケモンと炎ポケモン全員が、ワザのダメージを受けるとき、そのダメージはすべて「-10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "なやみのタネ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676147,
				tcgplayer: 607667,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676147 },
		},
	],
	rarity: "Rare",
	dexId: [421],
}

export default card
