import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "クチート" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],
	stage: "Basic",
	level: 41,

	attacks: [
		{
			name: { ja: "ふりむきスタンバイ" },
			cost: ["Metal"],
			effect: { ja: "次の自分の番、自分が使う「のみこむ」または「かみつく」の、相手のバトルポケモンに与えるダメージは、すべて「+40」される。" },
		},
		{
			name: { ja: "のみこむ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手に与えたダメージぶんのダメージカウンターを、自分からとる。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677618,
				tcgplayer: 607422,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677618 },
		},
	],
	rarity: "Rare",
	dexId: [303],
}

export default card
