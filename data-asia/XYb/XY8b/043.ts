import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ドーミラー" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "古い お墓から ドーミラーに そっくりな 道具が 掘り出されたが 関係は わかっていない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しっぺがえし" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のサイドの残り枚数が1枚なら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563426,
				tcgplayer: 604065,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563426 },
		},
	],
	rarity: "Common",
	dexId: [436],
}

export default card
